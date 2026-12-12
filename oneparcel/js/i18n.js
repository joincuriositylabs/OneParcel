// Languages: English, Hindi, Bengali.
// Text in the pages is marked with data-i18n attributes; t('key') is used from scripts.
const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
];

const I18N = {
  en: {
    navHome: 'Home', navCouriers: 'Couriers', navHow: 'How it works', navTrack: 'Track a parcel',
    langTitle: 'Language', themeTitle: 'Toggle light/dark mode', homeTip: 'Back to top',

    liveTag: "Official courier tracking links",
    h1a: 'Track your', h1c: 'Shipment', courierWord: 'courier',
    landSub: 'One page for every courier. Enter your AWB and OneParcel opens the official tracking page for you.',
    btnStart: 'Track a Parcel', btnSee: 'See couriers',
    pickTitle: 'Pick your courier',
    pickLead: 'Choose one and your tracking page opens with it already selected.',
    howTitle: 'Three steps to your parcel', howLead: 'No account, no sign-up.',
    how1t: 'Paste your number',
    how1d: 'A tracking number, a tracking link or the SMS you received. Type it, paste it, or scan the barcode.',
    how2t: 'We find the courier',
    how2d: 'Auto Detection reads the number and picks the courier, or shows the likely ones to choose from.',
    how3t: "Open the tracking page",
    how3d: "The courier's own tracking page opens in a new tab with your shipment loaded.",
    whyLabel: 'Why use this',
    featL1: 'Everything you need.', featL2: "Nothing you don't.",
    feat1t: "Direct redirect",
    feat1d: "Takes you straight to the official courier tracking page. OneParcel shows no ads.",
    feat2t: "Official courier pages",
    feat2d: "Opens the courier's own tracking page, so the status you see comes from the courier itself. OneParcel does not store or change it.",
    feat3t: 'One-click tracking',
    feat3d: "Paste your AWB and press Enter. The courier's page opens in a new tab, so this page stays open.",
    ctaTitle: 'Got a tracking number?',

    pwaTitle: 'Install OneParcel', pwaSub: 'Add to home screen for quick access', pwaInstall: 'Install',
    footPowered: 'Powered by',
    footJoin: 'Join us',
    consentTitle: "Visit statistics?",
    consentText: "OneParcel would like to count visits with Vercel Web Analytics, to see which pages are used. It sets no cookies and builds no profile of you, and your tracking numbers are never part of it. It stays off unless you allow it. This is your choice under India's DPDP Act: saying no costs you nothing, and you can change your mind any time with Privacy settings in the footer.",
    consentAllow: "Allow analytics",
    consentDeny: "No thanks",
    consentLink: "Privacy notice",
    footPrivacy: "Privacy policy",
    footTerms: "Terms",
    footCookies: "Cookie policy",
    footConsent: "Privacy settings",
    footPause: "Pause animations",
    footPlay: "Play animations",
    footSkip: "Skip to main content",
    legalEnglishOnly: "These legal pages are available in English only.",
    footDisclaimer: "This tool opens official courier websites. OneParcel is not affiliated with, endorsed by or sponsored by any courier. Courier names belong to their owners.",
    capA: "A small thanks",
    capB: "Keeps it running",
    capC: "Helps with hosting",
    capD: "Big thanks",
    supBack: "Back to tracking",
    footSuggest: 'Suggestions', footRefer: 'Refer a friend', referCopied: '✓ Link copied!', referText: 'Track every courier in one place with OneParcel.', askTitle: 'Found your parcel?', askText: 'Tell us how OneParcel did, or send it to a friend.', askFeedback: 'Give feedback', askClose: 'Close', nfTitle: 'Wrong turn.', nfText: 'This page is not on the grid. Track your parcel from the tracker instead.', nfHome: 'Back to home',
    qtLabel: 'Paste a tracking number, link or SMS',
    qtPh: 'Paste number, link or SMS',
    qtBtn: 'Detect & track',
    qtFull: 'Open full tracker',
    boardTitle: 'Courier grid',
    boardReady: 'READY',
    secGrid: 'The Grid',
    secPit: 'Pit stop',
    secTele: 'Telemetry',
    secSpec: 'Tech spec',
    secWord: 'Sector',
    secAuto: 'Auto detection',
    secWall: 'Pit wall',
    secCrew: 'Pit crew',
    secRadio: 'Pit radio',
    statCouriers: 'Couriers',
    statLangs: 'Languages',
    statTeam: 'Team members',
    statAds: "Ads",
    feat4t: 'Auto Detection 2.0',
    feat4d: 'Paste a number, link or SMS. OneParcel finds the courier, and learns the numbers you use.',
    feat5t: 'Scan and bulk',
    feat5d: 'Scan the barcode with your camera, or track a whole list of numbers in one go.',
    feat6t: 'Private and ad-free',
    feat6d: "No sign-up and no ads. OneParcel keeps your tracking numbers in your browser, not on a server.",

    tagBegin: 'Select a courier to begin',
    subEmpty: 'Paste your number below, or pick your courier.',
    chipNone: 'No courier selected',
    btnNone: 'Select a courier first',
    labelAwb: 'Airway Bill (AWB) number', labelTracking: 'Tracking number', labelShipment: 'Shipment number',
    subAwb: "Enter your {name} AWB number below and open the official {name} website to see your shipment status.",
    subTracking: "Enter your {name} tracking number below and open the official {name} website to see your shipment status.",
    subShipment: "Enter your {name} shipment number below and open the official {name} website to see your shipment status.",
    btnTrack: 'Track {name} shipment', btnTrackName: 'Track {name}',
    eg: 'e.g. {x}',
    bulkBtn: 'Bulk',
    bulkPlaceholder: 'Paste multiple AWB numbers, one per line\ne.g.\n1234567890\n0987654321',
    bulkOpen: 'Open all in new tabs',
    scanTitle: 'Scan QR / barcode', pasteTitle: 'Paste from clipboard',
    recentLabel: 'Recently tracked', clearAll: 'Clear all',
    pinned: 'pinned', pinTip: 'Pin to top', unpinTip: 'Unpin', renameTip: 'Rename', removeTip: 'Remove',
    errEmpty: 'Please enter a tracking number to continue.',
    errShare: 'Enter a tracking number first.',
    kbdHint: 'to track',
    shareBtn: 'Share tracking link', shareCopied: '✓ Link copied!',
    captchaNote: 'Xpressbees requires a <strong>captcha verification</strong> on their website before showing tracking results.',
    bluedartNote: 'The Blue Dart website may occasionally be unavailable due to server issues. If it doesn’t load, try tracking your AWB on the DHL website instead.',
    shiprocketNote: "Tracking through Shiprocket is optional. You can also copy your AWB number and track it directly on the courier's own website. Shiprocket isn't required.",
    dtdcNote: 'DTDC asks you to enter a CAPTCHA on their website before it shows your shipment status.',
    subRedirectAwb: "{name} doesn't accept a number from other sites, so you'll paste your AWB number on their website.",
    subRedirectConsignment: "{name} doesn't accept a number from other sites, so you'll paste your consignment number on their website.",
    btnOpen: "Open {name} tracking",
    redirectNoteAwb: "Scan the barcode on your parcel, copy the AWB number, then open {name} and paste it there.",
    redirectNoteConsignment: "Scan the barcode on your parcel, copy the consignment number, then open {name} and paste it there.",
    labelConsignment: "Consignment number",
    copyNumber: "Copy number",
    copiedNumber: "Copied",
    errCopyEmpty: "Scan a barcode first.",
    scanPlaceholder: "Tap to scan",
    detBadge: 'Auto Detection 2.0',
    detMaybe: 'Could be',
    detNone: "Couldn't recognise this number. Pick your courier below.",
    detCleaned: 'Number picked out of your text',
    detPlaceholder: 'Paste a number, link or SMS',
    autoTitle: 'Not sure which courier?',
    autoSub: "Paste a tracking number, a tracking link or the SMS you received. We'll find the courier for you.",
    autoBtn: 'Detect courier',
    autoBest: 'Best match',
    autoLearned: 'Learned from you',
    autoTrack: 'Track',
    autoUse: 'Use in tracker below',
    step1: 'Select courier', step2: 'Enter number', step3: "Tracking page",
    qrTitle: 'Scan AWB barcode',
    qrClose: "Close",
    qrHint: 'Point your camera at the AWB barcode or QR code on the package',
    qrDenied: 'Camera access denied. Please allow camera permission.',
    labelModalTitle: 'Label this shipment', labelPlaceholder: 'e.g. Shoes from Myntra',
    cancel: 'Cancel', saveLabel: 'Save label',
  },

  hi: {
    navHome: 'होम', navCouriers: 'कूरियर', navHow: 'कैसे चलता है', navTrack: 'ट्रैक करें',
    langTitle: 'भाषा', themeTitle: 'लाइट/डार्क मोड बदलें', homeTip: 'ऊपर जाएँ',

    liveTag: "आधिकारिक कूरियर ट्रैकिंग लिंक",
    h1a: 'अपनी', h1c: 'शिपमेंट ट्रैक करें', courierWord: 'कूरियर',
    landSub: 'हर कूरियर के लिए एक ही पेज। अपना AWB नंबर डालें, और OneParcel आपके लिए आधिकारिक ट्रैकिंग पेज खोल देगा।',
    btnStart: 'पार्सल ट्रैक करें', btnSee: 'कूरियर देखें',
    pickTitle: 'अपना कूरियर चुनें',
    pickLead: 'एक चुनें, और ट्रैकिंग पेज उसी कूरियर के साथ पहले से चुना हुआ खुलेगा।',
    howTitle: 'आपके पार्सल तक तीन कदम', howLead: 'कोई अकाउंट नहीं, कोई साइन-अप नहीं।',
    how1t: 'अपना नंबर पेस्ट करें',
    how1d: 'ट्रैकिंग नंबर, ट्रैकिंग लिंक या मिला हुआ SMS। टाइप करें, पेस्ट करें, या बारकोड स्कैन करें।',
    how2t: 'हम कूरियर पहचानते हैं',
    how2d: 'ऑटो डिटेक्शन नंबर पढ़कर कूरियर चुनता है, या संभावित कूरियर दिखाता है।',
    how3t: "ट्रैकिंग पेज खोलें",
    how3d: 'कूरियर का अपना ट्रैकिंग पेज नए टैब में आपकी शिपमेंट के साथ खुल जाता है।',
    whyLabel: 'इसे क्यों इस्तेमाल करें',
    featL1: 'वह सब कुछ जो आपको चाहिए।', featL2: 'और कुछ भी फ़ालतू नहीं।',
    feat1t: "सीधा रीडायरेक्ट",
    feat1d: "आपको सीधे आधिकारिक कूरियर ट्रैकिंग पेज पर ले जाता है। OneParcel कोई विज्ञापन नहीं दिखाता।",
    feat2t: "आधिकारिक कूरियर पेज",
    feat2d: "कूरियर का अपना ट्रैकिंग पेज खोलता है, इसलिए जो स्टेटस दिखता है वह कूरियर से ही आता है। OneParcel उसे न सहेजता है, न बदलता है।",
    feat3t: 'एक क्लिक में ट्रैकिंग',
    feat3d: "अपना AWB पेस्ट करें और Enter दबाएँ। कूरियर का पेज नई टैब में खुलता है, इसलिए यह पेज खुला रहता है।",
    ctaTitle: 'ट्रैकिंग नंबर है?',

    pwaTitle: 'OneParcel इंस्टॉल करें', pwaSub: 'जल्दी खोलने के लिए होम स्क्रीन पर जोड़ें', pwaInstall: 'इंस्टॉल करें',
    footPowered: 'द्वारा संचालित',
    footJoin: 'हमसे जुड़ें',
    consentTitle: "विज़िट के आँकड़े?",
    consentText: "OneParcel Vercel Web Analytics से विज़िट गिनना चाहता है, ताकि पता चले कि कौन-से पेज इस्तेमाल होते हैं। यह कोई कुकी नहीं लगाता, आपकी कोई प्रोफ़ाइल नहीं बनाता, और आपके ट्रैकिंग नंबर इसका हिस्सा नहीं होते। जब तक आप अनुमति न दें, यह बंद रहता है। DPDP अधिनियम के तहत यह आपकी मर्ज़ी है: मना करने से आपको कुछ नहीं खोना पड़ता, और आप पाद-लेख में \"Privacy settings\" से कभी भी राय बदल सकते हैं।",
    consentAllow: "एनालिटिक्स की अनुमति दें",
    consentDeny: "नहीं, धन्यवाद",
    consentLink: "गोपनीयता सूचना",
    footPrivacy: "गोपनीयता नीति",
    footTerms: "शर्तें",
    footCookies: "कुकी नीति",
    footConsent: "गोपनीयता सेटिंग",
    footPause: "एनिमेशन रोकें",
    footPlay: "एनिमेशन चलाएँ",
    footSkip: "मुख्य सामग्री पर जाएँ",
    legalEnglishOnly: "ये क़ानूनी पेज केवल अंग्रेज़ी में उपलब्ध हैं।",
    footDisclaimer: "यह टूल आधिकारिक कूरियर वेबसाइटें खोलता है। OneParcel किसी भी कूरियर कंपनी से जुड़ा, उसके द्वारा समर्थित या प्रायोजित नहीं है। कूरियर के नाम उनके मालिकों के हैं।",
    capA: "छोटा-सा शुक्रिया",
    capB: "इसे चालू रखता है",
    capC: "होस्टिंग में मदद",
    capD: "बड़ा शुक्रिया",
    supBack: "ट्रैकिंग पर वापस जाएँ",
    footSuggest: 'सुझाव', footRefer: 'दोस्त को बताएं', referCopied: '✓ लिंक कॉपी हो गया!', referText: 'OneParcel पर एक ही जगह से हर कूरियर ट्रैक करें।', askTitle: 'पार्सल मिला?', askText: 'बताइए OneParcel कैसा लगा, या किसी दोस्त को भेजिए।', askFeedback: 'फ़ीडबैक दें', askClose: 'बंद करें', nfTitle: 'रास्ता भटक गए।', nfText: 'यह पेज यहाँ नहीं है। अपना पार्सल ट्रैकर से ट्रैक करें।', nfHome: 'होम पर वापस',
    qtLabel: 'ट्रैकिंग नंबर, लिंक या SMS पेस्ट करें',
    qtPh: 'नंबर, लिंक या SMS पेस्ट करें',
    qtBtn: 'पहचानें और ट्रैक करें',
    qtFull: 'पूरा ट्रैकर खोलें',
    boardTitle: 'कूरियर ग्रिड',
    boardReady: 'तैयार',
    secGrid: 'ग्रिड',
    secPit: 'पिट स्टॉप',
    secTele: 'टेलीमेट्री',
    secSpec: 'खूबियाँ',
    secWord: 'सेक्टर',
    secAuto: 'ऑटो डिटेक्शन',
    secWall: 'पिट वॉल',
    secCrew: 'पिट क्रू',
    secRadio: 'पिट रेडियो',
    statCouriers: 'कूरियर',
    statLangs: 'भाषाएँ',
    statTeam: 'टीम सदस्य',
    statAds: "विज्ञापन",
    feat4t: 'ऑटो डिटेक्शन 2.0',
    feat4d: 'नंबर, लिंक या SMS पेस्ट करें। OneParcel कूरियर पहचानता है और आपके नंबरों से सीखता है।',
    feat5t: 'स्कैन और बल्क',
    feat5d: 'कैमरे से बारकोड स्कैन करें, या नंबरों की पूरी सूची एक साथ ट्रैक करें।',
    feat6t: 'निजी और विज्ञापन-मुक्त',
    feat6d: "न साइन-अप, न विज्ञापन। OneParcel आपके ट्रैकिंग नंबर आपके ब्राउज़र में रखता है, किसी सर्वर पर नहीं।",

    tagBegin: 'शुरू करने के लिए कूरियर चुनें',
    subEmpty: 'नीचे अपना नंबर पेस्ट करें, या अपना कूरियर चुनें।',
    chipNone: 'कोई कूरियर नहीं चुना',
    btnNone: 'पहले कूरियर चुनें',
    labelAwb: 'एयरवे बिल (AWB) नंबर', labelTracking: 'ट्रैकिंग नंबर', labelShipment: 'शिपमेंट नंबर',
    subAwb: "नीचे अपना {name} AWB नंबर डालें और अपना शिपमेंट स्टेटस देखने के लिए आधिकारिक {name} वेबसाइट खोलें।",
    subTracking: "नीचे अपना {name} ट्रैकिंग नंबर डालें और अपना शिपमेंट स्टेटस देखने के लिए आधिकारिक {name} वेबसाइट खोलें।",
    subShipment: "नीचे अपना {name} शिपमेंट नंबर डालें और अपना शिपमेंट स्टेटस देखने के लिए आधिकारिक {name} वेबसाइट खोलें।",
    btnTrack: '{name} शिपमेंट ट्रैक करें', btnTrackName: '{name} ट्रैक करें',
    eg: 'जैसे {x}',
    bulkBtn: 'बल्क',
    bulkPlaceholder: 'एक से ज़्यादा AWB नंबर पेस्ट करें, हर लाइन में एक\nजैसे\n1234567890\n0987654321',
    bulkOpen: 'सभी को नए टैब में खोलें',
    scanTitle: 'QR / बारकोड स्कैन करें', pasteTitle: 'क्लिपबोर्ड से पेस्ट करें',
    recentLabel: 'हाल में ट्रैक किए गए', clearAll: 'सब हटाएँ',
    pinned: 'पिन किया', pinTip: 'ऊपर पिन करें', unpinTip: 'पिन हटाएँ', renameTip: 'नाम बदलें', removeTip: 'हटाएँ',
    errEmpty: 'आगे बढ़ने के लिए ट्रैकिंग नंबर डालें।',
    errShare: 'पहले ट्रैकिंग नंबर डालें।',
    kbdHint: 'ट्रैक करने के लिए',
    shareBtn: 'ट्रैकिंग लिंक शेयर करें', shareCopied: '✓ लिंक कॉपी हो गया!',
    captchaNote: 'Xpressbees अपनी वेबसाइट पर ट्रैकिंग नतीजे दिखाने से पहले <strong>कैप्चा वेरिफिकेशन</strong> माँगता है।',
    bluedartNote: 'सर्वर की समस्या के कारण Blue Dart की वेबसाइट कभी-कभी उपलब्ध नहीं हो सकती। अगर वह न खुले, तो इसके बजाय अपना AWB DHL की वेबसाइट पर ट्रैक करके देखें।',
    shiprocketNote: 'Shiprocket से ट्रैक करना ज़रूरी नहीं है। आप अपना AWB नंबर कॉपी करके सीधे कूरियर की अपनी वेबसाइट पर भी ट्रैक कर सकते हैं। Shiprocket की ज़रूरत नहीं है।',
    dtdcNote: 'DTDC की वेबसाइट पर शिपमेंट स्टेटस दिखने से पहले CAPTCHA भरना पड़ता है।',
    subRedirectAwb: "{name} दूसरी साइटों से नंबर नहीं लेता, इसलिए आपको अपना AWB नंबर उसकी वेबसाइट पर पेस्ट करना होगा।",
    subRedirectConsignment: "{name} दूसरी साइटों से नंबर नहीं लेता, इसलिए आपको अपना कंसाइनमेंट नंबर उसकी वेबसाइट पर पेस्ट करना होगा।",
    btnOpen: "{name} ट्रैकिंग खोलें",
    redirectNoteAwb: "अपने पार्सल का बारकोड स्कैन करें, AWB नंबर कॉपी करें, फिर {name} खोलकर वहाँ पेस्ट करें।",
    redirectNoteConsignment: "अपने पार्सल का बारकोड स्कैन करें, कंसाइनमेंट नंबर कॉपी करें, फिर {name} खोलकर वहाँ पेस्ट करें।",
    labelConsignment: "कंसाइनमेंट नंबर",
    copyNumber: "नंबर कॉपी करें",
    copiedNumber: "कॉपी हो गया",
    errCopyEmpty: "पहले बारकोड स्कैन करें।",
    scanPlaceholder: "स्कैन करने के लिए टैप करें",
    detBadge: 'ऑटो डिटेक्शन 2.0',
    detMaybe: 'ये हो सकता है',
    detNone: 'यह नंबर पहचाना नहीं गया। नीचे से कूरियर चुनें।',
    detCleaned: 'आपके टेक्स्ट से नंबर निकाला गया',
    detPlaceholder: 'नंबर, लिंक या SMS पेस्ट करें',
    autoTitle: 'कौन-सा कूरियर है, पता नहीं?',
    autoSub: 'ट्रैकिंग नंबर, ट्रैकिंग लिंक या मिला हुआ SMS पेस्ट करें। हम कूरियर पहचान लेंगे।',
    autoBtn: 'कूरियर पहचानें',
    autoBest: 'सबसे सटीक',
    autoLearned: 'आपकी पसंद से सीखा',
    autoTrack: 'ट्रैक करें',
    autoUse: 'नीचे ट्रैकर में उपयोग करें',
    step1: 'कूरियर चुनें', step2: 'नंबर डालें', step3: "ट्रैकिंग पेज",
    qrTitle: 'AWB बारकोड स्कैन करें',
    qrClose: "बंद करें",
    qrHint: 'अपना कैमरा पैकेज पर लगे AWB बारकोड या QR कोड की ओर करें',
    qrDenied: 'कैमरा की अनुमति नहीं मिली। कृपया कैमरा की अनुमति दें।',
    labelModalTitle: 'इस शिपमेंट को नाम दें', labelPlaceholder: 'जैसे Myntra से जूते',
    cancel: 'रद्द करें', saveLabel: 'नाम सेव करें',
  },

  bn: {
    navHome: 'হোম', navCouriers: 'কুরিয়ার', navHow: 'কীভাবে কাজ করে', navTrack: 'ট্র্যাক করুন',
    langTitle: 'ভাষা', themeTitle: 'লাইট/ডার্ক মোড পরিবর্তন করুন', homeTip: 'উপরে যান',

    liveTag: "অফিসিয়াল কুরিয়ার ট্র্যাকিং লিংক",
    h1a: 'আপনার', h1c: 'শিপমেন্ট ট্র্যাক করুন', courierWord: 'কুরিয়ার',
    landSub: 'সব কুরিয়ারের জন্য একটি পেজ। আপনার AWB নম্বর দিন, আর OneParcel আপনার জন্য অফিসিয়াল ট্র্যাকিং পেজ খুলে দেবে।',
    btnStart: 'পার্সেল ট্র্যাক করুন', btnSee: 'কুরিয়ার দেখুন',
    pickTitle: 'আপনার কুরিয়ার বেছে নিন',
    pickLead: 'একটি বেছে নিন, ট্র্যাকিং পেজ সেটি আগে থেকেই নির্বাচিত অবস্থায় খুলবে।',
    howTitle: 'আপনার পার্সেল পর্যন্ত তিন ধাপ', howLead: 'কোনো অ্যাকাউন্ট নয়, সাইন-আপ নয়।',
    how1t: 'আপনার নম্বর পেস্ট করুন',
    how1d: 'ট্র্যাকিং নম্বর, ট্র্যাকিং লিংক বা পাওয়া SMS। টাইপ করুন, পেস্ট করুন, বা বারকোড স্ক্যান করুন।',
    how2t: 'আমরা কুরিয়ার চিনে নিই',
    how2d: 'অটো ডিটেকশন নম্বর পড়ে কুরিয়ার বেছে নেয়, অথবা সম্ভাব্য কুরিয়ারগুলো দেখায়।',
    how3t: "ট্র্যাকিং পেজ খুলুন",
    how3d: 'কুরিয়ারের নিজস্ব ট্র্যাকিং পেজ নতুন ট্যাবে আপনার শিপমেন্টসহ খুলে যায়।',
    whyLabel: 'কেন ব্যবহার করবেন',
    featL1: 'আপনার যা দরকার, সবই।', featL2: 'অপ্রয়োজনীয় কিছুই নয়।',
    feat1t: "সরাসরি রিডাইরেক্ট",
    feat1d: "আপনাকে সরাসরি অফিসিয়াল কুরিয়ার ট্র্যাকিং পেজে নিয়ে যায়। OneParcel কোনো বিজ্ঞাপন দেখায় না।",
    feat2t: "অফিসিয়াল কুরিয়ার পেজ",
    feat2d: "কুরিয়ারের নিজস্ব ট্র্যাকিং পেজ খোলে, তাই যে স্ট্যাটাস দেখেন তা কুরিয়ারের কাছ থেকেই আসে। OneParcel তা সংরক্ষণ বা পরিবর্তন করে না।",
    feat3t: 'এক ক্লিকে ট্র্যাকিং',
    feat3d: "আপনার AWB পেস্ট করে Enter চাপুন। কুরিয়ারের পেজ নতুন ট্যাবে খোলে, তাই এই পেজ খোলা থাকে।",
    ctaTitle: 'ট্র্যাকিং নম্বর আছে?',

    pwaTitle: 'OneParcel ইনস্টল করুন', pwaSub: 'দ্রুত খুলতে হোম স্ক্রিনে যোগ করুন', pwaInstall: 'ইনস্টল করুন',
    footPowered: 'দ্বারা চালিত',
    footJoin: 'আমাদের সাথে যোগ দিন',
    consentTitle: "ভিজিটের পরিসংখ্যান?",
    consentText: "OneParcel Vercel Web Analytics দিয়ে ভিজিট গুনতে চায়, যাতে বোঝা যায় কোন পেজগুলো ব্যবহার হয়। এটি কোনো কুকি সেট করে না, আপনার কোনো প্রোফাইল বানায় না, এবং আপনার ট্র্যাকিং নম্বর এর অংশ নয়। আপনি অনুমতি না দিলে এটি বন্ধ থাকে। DPDP আইন অনুযায়ী এটি আপনার সিদ্ধান্ত: না বললে আপনার কোনো ক্ষতি নেই, আর পাতার নিচের \"Privacy settings\" থেকে যেকোনো সময় মত বদলাতে পারেন।",
    consentAllow: "অ্যানালিটিক্সের অনুমতি দিন",
    consentDeny: "না, ধন্যবাদ",
    consentLink: "গোপনীয়তা বিজ্ঞপ্তি",
    footPrivacy: "গোপনীয়তা নীতি",
    footTerms: "শর্তাবলি",
    footCookies: "কুকি নীতি",
    footConsent: "গোপনীয়তা সেটিংস",
    footPause: "অ্যানিমেশন থামান",
    footPlay: "অ্যানিমেশন চালান",
    footSkip: "মূল বিষয়বস্তুতে যান",
    legalEnglishOnly: "এই আইনি পেজগুলো শুধু ইংরেজিতে পাওয়া যায়।",
    footDisclaimer: "এই টুল অফিসিয়াল কুরিয়ার ওয়েবসাইট খোলে। OneParcel কোনো কুরিয়ারের সঙ্গে যুক্ত নয় এবং তাদের দ্বারা সমর্থিত বা পৃষ্ঠপোষিত নয়। কুরিয়ারের নাম তাদের মালিকদের।",
    capA: "ছোট্ট ধন্যবাদ",
    capB: "এটি চালু রাখে",
    capC: "হোস্টিংয়ে সাহায্য",
    capD: "বড় ধন্যবাদ",
    supBack: "ট্র্যাকিংয়ে ফিরে যান",
    footSuggest: 'পরামর্শ', footRefer: 'বন্ধুকে জানান', referCopied: '✓ লিংক কপি হয়েছে!', referText: 'OneParcel-এ এক জায়গা থেকে সব কুরিয়ার ট্র্যাক করুন।', askTitle: 'পার্সেল পেয়েছেন?', askText: 'OneParcel কেমন লাগল জানান, বা কোনো বন্ধুকে পাঠান।', askFeedback: 'মতামত দিন', askClose: 'বন্ধ করুন', nfTitle: 'ভুল মোড়।', nfText: 'এই পেজটি এখানে নেই। ট্র্যাকার থেকে আপনার পার্সেল ট্র্যাক করুন।', nfHome: 'হোমে ফিরুন',
    qtLabel: 'ট্র্যাকিং নম্বর, লিংক বা SMS পেস্ট করুন',
    qtPh: 'নম্বর, লিংক বা SMS পেস্ট করুন',
    qtBtn: 'শনাক্ত করে ট্র্যাক করুন',
    qtFull: 'পূর্ণ ট্র্যাকার খুলুন',
    boardTitle: 'কুরিয়ার গ্রিড',
    boardReady: 'প্রস্তুত',
    secGrid: 'গ্রিড',
    secPit: 'পিট স্টপ',
    secTele: 'টেলিমেট্রি',
    secSpec: 'বৈশিষ্ট্য',
    secWord: 'সেক্টর',
    secAuto: 'অটো ডিটেকশন',
    secWall: 'পিট ওয়াল',
    secCrew: 'পিট ক্রু',
    secRadio: 'পিট রেডিও',
    statCouriers: 'কুরিয়ার',
    statLangs: 'ভাষা',
    statTeam: 'দলের সদস্য',
    statAds: "বিজ্ঞাপন",
    feat4t: 'অটো ডিটেকশন ২.০',
    feat4d: 'নম্বর, লিংক বা SMS পেস্ট করুন। OneParcel কুরিয়ার চিনে নেয় এবং আপনার নম্বর থেকে শেখে।',
    feat5t: 'স্ক্যান ও বাল্ক',
    feat5d: 'ক্যামেরায় বারকোড স্ক্যান করুন, বা নম্বরের পুরো তালিকা একসাথে ট্র্যাক করুন।',
    feat6t: 'ব্যক্তিগত ও বিজ্ঞাপনমুক্ত',
    feat6d: "সাইন-আপ নেই, বিজ্ঞাপন নেই। OneParcel আপনার ট্র্যাকিং নম্বর আপনার ব্রাউজারে রাখে, কোনো সার্ভারে নয়।",

    tagBegin: 'শুরু করতে একটি কুরিয়ার বেছে নিন',
    subEmpty: 'নিচে আপনার নম্বর পেস্ট করুন, অথবা আপনার কুরিয়ার বেছে নিন।',
    chipNone: 'কোনো কুরিয়ার নির্বাচিত নয়',
    btnNone: 'আগে একটি কুরিয়ার বেছে নিন',
    labelAwb: 'এয়ারওয়ে বিল (AWB) নম্বর', labelTracking: 'ট্র্যাকিং নম্বর', labelShipment: 'শিপমেন্ট নম্বর',
    subAwb: "নিচে আপনার {name} AWB নম্বর দিন এবং আপনার শিপমেন্টের স্ট্যাটাস দেখতে অফিসিয়াল {name} ওয়েবসাইট খুলুন।",
    subTracking: "নিচে আপনার {name} ট্র্যাকিং নম্বর দিন এবং আপনার শিপমেন্টের স্ট্যাটাস দেখতে অফিসিয়াল {name} ওয়েবসাইট খুলুন।",
    subShipment: "নিচে আপনার {name} শিপমেন্ট নম্বর দিন এবং আপনার শিপমেন্টের স্ট্যাটাস দেখতে অফিসিয়াল {name} ওয়েবসাইট খুলুন।",
    btnTrack: '{name} শিপমেন্ট ট্র্যাক করুন', btnTrackName: '{name} ট্র্যাক করুন',
    eg: 'যেমন {x}',
    bulkBtn: 'বাল্ক',
    bulkPlaceholder: 'একাধিক AWB নম্বর পেস্ট করুন, প্রতি লাইনে একটি\nযেমন\n1234567890\n0987654321',
    bulkOpen: 'সবগুলো নতুন ট্যাবে খুলুন',
    scanTitle: 'QR / বারকোড স্ক্যান করুন', pasteTitle: 'ক্লিপবোর্ড থেকে পেস্ট করুন',
    recentLabel: 'সম্প্রতি ট্র্যাক করা', clearAll: 'সব মুছুন',
    pinned: 'পিন করা', pinTip: 'উপরে পিন করুন', unpinTip: 'পিন সরান', renameTip: 'নাম বদলান', removeTip: 'সরান',
    errEmpty: 'এগিয়ে যেতে একটি ট্র্যাকিং নম্বর দিন।',
    errShare: 'আগে একটি ট্র্যাকিং নম্বর দিন।',
    kbdHint: 'ট্র্যাক করতে',
    shareBtn: 'ট্র্যাকিং লিংক শেয়ার করুন', shareCopied: '✓ লিংক কপি হয়েছে!',
    captchaNote: 'Xpressbees তাদের ওয়েবসাইটে ট্র্যাকিং ফলাফল দেখানোর আগে <strong>ক্যাপচা যাচাইকরণ</strong> চায়।',
    bluedartNote: 'সার্ভারের সমস্যার কারণে Blue Dart-এর ওয়েবসাইট মাঝে মাঝে পাওয়া নাও যেতে পারে। না খুললে, তার বদলে DHL-এর ওয়েবসাইটে আপনার AWB ট্র্যাক করে দেখুন।',
    shiprocketNote: 'Shiprocket দিয়ে ট্র্যাক করা বাধ্যতামূলক নয়। আপনি AWB নম্বর কপি করে সরাসরি কুরিয়ারের নিজস্ব ওয়েবসাইটেও ট্র্যাক করতে পারেন। Shiprocket-এর প্রয়োজন নেই।',
    dtdcNote: 'DTDC-র ওয়েবসাইটে শিপমেন্টের স্টেটাস দেখার আগে CAPTCHA দিতে হয়।',
    subRedirectAwb: "{name} অন্য সাইট থেকে নম্বর নেয় না, তাই আপনাকে আপনার AWB নম্বর তাদের ওয়েবসাইটে পেস্ট করতে হবে।",
    subRedirectConsignment: "{name} অন্য সাইট থেকে নম্বর নেয় না, তাই আপনাকে আপনার কনসাইনমেন্ট নম্বর তাদের ওয়েবসাইটে পেস্ট করতে হবে।",
    btnOpen: "{name} ট্র্যাকিং খুলুন",
    redirectNoteAwb: "আপনার পার্সেলের বারকোড স্ক্যান করুন, AWB নম্বর কপি করুন, তারপর {name} খুলে সেখানে পেস্ট করুন।",
    redirectNoteConsignment: "আপনার পার্সেলের বারকোড স্ক্যান করুন, কনসাইনমেন্ট নম্বর কপি করুন, তারপর {name} খুলে সেখানে পেস্ট করুন।",
    labelConsignment: "কনসাইনমেন্ট নম্বর",
    copyNumber: "নম্বর কপি করুন",
    copiedNumber: "কপি হয়েছে",
    errCopyEmpty: "আগে বারকোড স্ক্যান করুন।",
    scanPlaceholder: "স্ক্যান করতে ট্যাপ করুন",
    detBadge: 'অটো ডিটেকশন ২.০',
    detMaybe: 'হতে পারে',
    detNone: 'এই নম্বরটি চেনা যায়নি। নিচ থেকে কুরিয়ার বেছে নিন।',
    detCleaned: 'আপনার টেক্সট থেকে নম্বর বের করা হয়েছে',
    detPlaceholder: 'নম্বর, লিংক বা SMS পেস্ট করুন',
    autoTitle: 'কোন কুরিয়ার, নিশ্চিত নন?',
    autoSub: 'ট্র্যাকিং নম্বর, ট্র্যাকিং লিংক বা পাওয়া SMS পেস্ট করুন। আমরা কুরিয়ার চিনে নেব।',
    autoBtn: 'কুরিয়ার শনাক্ত করুন',
    autoBest: 'সেরা মিল',
    autoLearned: 'আপনার পছন্দ থেকে শেখা',
    autoTrack: 'ট্র্যাক করুন',
    autoUse: 'নিচের ট্র্যাকারে ব্যবহার করুন',
    step1: 'কুরিয়ার বেছে নিন', step2: 'নম্বর দিন', step3: "ট্র্যাকিং পেজ",
    qrTitle: 'AWB বারকোড স্ক্যান করুন',
    qrClose: "বন্ধ করুন",
    qrHint: 'প্যাকেজের AWB বারকোড বা QR কোডের দিকে ক্যামেরা ধরুন',
    qrDenied: 'ক্যামেরার অনুমতি পাওয়া যায়নি। অনুগ্রহ করে ক্যামেরার অনুমতি দিন।',
    labelModalTitle: 'এই শিপমেন্টের নাম দিন', labelPlaceholder: 'যেমন Myntra থেকে জুতো',
    cancel: 'বাতিল', saveLabel: 'নাম সেভ করুন',
  },
};

