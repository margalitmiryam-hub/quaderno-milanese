#!/usr/bin/env python3
"""
24/7 GitHub Actions auto-fix script for Quaderno Milanese bug issues.
Reads a GitHub Issue + attached screenshot(s), auto-discovers an available
Gemini model, requests surgical search-and-replace edits to index.html,
validates JS syntax, bumps sw.js cache version, and writes a JSON result.
"""

import base64
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

INDEX_PATH = Path("index.html")
SW_PATH = Path("sw.js")
RESULT_PATH = Path("/tmp/autofix_result.json")

EXCLUDED_MODEL_TOKENS = (
    "embedding", "tts", "imagen", "veo", "aqa", "audio",
    "live", "robotics", "computer-use", "lyria", "bisect",
)


def strip_base64_images(html: str) -> str:
    """Replace large inline base64 data URIs with placeholders so the LLM sees clean code."""
    counter = 0

    def repl(match: re.Match) -> str:
        nonlocal counter
        idx = counter
        counter += 1
        return f"{match.group(1)}__BASE64_ASSET_{idx}__"

    return re.sub(r"(data:image/[a-zA-Z0-9+.-]+;base64,)[A-Za-z0-9+/=]{200,}", repl, html)


def extract_images(issue_body: str) -> list[dict]:
    """Extract up to 2 screenshots from local bug-reports/ or issue image URLs."""
    images: list[dict] = []

    for rel_path in re.findall(r"`(bug-reports/[^`]+\.(?:jpg|jpeg|png|webp))`", issue_body):
        p = Path(rel_path)
        if p.exists() and len(images) < 2:
            ext = p.suffix.lower().lstrip(".")
            mime = "image/jpeg" if ext in ("jpg", "jpeg") else f"image/{ext}"
            images.append({
                "mime_type": mime,
                "data": base64.b64encode(p.read_bytes()).decode("ascii"),
            })

    if len(images) < 2:
        urls = re.findall(r"!\[[^\]]*\]\((https://[^)\s]+)\)", issue_body)
        urls += re.findall(r'<img[^>]+src="(https://[^"]+)"', issue_body)
        seen = set()
        for url in urls:
            if url in seen or len(images) >= 2:
                continue
            seen.add(url)
            try:
                req = urllib.request.Request(url, headers={"User-Agent": "quaderno-milanese-autofix"})
                with urllib.request.urlopen(req, timeout=20) as resp:
                    raw = resp.read()
                    ctype = (resp.headers.get("Content-Type") or "image/jpeg").split(";")[0].strip()
                    if not ctype.startswith("image/"):
                        ctype = "image/jpeg"
                    if len(raw) <= 6 * 1024 * 1024:
                        images.append({
                            "mime_type": ctype,
                            "data": base64.b64encode(raw).decode("ascii"),
                        })
            except Exception as exc:
                print(f"Warning: could not download image {url}: {exc}", file=sys.stderr)

    return images


def discover_models(api_key: str) -> list[str]:
    """Query the Gemini API for live models supporting generateContent and rank the best ones."""
    preferred_env = os.environ.get("GEMINI_MODEL", "").strip()
    candidates: list[str] = []
    if preferred_env:
        candidates.append(preferred_env)

    try:
        url = f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}"
        req = urllib.request.Request(url, headers={"User-Agent": "quaderno-milanese-autofix"})
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))

        valid = []
        for m in data.get("models", []):
            name = (m.get("name") or "").removeprefix("models/")
            methods = m.get("supportedGenerationMethods") or []
            if "generateContent" not in methods:
                continue
            low = name.lower()
            if not low.startswith("gemini-"):
                continue
            if any(tok in low for tok in EXCLUDED_MODEL_TOKENS):
                continue
            valid.append(name)

        def score(name: str) -> tuple:
            low = name.lower()
            ver_match = re.search(r"gemini-(\d+(?:\.\d+)?)", low)
            ver = float(ver_match.group(1)) if ver_match else 0.0
            is_flash = 1 if "flash" in low and "lite" not in low else 0
            is_pro = 1 if "pro" in low else 0
            is_stable = 1 if ("preview" not in low and "exp" not in low) else 0
            is_lite = 1 if "lite" in low else 0
            return (is_flash, is_stable, ver, is_pro, -is_lite, name)

        valid.sort(key=score, reverse=True)
        for name in valid:
            if name not in candidates:
                candidates.append(name)
    except Exception as exc:
        print(f"Warning: model discovery failed ({exc}), using fallback list", file=sys.stderr)

    for fb in ("gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash", "gemini-flash-latest"):
        if fb not in candidates:
            candidates.append(fb)

    return candidates[:3]


