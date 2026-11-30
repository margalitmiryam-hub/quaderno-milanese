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
    // Header & Utility Bar (natural Hebrew title & subtitle)
    'Milano & Venice Adventures': 'מילאנו וונציה · יומן מסע',
    '11–14 Jan 2027': '11–14 בינואר 2027',
    'Quaderno Milanese': 'הטיול שלנו למילאנו וונציה',
    'Four winter days of Duomo spires, art, aperitivo & Italian rail escapes.': 'ארבעה ימי חורף של צריחי הדואומו, אמנות, אפריטיבו וטיולי רכבת באיטליה.',
    'Dark': 'כהה',
    'Light': 'בהיר',
    'EUR & Budget': 'אירו ותקציב',
    'Frasi IT': 'שיחון איטלקית',
    'File Bug': 'דווח תקלה',
    'Request Feature': 'בקשת פיצ׳ר',
    'Request a Feature': 'בקשת פיצ׳ר חדש',
    'What feature or improvement would you like?': 'איזה פיצ׳ר או שיפור תרצו להוסיף?',
    'Send Feature Request': 'שלח בקשת פיצ׳ר',
    'Install App': 'התקן אפליקציה',
    'SOS 112': 'חירום 112',
    '← Back to Home': 'חזרה לבית →',

    // Tabs & Bottom Dock
    'Home': 'בית',
    '4-Day Plan': 'תוכנית 4 ימים',
    'Plan': 'תוכנית',
    'PIN Vault': 'כספת',
    'Vault': 'כספת',
    'Weather & Packing': 'מזג אוויר ואריזה',
    'Weather': 'מזג אוויר',
    'Explore (29)': 'לגלות (29)',
    'Explore': 'לגלות',

    // Overview KPIs & Sections
    'Countdown': 'ספירה לאחור',
    'days': 'ימים',
    'Mon Jan 11, 2027': 'יום ב׳, 11 בינואר 2027',
    'Readiness': 'מוכנות לטיול',
    'Autopilot active': 'מעקב אוטומטי פעיל',
    'Milano Jan Avg': 'ממוצע ינואר במילאנו',
    'Trip Budget': 'תקציב הטיול',
    'Actual vs Planned': 'בפועל מול מתוכנן',
    'Pre-Trip Readiness Autopilot': 'רשימת הכנות אוטומטית',
    'Milano Preparation Milestones': 'משימות הכנה לטיול',
    'Auto': 'אוטומטי',
    'Now': 'עכשיו',
    '4–6 wks ahead': '4–6 שבועות מראש',
    '2–3 wks ahead': '2–3 שבועות מראש',
    '2 wks ahead': 'שבועיים מראש',
    'Dec 27, 2026': '27 בדצמבר 2026',
    '2 days before': 'יומיים לפני',
    'Lock Document Vault with a 4–6 digit PIN': 'נעל את כספת המסמכים עם קוד PIN (4–6 ספרות)',
    'Book Cenacolo Vinciano (The Last Supper)': 'הזמן כרטיסים לסעודה האחרונה (צ׳נאקולו)',
    'Save flight & hotel confirmation in Vault': 'שמור אישורי טיסה ומלון בכספת',
    'Add airport transfer (MXP / LIN / BGY)': 'הוסף הגעה משדה התעופה (MXP / LIN / BGY)',
    'Review 16-day live forecast (unlocks Dec 27)': 'בדוק תחזית חיה ל-16 יום (נפתחת ב-27 בדצמבר)',
    'Clothing & Climate': 'לבוש ואקלים',
    'ERA5 5-yr Baseline': 'ממוצע 5 שנים (ERA5)',
    'Live unlocks Dec 27': 'תחזית חיה ב-27 בדצמבר',
    'Open Advisor →': 'ליועץ הלבוש ←',
    'Up Next in Milano': 'הבא בתוכנית במילאנו',
    'Full 4-Day Plan →': 'לתוכנית 4 הימים ←',
    'Your 4-day itinerary is a blank canvas.': 'תוכנית 4 הימים שלך עדיין ריקה.',
    'Auto-Build Starter Plan': 'בנה תוכנית אוטומטית',
    'Auto-Build 4-Day Starter Plan': 'בנה תוכנית 4 ימים אוטומטית',
    'Arrivals & Departures': 'הגעות וטיסות',
    'Milano Airport Transfer Picker': 'בחירת הגעה משדה התעופה',
    '+ Add Jan 11 & Jan 14': '+ הוסף ל-11 ו-14 בינואר',
    'Recommended': 'מומלץ',
    'Curated For Your Profile': 'מותאם להעדפות שלך',
    'Top 3 All-Flavor Matches': '3 ההמלצות המובילות עבורך',
    'Explore All 29 →': 'לכל 29 האטרקציות ←',
    'Details →': 'פרטים ←',
    'Taxi Card': 'כרטיס למונית',
    'Show to Taxi': 'הצג לנהג מונית',

    // Airports
    'Milano Malpensa': 'מילאנו מלפנסה',
    'Milano Linate': 'מילאנו לינטה',
    'Milano Bergamo': 'מילאנו ברגמו',
    '49 km NW': '49 ק״מ צפון-מערב',
    '8 km E': '8 ק״מ מזרח',
    '52 km NE': '52 ק״מ צפון-מזרח',
    'Malpensa Express Train': 'רכבת מלפנסה אקספרס',
    'Malpensa Shuttle / Terravision': 'אוטובוס שאטל / Terravision',
    'Official Fixed-Fare White Taxi': 'מונית לבנה רשמית בתעריף קבוע',
    'M4 Blue Metro (Direct)': 'מטרו M4 כחול (ישיר)',
    'Official Metered White Taxi': 'מונית לבנה רשמית עם מונה',
    'Orio Shuttle / Terravision Bus': 'אוטובוס Orio Shuttle / Terravision',
    'ATB Bus + Trenord Train': 'אוטובוס ATB + רכבת Trenord',
    'Milano Centrale or Cadorna': 'מילאנו צ׳נטראלה או קדורנה',
    'Milano Centrale': 'מילאנו צ׳נטראלה',
    'Any central Milano address': 'כל כתובת במרכז מילאנו',
    'San Babila (Duomo) / Sant’Ambrogio': 'סן בבילה (דואומו) / סנט אמברוג׳ו',
    'Central Milano hotels': 'מלונות במרכז מילאנו',
    'Traffic-proof rail; tap contactless card or buy via Trenord app.': 'רכבת ללא פקקים — שלמו בכרטיס אשראי ללא מגע או באפליקציית Trenord.',
    'Budget coach direct to Centrale.': 'אוטובוס ישיר ומשתלם לתחנת צ׳נטראלה.',
    'Official €110 fixed tariff incl. luggage & highway tolls.': 'תעריף רשמי קבוע של €110 כולל מזוודות ואגרות כביש.',
    '12 min to city center — just tap contactless card at the gate.': '12 דקות למרכז העיר — פשוט להצמיד כרטיס אשראי בשער.',
    'Door-to-door convenience with winter luggage.': 'נוחות מדלת לדלת עם מזוודות חורף.',
    'Direct nonstop coach from terminal arrivals.': 'אוטובוס ישיר ללא עצירות מאולם הנחיתות.',
    'Easy option if pairing with Bergamo Alta.': 'אפשרות נוחה אם משלבים ביקור בברגמו אלטה.',

    // Explore & Presets & Flavors
    '29 Winter-Verified Entries (incl. Venice)': '29 המלצות חורף מאומתות (כולל ונציה)',
    'Explore Milano & Rail Day Trips': 'גלו את מילאנו וטיולי הרכבת',
    'Tune 9 Flavors': 'התאמת העדפות',
    'Hide Taste Tuner': 'הסתר התאמת העדפות',
    'All Flavors': 'הכל מהכל',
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
    'Mon Jan 11 – Thu Jan 14, 2027': 'שני 11 בינואר – חמישי 14 בינואר 2027',
    '1-Tap Indoor Swap': 'החלפה מהירה למקורה',
    'Export .ics': 'ייצוא ליומן (.ics)',
    'Add Stop': 'הוסף עצירה',
    'No stops scheduled yet for this day.': 'עדיין לא שובצו עצירות ליום זה.',
    'Move to Wed Jan 13': 'העבר לרביעי 13 בינואר',
    'Milan Closure Guard:': 'התראת סגירת מוזיאונים:',
    'Remove': 'הסר',
    'Swap': 'החלף',

    // Vault & Emergency
    'Mandatory PIN Lock': 'נעילת PIN חובה',
    'Vault Unlocked · PIN Protected': 'הכספת פתוחה · מוגנת ב-PIN',
    'Travel Documents & Fly Cards': 'מסמכי נסיעה וכרטיסי טיסה',
    'Your Travel Vault is Ready': 'כספת הנסיעה שלך מוכנה',
    'Save flight PNRs, frequent flyer cards, hotel confirmations (with 1-tap Show-to-Taxi), and passport details safely behind your PIN.': 'שמרו מספרי הזמנת טיסה, כרטיסי נוסע מתמיד, אישורי מלון (עם כרטיס להצגה למונית) ופרטי דרכון בבטחה מאחורי קוד PIN.',
    'Lock Now': 'נעל כעת',
    '+ Add Document': '+ הוסף מסמך',
    '+ Add First Document': '+ הוסף מסמך ראשון',
    'Save to Vault': 'שמור בכספת',
    'Flight': 'טיסה',
    'Hotel': 'מלון',
    'Passport / ID': 'דרכון / ת״ז',
    'Transit': 'תחבורה',
    'Emergency & Milano Quick-Dial': 'חיוג מהיר לחירום במילאנו',
    'Emergency & Milano Quick-Dial (112 · Taxis · Airports)': 'חיוג מהיר לחירום, מוניות ושדות תעופה',
    'Official public emergency, airport, transit, and licensed taxi numbers stay reachable even while your Vault is PIN-locked.': 'מספרי חירום רשמיים, שדות תעופה, תחבורה ציבורית ומוניות מורשות נשארים זמינים גם כשהכספת נעולה.',
    'European Emergency Number (Police / Medical / Fire)': 'מספר חירום אירופי (משטרה / רפואה / כיבוי)',
    'Medical Emergency / Ambulance (118)': 'חירום רפואי / אמבולנס (118)',
    'State Police (Polizia di Stato)': 'משטרת איטליה (Polizia di Stato)',
    'Milano Malpensa (MXP) & Linate (LIN) Info': 'מידע שדות התעופה מלפנסה ולינטה',
    'Milano Bergamo (BGY) Info': 'מידע שדה התעופה ברגמו (BGY)',
    'ATM Milano Public Transit': 'תחבורה ציבורית במילאנו (ATM)',
    'Trenord Regional & Malpensa Express': 'רכבות Trenord ומלפנסה אקספרס',
    'Radio Taxi Milano 02 8585': 'רדיו טקסי מילאנו 02 8585',
    'TaxiBlu Milano 02 4040': 'טקסי-בלו מילאנו 02 4040',

    // Weather & Packing
    'ERA5 Historical Baseline · Live Unlocks Dec 27': 'ממוצע היסטורי (ERA5) · תחזית חיה נפתחת ב-27 בדצמבר',
    'Weather & Clothing Advisor': 'מזג אוויר ויועץ לבוש',
    'Milano (Jan 11–14)': 'מילאנו (11–14 בינואר)',
    'Acclimatization Guidance': 'המלצת הסתגלות לקור',
    'ERA5 Baseline': 'ממוצע עונתי',
    'Layered Wardrobe': 'שיטת השכבות',
    'What to Wear in Milano': 'מה ללבוש במילאנו',
    'Weather-Synced Packing': 'רשימת אריזה חכמה',
    'Significant winter contrast — pack merino thermal base layers, windproof insulated coat, scarf & gloves.': 'הפרש טמפרטורות משמעותי — ארזו שכבת בסיס תרמית ממרינו, מעיל חורף חסין רוח, צעיף וכפפות.',
    'Layer easily for crisp outdoor piazzas and warmly heated Milano museums, cafés & metro trains.': 'התלבשו בשכבות נוחות כדי לעבור בקלות בין הכיכרות הקרירות למוזיאונים, בתי הקפה והמטרו המחוממים.',
    'Crisp winter air, misty morning': 'אוויר חורפי צלול, בוקר מעורפל',
    'Partly cloudy, bright midday sun': 'מעונן חלקית, שמש נעימה בצהריים',
    'Cool & damp winter drizzle risk': 'קר ולח עם סיכוי לטפטוף חורפי',
    'Bright crisp departure morning': 'בוקר טיסה בהיר וקריר',
    'Thermal merino base layer tops (×3)': 'חולצות בסיס תרמיות ממרינו (×3)',
    'Warm wool/cashmere sweater (×2)': 'סוודר צמר / קשמיר חם (×2)',
    'Windproof insulated winter coat': 'מעיל חורף חם וחסין רוח',
    'Water-resistant walking boots': 'מגפי הליכה עמידים למים',
    'Scarf, leather/knit gloves & beanie': 'צעיף, כפפות וכובע חורף',
    'Compact travel umbrella': 'מטרייה מתקפלת קומפקטית',
    'Smart-casual Milanese aperitivo outfit': 'לבוש אלגנטי-נינוח לאפריטיבו במילאנו',
    'EU Type C/L power adapter + power bank': 'מתאם חשמל אירופאי + מטען נייד',
    'Base': 'בסיס',
    'Mid': 'שכבת ביניים',
    'Outerwear': 'מעיל',
    'Footwear': 'הנעלה',
    'Accessories': 'אביזרים',
    'Essentials': 'חיוני',

    // FX & Budget Drawer
    'EUR (€)': 'אירו (€)',
    'Planned Itinerary': 'מתוכנן בתוכנית',
    'Actual Logged': 'הוצאות בפועל',
    '+ Log Expense': '+ רשום הוצאה',
    'Milano January Saldi & Tax-Free VAT': 'סיילים של ינואר והחזר מע״מ במילאנו',
    'Jan 11–14 hits prime first-week Winter Sales (30–50% off). Non-EU visitors can claim ~11–14% VAT refund on single-store purchases over': '11–14 בינואר נופלים בדיוק בשבוע הראשון של סייל החורף (30–50% הנחה). תיירים מחוץ לאיחוד האירופי זכאים לכ-11–14% החזר מע״מ בקנייה בחנות אחת מעל',
    '— bring your passport and validate at the MXP/LIN/BGY OTELLO kiosk.': '— הביאו דרכון ואשרו את ההחזר בעמדת OTELLO בשדה התעופה.',

    // Taxi Card & Bug Reporter & Install
    'Taxi & Staff Card': 'כרטיס להצגה לנהג מונית',
    'Open in Google Maps →': 'פתח בגוגל מפות ←',
    'Quick Tool': 'כלי מהיר',
    'File a Bug Report': 'דיווח תקלה או בקשה',
    'One-Time Connect (1 min)': 'חיבור חד-פעמי (דקה)',
    'No GitHub popups after': 'ללא מעבר ל-GitHub לאחר מכן',
    'Create a fine-grained token on GitHub →': 'צור טוקן ב-GitHub ←',
    'Connect': 'חבר',
    'Update': 'עדכן',
    'Screenshot': 'צילום מסך',
    '(optional)': '(אופציונלי)',
    'Short Title': 'כותרת קצרה',
    'Send Bug Report': 'שלח דיווח תקלה',
    'Save Offline Draft': 'שמור טיוטה באופליין',
    'Or open manually in GitHub Issues': 'או פתח ידנית ב-GitHub Issues',
    'Open manually in GitHub Issues instead': 'פתח ידנית ב-GitHub Issues במקום',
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
    'Describe the new feature or idea you want added...': 'תארו את הפיצ׳ר או הרעיון שתרצו להוסיף...',
    'e.g. Add shopping list or restaurant notes': 'לדוגמה: הוספת רשימת קניות או הערות למסעדות',
  };

  const REGEX_HE = [
    [/^📷 (\d+) Photos →$/, '📷 $1 תמונות ←'],
    [/^(\d+)% Match$/, 'התאמה $1%'],
    [/^Closed Mon&Tue$/, 'סגור שני ושלישי'],
    [/^Closed Mon$/, 'סגור בימי שני'],
    [/^Closed Tue$/, 'סגור בימי שלישי'],
    [/^Save Offline Draft \((\d+) saved\)$/, 'שמור טיוטה באופליין ($1 שמורות)'],
    [/^Tab: (.+)$/, 'לשונית: $1'],
    [/^Pack winter layers & essentials \((\d+)% packed\)$/, 'ארוז שכבות חורף וציוד חיוני ($1% נארז)'],
    [/^Much colder than (.+) \(([^)]+)\)$/, 'קר משמעותית מ$1 ($2)'],
    [/^Crisper than (.+) \(([^)]+)\)$/, 'קריר יותר מ$1 ($2)'],
    [/^Similar to (.+) \(([^)]+)\)$/, 'דומה למזג האוויר ב$1 ($2)'],
    [/^vs (.+)$/, 'לעומת $1'],
    [/^Mon 11$/, 'שני 11'],
    [/^Tue 12$/, 'שלישי 12'],
    [/^Wed 13$/, 'רביעי 13'],
    [/^Thu 14$/, 'חמישי 14'],
    [/^Monday, Jan 11$/, 'יום שני, 11 בינואר'],
    [/^Tuesday, Jan 12$/, 'יום שלישי, 12 בינואר'],
    [/^Wednesday, Jan 13$/, 'יום רביעי, 13 בינואר'],
    [/^Thursday, Jan 14$/, 'יום חמישי, 14 בינואר'],
    [/^Day 1 · Mon Jan 11$/, 'יום 1 · שני 11 בינואר'],
    [/^Day 2 · Tue Jan 12$/, 'יום 2 · שלישי 12 בינואר'],
    [/^Day 3 · Wed Jan 13$/, 'יום 3 · רביעי 13 בינואר'],
    [/^Day 4 · Thu Jan 14$/, 'יום 4 · חמישי 14 בינואר'],
    [/^Mon Jan 11$/, 'שני, 11 בינואר'],
    [/^Tue Jan 12$/, 'שלישי, 12 בינואר'],
    [/^Wed Jan 13$/, 'רביעי, 13 בינואר'],
    [/^Thu Jan 14$/, 'חמישי, 14 בינואר'],
    [/^(\d+) min$/, '$1 דק׳'],
    [/^(\d+)% rain$/, '$1% גשם'],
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