const LANG_KEY = 'oneparcel_lang';
let currentLang = 'en';
const langListeners = [];

function t(key, vars) {
  let s = (I18N[currentLang] && I18N[currentLang][key]);
  if (s === undefined) s = I18N.en[key];
  if (s === undefined) return key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}

function onLangChange(fn) { langListeners.push(fn); }

// Saved choice first, then the browser's language, otherwise English
function detectLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && I18N[saved]) return saved;
  } catch {}
  const prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
  for (const p of prefs) {
    const base = String(p).toLowerCase().split('-')[0];
    if (I18N[base]) return base;
  }
  return 'en';
}

// Keep every line of the main headline on one line, whatever language or font is in use.
// On the main page the changing courier name is handled separately (landing.js).
function fitHero() {
  const h1 = document.querySelector('.hero h1');
  if (!h1) return;
  const hero = h1.closest('.hero');
  const landing = hero.classList.contains('landing');
  h1.style.fontSize = '';
  const cs = getComputedStyle(hero);
  const avail = hero.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const lines = [...h1.children].filter(el => el.tagName === 'SPAN' && !(landing && el.id === 'heroAccent'));
  const widest = Math.max(0, ...lines.map(l => l.getBoundingClientRect().width));
  if (widest > avail) h1.style.fontSize = (parseFloat(getComputedStyle(h1).fontSize) * avail / widest * 0.97) + 'px';
}

