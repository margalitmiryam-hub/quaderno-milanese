#!/usr/bin/env node
/**
 * Zero-dependency content, asset, i18n, and syntax validator for Quaderno Milanese.
 * Runs in CI (auto-fix-bug.yml & auto-merge-lgtm.yml) to block broken PRs before merge.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const errors = [];
const fail = (msg) => errors.push(msg);

// 1. Validate manifest.webmanifest & icons
try {
  const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));
  if (!manifest.name || !manifest.short_name) fail('manifest.webmanifest missing name/short_name');
  if (!Array.isArray(manifest.icons) || manifest.icons.length === 0) {
    fail('manifest.webmanifest has no icons');
  } else {
    for (const icon of manifest.icons) {
      const p = (icon.src || '').replace(/^\.\//, '');
      if (!p || !fs.existsSync(p)) fail(`Manifest icon missing on disk: ${icon.src}`);
    }
  }
} catch (err) {
  fail(`Invalid manifest.webmanifest: ${err.message}`);
}

// 2. Validate index.html CATALOG IDs, photos/, and PLACE_GALLERY
const html = fs.readFileSync('index.html', 'utf8');
const catalogMatch = html.match(/const CATALOG = \[([\s\S]*?)\];/);
const catalogIds = [];
if (!catalogMatch) {
  fail('Could not find const CATALOG = [...] in index.html');
} else {
  const seen = new Set();
  for (const m of catalogMatch[1].matchAll(/id:\s*'([^']+)'/g)) {
    const id = m[1];
    if (seen.has(id)) fail(`Duplicate CATALOG id: ${id}`);
    seen.add(id);
    catalogIds.push(id);
    const photoPath = path.join('photos', `${id}.jpg`);
    if (!fs.existsSync(photoPath)) fail(`Missing attraction photo: ${photoPath}`);
  }
  if (catalogIds.length === 0) fail('CATALOG has 0 entries');
}

const galleryMatch = html.match(/const PLACE_GALLERY = \{([\s\S]*?)\};/);
if (galleryMatch) {
  for (const m of galleryMatch[1].matchAll(/\.\/photos\/[^'"]+/g)) {
    const rel = m[0].replace(/^\.\//, '');
    if (!fs.existsSync(rel)) fail(`Missing gallery photo on disk: ${rel}`);
  }
}

// 3. Validate Hebrew translation parity in i18n-he.js
if (!fs.existsSync('i18n-he.js')) {
  fail('Missing i18n-he.js');
} else {
  const heSrc = fs.readFileSync('i18n-he.js', 'utf8');
  for (const id of catalogIds) {
    const hasKey = new RegExp(`(?:['"]${id}['"]|\\b${id})\\s*:\\s*\\{`).test(heSrc);
    if (!hasKey) fail(`Missing Hebrew CATALOG_HE translation for id: ${id}`);
  }
}

// 4. Validate JS syntax for sw.js, i18n-he.js, and index.html inline script
for (const file of ['sw.js', 'i18n-he.js']) {
  const res = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (res.status !== 0) fail(`Syntax error in ${file}: ${(res.stderr || '').trim()}`);
}

const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)]
  .map((m) => m[1])
  .filter((s) => s.trim().length > 0);
if (scripts.length === 0) {
  fail('No inline <script> found in index.html');
} else {
  const mainJs = scripts[scripts.length - 1];
  const res = spawnSync(process.execPath, ['--check'], { input: mainJs, encoding: 'utf8' });
  if (res.status !== 0) fail(`Syntax error in index.html <script>: ${(res.stderr || '').trim()}`);
}

if (errors.length > 0) {
  console.error(`Validation failed (${errors.length} issue${errors.length === 1 ? '' : 's'}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Validation passed: ${catalogIds.length} attractions, photos, Hebrew parity, manifest, and JS syntax OK.`);
