// Hebrew (עברית) localization & RTL support for Quaderno Milanese
window.QUADERNO_HE = (() => {
  const CATALOG_HE = {
    duomo: {
      name: 'דואומו די מילאנו ומרפסות הגג',
      area: 'המרכז ההיסטורי',
      summary: 'הקתדרלה הגותית האייקונית של מילאנו עם צריחי שיש ומעבר הליכה על הגג המשקיף על כל העיר והאלפים.',
    },
    galleria: {
      name: 'גלריה ויטוריו עמנואלה השני',
      area: 'המרכז ההיסטורי',
      summary: 'גלריית קניות היסטורית מקורה בכיפת זכוכית וברזל מהמאה ה-19 עם בוטיקי יוקרה ובתי קפה קלאסיים.',
    },
    'last-supper': {
      name: 'הסעודה האחרונה (צ׳נאקולו וינצ׳יאנו)',
      area: 'מג׳נטה',
      summary: 'יצירת המופת של לאונרדו דה וינצ׳י בכנסיית סנטה מריה דלה גרציה — חובה להזמין כרטיסים מראש.',
    },
    brera: {
      name: 'פינקוטקה די בררה',
      area: 'בררה',
      summary: 'גלריית האמנות המובילה במילאנו עם יצירות מופת של רפאל, קראווג׳ו, מנטניה והייץ.',
    },
    castello: {
      name: 'קסטלו ספורצסקו ופיֶיטה רונדניני',
      area: 'פארקו סמפיונה',
      summary: 'מבצר רנסנסי מרשים עם מוזיאונים, חצרות פנימיות ופסלו האחרון של מיכלאנג׳לו.',
    },
    novecento: {
      name: 'מוזיאון הנובצ׳נטו',
      area: 'המרכז ההיסטורי',
      summary: 'אמנות איטלקית מודרנית מהמאה ה-20 עם תצפית מרהיבה מבעד לחלונות על כיכר הדואומו.',
    },
    prada: {
      name: 'פונדציונה פראדה ובר לוצ׳ה',
      area: 'פורטה רומאנה',
      summary: 'מתחם אמנות עכשווית ואדריכלות נועזת של רם קולהאס, כולל בר לוצ׳ה שעיצב ווס אנדרסון.',
    },
    scala: {
      name: 'תיאטרון לה סקאלה והמוזיאון',
      area: 'המרכז ההיסטורי',
      summary: 'אחד מבתי האופרה המפורסמים בעולם — סיור במוזיאון, באולם האדום-זהב ובתלבושות היסטוריות.',
    },
    qcterme: {
      name: 'ספא תרמי QC Terme Milano',
      area: 'פורטה רומאנה',
      summary: 'ספא חורפי מפנק עם בריכות מים חמים בחוץ, סאונות ומקלחות חוויה בין חומות ספרדיות עתיקות.',
    },
    navigli: {
      name: 'תעלות נאווילי ואפריטיבו בערב',
      area: 'נאווילי',
      summary: 'רובע התעלות התוסס של מילאנו — מושלם לטיול ערב, גלריות קטנות ואפריטיבו איטלקי אותנטי.',
    },
    quadrilatero: {
      name: 'משולש האופנה וסיילים של ינואר',
      area: 'מונטנפוליאונה',
      summary: 'בירת האופנה העולמית בוויה מונטנפוליאונה וויה דלה ספיגה בשיא עונת ההנחות החורפית.',
    },
    triennale: {
      name: 'טריאנלה מילאנו — מוזיאון העיצוב',
      area: 'פארקו סמפיונה',
      summary: 'מוזיאון העיצוב האיטלקי האייקוני עם תערוכות אדריכלות, אופנה, עיצוב תעשייתי וקפה פנורמי.',
    },
    sansatiro: {
      name: 'סנטה מריה פרסו סן סאטירו',
      area: 'המרכז ההיסטורי',
      summary: 'אשליית פרספקטיבה גאונית של ברמנטה מ-1482 החבויה בסמטה שקטה ליד ויה טורינו.',
    },
    necchi: {
      name: 'וילה נקי קמפיליו',
      area: 'פורטה ונציה',
      summary: 'וילת אר-דקו אלגנטית משנות ה-30 עם גינה פרטית וחדרי עיצוב שמורים מבית היוצר של פיירו פורטלופי.',
    },
    cimitero: {
      name: 'בית הקברות המונומנטלי',
      area: 'מונומנטלה',
      summary: 'מוזיאון פסלים פתוח יוצא דופן עם אחוזות קבר מפוסלות ואדריכלות מרשימה מכל תקופה.',
    },
    mercato: {
      name: 'מרקטו צ׳נטראלה מילאנו',
      area: 'צ׳נטראלה',
      summary: 'שוק אוכל מקורה משובח צמוד לתחנה המרכזית — פסטה טרייה, פיצה, פטריות כמהין, יין וקינוחים.',
    },
    solferino: {
      name: 'סמטאות בררה וארוחת ריזוטו',
      area: 'בררה',
      summary: 'שיטוט רגלי בין רחובות מרוצפי אבן, בוטיקים, בשמים וארוחת ריזוטו אלה מילנזה מסורתית.',
    },
    palazzoreale: {
      name: 'תערוכות בפאלאצו ריאלה',
      area: 'המרכז ההיסטורי',
      summary: 'הארמון המלכותי ההיסטורי לצד הדואומו המארח תערוכות אמנות בינלאומיות מתחלפות.',
    },
    'dt-venice': {
      name: 'ונציה: גשר ריאלטו, התעלה הגדולה וסן מרקו',
      area: '2:25 שעות ברכבת מהירה',
      summary: 'יום קסום בעיר התעלות — גשר ריאלטו, שיט בוופורטו בתעלה הגדולה וכיכר סן מרקו.',
    },
    'dt-como': {
      name: 'אגם קומו ופוניקולר ברונטה',
      area: '40 דק׳ ברכבת',
      summary: 'נופי אלפים מושלגים על שפת אגם קומו ועלייה בפוניקולר לתצפית ברונטה.',
    },
    'dt-bergamo': {
      name: 'ברגמו אלטה (העיר העליונה העתיקה)',
      area: '50 דק׳ ברכבת',
      summary: 'עיירה עתיקה מוקפת חומות ונציאניות עם סמטאות ציוריות, כיכר וקיה ופוניקולר.',
    },
    'dt-varenna': {
      name: 'וארנה ומעבורת מרכז אגם קומו',
      area: '65 דק׳ ברכבת',
      summary: 'כפר דייגים צבעוני על שפת האגם עם טיילת האוהבים, וילה מונסטרו ומעבורת לבלאג׳ו.',
    },
    'dt-verona': {
      name: 'הארנה של ורונה ויינות ואלפוליצ׳לה',
      area: '75 דק׳ ברכבת',
      summary: 'האמפיתיאטרון הרומי השמור, כיכרות היסטוריות, המרפסת של יוליה ויינות האזור.',
    },
    'dt-torino': {
      name: 'טורינו: ארמונות מלכותיים, ביצ׳רין ומוזיאון הקולנוע',
      area: '60 דק׳ ברכבת',
      summary: 'בירת פיימונטה האלגנטית עם בתי קפה היסטוריים, משקה הביצ׳רין ומולה אנטונליאנה.',
    },
    'dt-lugano': {
      name: 'לוגאנו, שווייץ (אגם אלפיני)',
      area: '75 דק׳ ברכבת',
      summary: 'טעימה משווייץ האיטלקית — טיילת אגם מרהיבה, הרים מושלגים ושוקולד שווייצרי.',
    },
    'dt-maggiore': {
      name: 'אגם מאג׳ורה וטיילת סטרזה',
      area: '65 דק׳ ברכבת',
      summary: 'טיילת חורפית שלווה מול האיים הבורומאיים והרי האלפים.',
    },
    'dt-pavia': {
      name: 'פאביה ומנזר צ׳רטוזה די פאביה',
      area: '35 דק׳ ברכבת',
      summary: 'אחד ממנזרי הרנסנס המפוארים באיטליה ועיר אוניברסיטאית עתיקה.',
    },
    'dt-franciacorta': {
      name: 'יקבי היין המבעבע של פרנצ׳קורטה',
      area: '55 דק׳ ברכבת',
      summary: 'טעימות יין מבעבע איטלקי משובח במרתפים היסטוריים מול נופי כרמים.',
    },
    'dt-monza': {
      name: 'הווילה המלכותית והפארק של מונצה',
      area: '15 דק׳ ברכבת',
      summary: 'ארמון ניאו-קלאסי מרהיב ופארק ענק במרחק נסיעה קצרה ממילאנו.',
    },
  };

  const UI_EXACT_HE = {
    // Header & Utility Bar
    'Milano & Venice Adventures': 'הרפתקאות מילאנו וונציה',
    '11–14 Jan 2027': '11–14 בינואר 2027',
    'Quaderno Milanese': 'מחברת מילאנו',
    'Four winter days of Duomo spires, art, aperitivo & Italian rail escapes.': 'ארבעה ימי חורף של צריחי הדואומו, אמנות, אפריטיבו וטיולי רכבת באיטליה.',
    'Dark': 'כהה',
    'Light': 'בהיר',
    'EUR & Budget': 'אירו ותקציב',
    'Frasi IT': 'איטלקית',
    'File Bug': 'דווח תקלה',
    'Install App': 'התקן אפליקציה',
    'SOS 112': 'חירום 112',
    '← Back to Home': 'חזרה לבית →',

    // Tabs & Bottom Dock
    'Home': 'בית',
    '4-Day Plan': 'תוכנית 4 ימים',
    'Plan': 'תוכנית',
    'PIN Vault': 'כספת PIN',
    'Vault': 'כספת',
    'Weather & Packing': 'מזג אוויר ואריזה',
    'Weather': 'מזג אוויר',
    'Explore (29)': 'לגלות (29)',
    'Explore': 'לגלות',

    // Overview
    'Top 3 All-Flavor Matches': '3 ההמלצות המובילות עבורך',
    'Explore All 29 →': 'לכל 29 האטרקציות ←',
    'Full 4-Day Plan →': 'לתוכנית המלאה ←',
    'Open Advisor →': 'ליועץ הלבוש ←',
    'Milano Preparation Milestones': 'צ׳ק-ליסט הכנות לטיול',
    'Milano Airport Transfer Picker': 'הגעה משדות התעופה במילאנו',
    'Auto-Build Starter Plan': 'בנה תוכנית אוטומטית',
    'Auto-Build 4-Day Starter Plan': 'בנה תוכנית 4 ימים אוטומטית',
    'Taxi Card': 'כרטיס לנהג מונית',
    'Show to Taxi': 'הצג לנהג מונית',
    '+ Add Jan 11 & Jan 14': '+ הוסף 11 ו-14 בינואר',

    // Explore & Presets & Flavors
    '29 Winter-Verified Entries (incl. Venice)': '29 המלצות חורף מאומתות (כולל ונציה)',
    'Explore Milano & Rail Day Trips': 'גלו את מילאנו וטיולי הרכבת',
    'Tune 9 Flavors': 'כוונן 9 טעמים',
    'Hide Taste Tuner': 'הסתר כוונון טעמים',
    'All Flavors': 'כל הטעמים',
    'Art & Design': 'אמנות ועיצוב',
    'Food & Aperitivo': 'אוכל ואפריטיבו',
    'Lakes & Wellness': 'אגמים וספא',
    'Art & Culture': 'אמנות ותרבות',
    'Food & Wine': 'אוכל ויין',
    'Fashion & Design': 'אופנה ועיצוב',
    'Architecture': 'אדריכלות',
    'Aperitivo': 'אפריטיבו',
    'Nature & Lakes': 'טבע ואגמים',
    'Wellness & Spa': 'ספא ורוגע',
    'Hidden Gems': 'פנינים נסתרות',
    'Rail Day Trips': 'טיולי רכבת',
    'All (29)': 'הכל (29)',
    'Milano (18)': 'מילאנו (18)',
    'Rail Day Trips (11)': 'טיולי רכבת (11)',
    'Rail Day Trip': 'טיול יום ברכבת',
    'Direct Rail Day Trip': 'טיול יום ישיר ברכבת',
    'Open Mon–Thu': 'פתוח שני–חמישי',
    'Open daily (Mon–Thu)': 'פתוח כל יום (שני–חמישי)',
    'Full Details': 'פרטים מלאים',
    '+ Add to Plan': '+ הוסף לתוכנית',
    '+ Add to 4-Day Plan': '+ הוסף לתוכנית 4 הימים',
    'Maps ↗': 'מפות ↗',
    'Google Maps ↗': 'גוגל מפות ↗',
    'Apple Maps': 'מפות אפל',
    'Photos & Guide →': 'תמונות ומדריך ←',
    'Highlights & What to Expect': 'נקודות שיא ומה מצפה לכם',
    '🚆 Getting There': '🚆 איך מגיעים',
    '⏰ Best Time & Insider Tip': '⏰ זמן מומלץ וטיפ מקומי',
    'indoor': 'מקורה',
    'outdoor': 'בחוץ',
    'mixed': 'משולב',

    // Itinerary
    '4-Day Milano Itinerary': 'תוכנית 4 ימים במילאנו',
    '1-Tap Indoor Swap': 'החלפה מהירה למקורה',
    'Export .ics': 'ייצוא ליומן (.ics)',
    'Move to Wed Jan 13': 'העבר לרביעי 13 בינואר',
    'Remove': 'הסר',
    'Swap': 'החלף',

    // Vault
    'Travel Documents & Fly Cards': 'מסמכי נסיעה וכרטיסי טיסה',
    'Lock Now': 'נעל כעת',
    '+ Add Document': '+ הוסף מסמך',
    '+ Add First Document': '+ הוסף מסמך ראשון',
    'Save to Vault': 'שמור בכספת',
    'Emergency & Milano Quick-Dial (112 · Taxis · Airports)': 'חיוג מהיר לחירום, מוניות ושדות תעופה',

    // Weather
    'Weather & Clothing Advisor': 'מזג אוויר ויועץ לבוש',
    'What to Wear in Milano': 'מה ללבוש במילאנו',

    // Drawers & Modals
    'Quick Tool': 'כלי מהיר',
    '+ Log Expense': '+ רשום הוצאה',
    'File a Bug Report': 'דיווח תקלה או בקשה',
    'One-Time Connect (1 min)': 'חיבור חד-פעמי (דקה)',
    'No GitHub popups after': 'ללא מעבר ל-GitHub לאחר מכן',
    'Connect': 'חבר',
    'Update': 'עדכן',
    'Send Bug Report': 'שלח דיווח תקלה',
    'Save Offline Draft': 'שמור טיוטה לאופליין',
    'Or open manually in GitHub Issues': 'או פתח ידנית ב-GitHub Issues',
    'Tap to upload a screenshot': 'הקש להעלאת צילום מסך',
    'Auto-compressed for fast mobile upload': 'דחיסה אוטומטית להעלאה מהירה מהטלפון',
    'What went wrong or what should be fixed?': 'מה קרה או מה תרצו שנתקן?',
    'Saved Offline Drafts': 'טיוטות שמורות באופליין',
    'Load': 'טען',
    'Token settings': 'הגדרות טוקן',
    'Connected to GitHub ✓ · Auto-fix enabled': 'מחובר ל-GitHub ✓ · תיקון אוטומטי פעיל',
    'Install Milano Trip': 'התקנת אפליקציית Milano Trip',
    'Online': 'מקוון',
    'Offline': 'אופליין',
  };

  const PLACEHOLDER_HE = {
    'Search places, neighborhoods...': 'חיפוש אטרקציות, שכונות...',
    'Describe the bug or the fix you want...': 'תארו את התקלה או השינוי שתרצו...',
    'e.g. Bottom bar overlaps on phone': 'לדוגמה: כפתור חתוך בתפריט התחתון',
  };

  const REGEX_HE = [
    [/^📷 (\d+) Photos →$/, '📷 $1 תמונות ←'],
    [/^(\d+)% Match$/, 'התאמה $1%'],
    [/^Closed Mon&Tue$/, 'סגור שני ושלישי'],
    [/^Closed Mon$/, 'סגור בימי שני'],
    [/^Closed Tue$/, 'סגור בימי שלישי'],
    [/^Save Offline Draft \((\d+) saved\)$/, 'שמור טיוטה באופליין ($1 שמורות)'],
    [/^Tab: (.+)$/, 'לשונית: $1'],
    [/^Mon Jan 11$/, 'יום ב׳, 11 בינואר'],
    [/^Tue Jan 12$/, 'יום ג׳, 12 בינואר'],
    [/^Wed Jan 13$/, 'יום ד׳, 13 בינואר'],
    [/^Thu Jan 14$/, 'יום ה׳, 14 בינואר'],
    [/^Day 1 — Mon Jan 11$/, 'יום 1 — שני, 11 בינואר'],
    [/^Day 2 — Tue Jan 12$/, 'יום 2 — שלישי, 12 בינואר'],
    [/^Day 3 — Wed Jan 13$/, 'יום 3 — רביעי, 13 בינואר'],
    [/^Day 4 — Thu Jan 14$/, 'יום 4 — חמישי, 14 בינואר'],
  ];

  function translateText(raw) {
    if (!raw || !raw.trim()) return raw;
    const trimmed = raw.trim();
    if (UI_EXACT_HE[trimmed]) {
      return raw.replace(trimmed, UI_EXACT_HE[trimmed]);
    }
    for (const [re, repl] of REGEX_HE) {
      if (re.test(trimmed)) {
        return raw.replace(trimmed, trimmed.replace(re, repl));
      }
    }
    return raw;
  }

  function applyHebrewDom(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parentTag = node.parentElement && node.parentElement.tagName;
      if (parentTag === 'SCRIPT' || parentTag === 'STYLE' || parentTag === 'CODE') continue;
      const next = translateText(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
    }
    root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
      const ph = el.getAttribute('placeholder');
      if (ph && PLACEHOLDER_HE[ph]) el.setAttribute('placeholder', PLACEHOLDER_HE[ph]);
    });
  }

  return {
    CATALOG_HE,
    translateText,
    applyHebrewDom,
  };
})();