function applyTranslations(silent) {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.title = t(el.dataset.i18nTitle);
    if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.title);
  });
  renderLangMenu();
  fitHero();
  if (!silent) {
    langListeners.forEach(fn => { try { fn(); } catch (e) { console.error(e); } });
    window.dispatchEvent(new Event('resize'));   // lets the header and headings re-fit
    // The Hindi and Bengali fonts may still be downloading: fit again once they arrive
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => window.dispatchEvent(new Event('resize')));
  }
}

function setLang(code) {
  if (!I18N[code] || code === currentLang) { closeLangMenu(); return; }
  currentLang = code;
  try { localStorage.setItem(LANG_KEY, code); } catch {}
  applyTranslations(false);
  closeLangMenu();
}

// ── Language menu (opens from the globe button in the header) ──
let langMenu = null;
let menuScrollY = 0;

function renderLangMenu() {
  if (!langMenu) return;
  langMenu.innerHTML = LANGS.map(l =>
    `<button type="button" class="lang-item${l.code === currentLang ? ' active' : ''}" data-lang="${l.code}" lang="${l.code}">
       <span>${l.label}</span><span class="lang-check">${l.code === currentLang ? '✓' : ''}</span>
     </button>`).join('');
}

function closeLangMenu() {
  if (!langMenu) return;
  langMenu.classList.remove('open');
  const btn = document.getElementById('langBtn');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function initLangMenu() {
  const btn = document.getElementById('langBtn');
  if (!btn) return;
  langMenu = document.createElement('div');
  langMenu.className = 'lang-menu';
  langMenu.setAttribute('role', 'menu');
  document.body.appendChild(langMenu);

  btn.addEventListener('click', e => {
    e.stopPropagation();
    const open = !langMenu.classList.contains('open');
    menuScrollY = window.scrollY;
    langMenu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  langMenu.addEventListener('click', e => {
    const item = e.target.closest('.lang-item');
    if (item) setLang(item.dataset.lang);
  });
  document.addEventListener('click', e => { if (!langMenu.contains(e.target)) closeLangMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLangMenu(); });
  window.addEventListener('scroll', () => {
    if (langMenu.classList.contains('open') && Math.abs(window.scrollY - menuScrollY) > 12) closeLangMenu();
  }, { passive: true });
}

// Scripts sit at the end of the page, so the elements already exist and the
// text can be translated straight away (no flash of English).
currentLang = detectLang();
initLangMenu();
applyTranslations(true);
window.addEventListener('resize', fitHero);

// Show the page once everything is sized: after load, and once the fonts have arrived (or 0.8s at most)
function revealPage() {
  window.dispatchEvent(new Event('resize'));
  requestAnimationFrame(() => document.documentElement.classList.add('ready'));
}
function startReveal() {
  const fonts = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  // the header appears when the page is built; a slow font never holds it back for more than 0.45s
  Promise.race([fonts, new Promise(r => setTimeout(r, Math.max(0, 450 - performance.now())))]).then(revealPage);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startReveal, { once: true });
else startReveal();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHero);
if (document.fonts && document.fonts.addEventListener) {
  document.fonts.addEventListener('loadingdone', () => window.dispatchEvent(new Event('resize')));
}