def call_gemini(api_key: str, title: str, body: str, html_stripped: str, images: list[dict]) -> tuple[dict, str]:
    system_prompt = (
        "You are an expert frontend engineer fixing bugs in a single-file mobile PWA (index.html) "
        "built with Tailwind CSS CDN and vanilla JavaScript.\n"
        "Return ONLY valid JSON matching this schema:\n"
        "{\n"
        '  "summary": "Short 1-3 sentence explanation of the root cause and your fix",\n'
        '  "edits": [\n'
        '    {"target": "EXACT unique substring from index.html", "replacement": "updated substring"}\n'
        "  ]\n"
        "}\n"
        "Rules:\n"
        "- Make minimal, surgical edits. Never include __BASE64_ASSET_N__ placeholders inside target or replacement.\n"
        "- Every target string MUST match index.html verbatim (including indentation and whitespace) and appear exactly once.\n"
        "- Preserve existing functionality, theming CSS variables, and mobile responsiveness.\n"
        "- Never invent broken/unverified external image URLs.\n"
        "- If the request cannot be safely fulfilled with code edits alone (e.g., needs real external assets/photos), return an empty edits list and explain clearly in summary."
    )

    parts = [
        {"text": system_prompt},
        {"text": f"## GitHub Issue Title\n{title}\n\n## GitHub Issue Body\n{body}"},
    ]
    for img in images:
        parts.append({"inline_data": img})
    parts.append({"text": f"## Current index.html (base64 images replaced by placeholders)\n```html\n{html_stripped}\n```"})

    payload = {
        "contents": [{"role": "user", "parts": parts}],
        "generationConfig": {
            "temperature": 0.2,
            "responseMimeType": "application/json",
        },
    }
    encoded = json.dumps(payload).encode("utf-8")

    models = discover_models(api_key)
    print(f"Candidate Gemini models: {models}")
    last_err = "No Gemini models available"

    for model in models:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
        req = urllib.request.Request(
            url,
            data=encoded,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=45) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            text = data["candidates"][0]["content"]["parts"][0]["text"]
            return json.loads(text), model
        except urllib.error.HTTPError as exc:
            err_body = ""
            try:
                err_body = exc.read().decode("utf-8", errors="ignore")[:300]
            except Exception:
                pass
            last_err = f"{model}: HTTP {exc.code} {exc.reason} {err_body}".strip()
            print(f"Model {model} failed: {last_err}", file=sys.stderr)
            if exc.code in (400, 404, 429, 500, 502, 503, 504):
                continue
            raise RuntimeError(last_err) from exc
        except Exception as exc:
            last_err = f"{model}: {exc}"
            print(f"Model {model} failed: {last_err}", file=sys.stderr)
            continue

    raise RuntimeError(last_err)


def bump_sw_cache() -> str | None:
    if not SW_PATH.exists():
        return None
    content = SW_PATH.read_text(encoding="utf-8")
    m = re.search(r"(const CACHE_NAME = 'quaderno-milanese-v)(\d+)(')", content)
    if not m:
        return None
    new_ver = int(m.group(2)) + 1
    updated = content[: m.start()] + f"{m.group(1)}{new_ver}{m.group(3)}" + content[m.end() :]
    SW_PATH.write_text(updated, encoding="utf-8")
    return f"v{new_ver}"


def validate_js(html: str) -> tuple[bool, str]:
    scripts = re.findall(r"<script(?:\s[^>]*)?>([\s\S]*?)</script>", html)
    non_empty = [s for s in scripts if s.strip()]
    if not non_empty:
        return True, ""
    proc = subprocess.run(["node", "--check"], input=non_empty[-1], text=True, capture_output=True)
    if proc.returncode != 0:
        return False, proc.stderr.strip()
    if SW_PATH.exists():
        sw_proc = subprocess.run(["node", "--check", str(SW_PATH)], text=True, capture_output=True)
        if sw_proc.returncode != 0:
            return False, sw_proc.stderr.strip()
    return True, ""


def write_result(status: str, summary: str, edits_applied: int = 0) -> None:
    RESULT_PATH.write_text(
        json.dumps({"status": status, "summary": summary, "edits_applied": edits_applied}, indent=2),
        encoding="utf-8",
    )


def main() -> int:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    title = os.environ.get("ISSUE_TITLE", "").strip()
    body = os.environ.get("ISSUE_BODY", "").strip()

    if not api_key:
        write_result(
            "no_api_key",
            "Auto-fix skipped because `GEMINI_API_KEY` secret is not configured yet in repository Settings → Secrets and variables → Actions.",
        )
        return 0

    original_html = INDEX_PATH.read_text(encoding="utf-8")
    stripped_html = strip_base64_images(original_html)
    images = extract_images(body)
    print(f"Analyzing issue '{title}' with {len(images)} screenshot(s)...")

    try:
        plan, used_model = call_gemini(api_key, title, body, stripped_html, images)
    except Exception as exc:
        write_result("error", f"Gemini API call failed: {exc}")
        return 0

    summary = (plan.get("summary") or "").strip()
    edits = plan.get("edits") or []
    if not edits:
        write_result("no_edits", f"{summary or 'Could not determine a safe automated edit.'}\n\n_(Analyzed with `{used_model}`.)_")
        return 0

    updated_html = original_html
    applied = 0
    for edit in edits:
        target = edit.get("target") or ""
        replacement = edit.get("replacement")
        if not target or replacement is None:
            continue
        if "__BASE64_ASSET_" in target or "__BASE64_ASSET_" in replacement:
            continue
        count = updated_html.count(target)
        if count == 1:
            updated_html = updated_html.replace(target, replacement, 1)
            applied += 1
        else:
            print(f"Skipping edit (matched {count} times): {target[:80]!r}", file=sys.stderr)

    if applied == 0:
        write_result("no_edits", f"{summary or 'Proposed edits did not uniquely match index.html.'}\n\n_(Analyzed with `{used_model}`.)_")
        return 0

    ok, err = validate_js(updated_html)
    if not ok:
        write_result("validation_failed", f"Generated fix failed JS syntax check: `{err}`")
        return 0

    INDEX_PATH.write_text(updated_html, encoding="utf-8")
    sw_ver = bump_sw_cache()
    if Path("scripts/validate.mjs").exists():
        val = subprocess.run(["node", "scripts/validate.mjs"], text=True, capture_output=True)
        if val.returncode != 0:
            INDEX_PATH.write_text(original_html, encoding="utf-8")
            write_result("validation_failed", f"Generated fix failed content/asset validation:\n```\n{(val.stderr or val.stdout).strip()}\n```")
            return 0
    extra = f"Analyzed with `{used_model}`" + (f" · bumped `sw.js` cache to `{sw_ver}`" if sw_ver else "")
    summary = f"{summary}\n\n_({extra}.)_"

    write_result("fixed", summary, applied)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
