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

    liveTag: 'Live shipment tracking',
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
    how3t: 'Open live status',
    how3d: "The courier's own tracking page opens in a new tab with your shipment loaded.",
    whyLabel: 'Why use this',
    featL1: 'Everything you need.', featL2: "Nothing you don't.",
    feat1t: 'Instant redirect',
    feat1d: 'Takes you directly to the official courier tracking page. No middlemen, no delays, no ads.',
    feat2t: 'Official data',
    feat2d: "Pulls tracking information directly from each courier's own system. Always accurate, always up-to-date.",
    feat3t: 'One-click tracking',
    feat3d: "Paste your AWB, hit enter. That's it. Opens in a new tab so you never lose your place.",
    ctaTitle: 'Got a tracking number?',

    pwaTitle: 'Install OneParcel', pwaSub: 'Add to home screen for quick access', pwaInstall: 'Install',
    footCredits: 'Created by <span>Tausique</span> &nbsp;·&nbsp; Powered by <span>CuriosityLabs</span>',
    footDisclaimer: 'This tool redirects to official courier websites. Not affiliated with any courier.',
    tipText: "OneParcel will always be ad-free. If it made your day a little easier, consider supporting the project. Every little bit means a lot.", tipBtn: 'Support',
    supStory: "Hi, I'm Tausique. I built OneParcel to fix the bloated, ad-filled mess of parcel tracking by instantly redirecting you to official courier pages with zero middlemen. I want to keep this tool 100% free and ad-free forever, but I need your help to take the next step. My current goal is to raise enough to buy a custom domain and properly host the site. If OneParcel saved you a few clicks today, consider helping make it official!",
    supPick: "Choose an amount",
    capA: "A small thanks",
    capB: "Keeps it running",
    capC: "Helps with hosting",
    capD: "Big thanks",
    supCustom: "Other amount",
    supChoose: "Choose an amount",
    supPay: "Pay ₹{amt} with UPI",
    supErr: "Please enter a whole amount from ₹1 to ₹1,00,000.",
    supDesktop: "UPI apps open on phones. Scan the QR code with any UPI app to pay ₹{amt}, or copy the UPI ID below.",
    supNoApp: "Nothing opened? Scan the QR code or copy the UPI ID, and pay from any UPI app.",
    supScan: "Or scan with any UPI app",
    supScanAmt: "Scan to pay ₹{amt}",
    supIdLabel: "UPI ID",
    supCopy: "Copy",
    supCopied: "Copied",
    supNote: "Payments go straight to my UPI account. OneParcel doesn't see or store any payment details.",
    supThanks: "Thank you, it means a lot.",
    supBack: "Back to tracking",
    sugTitle: 'Suggestions',
    sugLead: 'Got an idea, a courier we should add, or something that is not working? Tell us. Every message is read.',
    sugType: 'What is it about?',
    sugTypeIdea: 'A feature idea',
    sugTypeCourier: 'Add a courier',
    sugTypeBug: 'Something is not working',
    sugTypeOther: 'Something else',
    sugMsg: 'Your suggestion',
    sugMsgPh: 'Write it here, the more detail the better…',
    sugName: 'Name',
    sugNamePh: 'Optional',
    sugEmail: 'Email',
    sugEmailPh: 'Only if you want a reply',
    sugSend: 'Send suggestion',
    sugSending: 'Sending…',
    sugOk: 'Thank you! Your suggestion has been sent.',
    sugErr: 'Could not send: ',
    sugNet: 'Something went wrong. Please check your connection and try again.',
    sugShort: 'Please write a little more (at least 5 characters).',
    sugBadEmail: 'That email address does not look right.',
    footSuggest: 'Suggestions',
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
    statAds: 'Ads, ever',
    feat4t: 'Auto Detection 2.0',
    feat4d: 'Paste a number, link or SMS. OneParcel finds the courier, and learns the numbers you use.',
    feat5t: 'Scan and bulk',
    feat5d: 'Scan the barcode with your camera, or track a whole list of numbers in one go.',
    feat6t: 'Private and ad-free',
    feat6d: 'No sign-up, no ads. Your tracking numbers stay in your browser.',
    supPickApp: 'Choose your UPI app',
    supPickNote: 'Tap your app to open it with ₹{amt} already filled in.',
    supOtherApp: 'Other UPI app',
    supIosNoApp: "App didn't open? Check it is installed, open this page in Safari (not inside another app), or scan the QR code from another phone.",

    tagBegin: 'Select a courier to begin',
    subEmpty: 'Paste your number below, or pick your courier.',
    chipNone: 'No courier selected',
    btnNone: 'Select a courier first',
    labelAwb: 'Airway Bill (AWB) number', labelTracking: 'Tracking number', labelShipment: 'Shipment number',
    subAwb: 'Enter your {name} AWB number below and get redirected to live shipment status on the official {name} website.',
    subTracking: 'Enter your {name} tracking number below and get redirected to live shipment status on the official {name} website.',
    subShipment: 'Enter your {name} shipment number below and get redirected to live shipment status on the official {name} website.',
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
    step1: 'Select courier', step2: 'Enter number', step3: 'Live status',
    qrTitle: 'Scan AWB barcode',
    qrHint: 'Point your camera at the AWB barcode or QR code on the package',
    qrDenied: 'Camera access denied. Please allow camera permission.',
    labelModalTitle: 'Label this shipment', labelPlaceholder: 'e.g. Shoes from Myntra',
    cancel: 'Cancel', saveLabel: 'Save label',
  },

  hi: {
    navHome: 'होम', navCouriers: 'कूरियर', navHow: 'कैसे चलता है', navTrack: 'ट्रैक करें',
    langTitle: 'भाषा', themeTitle: 'लाइट/डार्क मोड बदलें', homeTip: 'ऊपर जाएँ',

    liveTag: 'लाइव शिपमेंट ट्रैकिंग',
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
    how3t: 'लाइव स्टेटस खोलें',
    how3d: 'कूरियर का अपना ट्रैकिंग पेज नए टैब में आपकी शिपमेंट के साथ खुल जाता है।',
    whyLabel: 'इसे क्यों इस्तेमाल करें',
    featL1: 'वह सब कुछ जो आपको चाहिए।', featL2: 'और कुछ भी फ़ालतू नहीं।',
    feat1t: 'तुरंत रीडायरेक्ट',
    feat1d: 'सीधे आधिकारिक कूरियर ट्रैकिंग पेज पर ले जाता है। कोई बिचौलिया नहीं, कोई देरी नहीं, कोई विज्ञापन नहीं।',
    feat2t: 'आधिकारिक जानकारी',
    feat2d: 'ट्रैकिंग की जानकारी सीधे हर कूरियर के अपने सिस्टम से दिखती है। हमेशा सही, हमेशा अपडेटेड।',
    feat3t: 'एक क्लिक में ट्रैकिंग',
    feat3d: 'अपना AWB पेस्ट करें और एंटर दबाएँ। बस इतना ही। नए टैब में खुलता है, इसलिए आप अपनी जगह नहीं खोते।',
    ctaTitle: 'ट्रैकिंग नंबर है?',

    pwaTitle: 'OneParcel इंस्टॉल करें', pwaSub: 'जल्दी खोलने के लिए होम स्क्रीन पर जोड़ें', pwaInstall: 'इंस्टॉल करें',
    footCredits: '<span>Tausique</span> द्वारा निर्मित &nbsp;·&nbsp; <span>CuriosityLabs</span> द्वारा संचालित',
    footDisclaimer: 'यह टूल आधिकारिक कूरियर वेबसाइटों पर भेजता है। किसी भी कूरियर कंपनी से जुड़ा नहीं है।',
    tipText: "OneParcel हमेशा विज्ञापन-मुक्त रहेगा। अगर इसने आपका दिन थोड़ा आसान बनाया, तो प्रोजेक्ट को सहयोग देने के बारे में सोचिए। हर छोटी मदद बहुत मायने रखती है।", tipBtn: 'सहयोग करें',
    supStory: "नमस्ते, मैं Tausique हूँ। पार्सल ट्रैकिंग की भारी-भरकम, विज्ञापनों से भरी परेशानी दूर करने के लिए मैंने OneParcel बनाया, जो बिना किसी बिचौलिए के आपको सीधे कूरियर के आधिकारिक पेज पर भेज देता है। मैं इस टूल को हमेशा 100% मुफ़्त और विज्ञापन-मुक्त रखना चाहता हूँ, लेकिन अगला कदम उठाने के लिए मुझे आपकी मदद चाहिए। मेरा मौजूदा लक्ष्य इतनी रकम जुटाना है कि मैं अपना डोमेन ख़रीद सकूँ और साइट को ठीक से होस्ट कर सकूँ। अगर OneParcel ने आज आपके कुछ क्लिक बचाए हों, तो इसे आधिकारिक रूप देने में मदद करने के बारे में सोचिए!",
    supPick: "राशि चुनिए",
    capA: "छोटा-सा शुक्रिया",
    capB: "इसे चालू रखता है",
    capC: "होस्टिंग में मदद",
    capD: "बड़ा शुक्रिया",
    supCustom: "दूसरी राशि",
    supChoose: "राशि चुनिए",
    supPay: "UPI से ₹{amt} भेजें",
    supErr: "₹1 से ₹1,00,000 के बीच पूरी राशि डालें।",
    supDesktop: "UPI ऐप फ़ोन पर खुलते हैं। ₹{amt} भेजने के लिए किसी भी UPI ऐप से QR कोड स्कैन करें, या नीचे दिया UPI ID कॉपी करें।",
    supNoApp: "कुछ नहीं खुला? QR कोड स्कैन करें या UPI ID कॉपी करके किसी भी UPI ऐप से भेजें।",
    supScan: "या किसी भी UPI ऐप से स्कैन करें",
    supScanAmt: "₹{amt} भेजने के लिए स्कैन करें",
    supIdLabel: "UPI ID",
    supCopy: "कॉपी करें",
    supCopied: "कॉपी हो गया",
    supNote: "भुगतान सीधे मेरे UPI खाते में जाता है। OneParcel आपके भुगतान की कोई जानकारी न देखता है, न सहेजता है।",
    supThanks: "धन्यवाद, इसका बहुत मतलब है।",
    supBack: "ट्रैकिंग पर वापस जाएँ",
    sugTitle: 'सुझाव',
    sugLead: 'कोई आइडिया है, कोई कूरियर जोड़ना है, या कुछ काम नहीं कर रहा? हमें बताइए। हर संदेश पढ़ा जाता है।',
    sugType: 'यह किस बारे में है?',
    sugTypeIdea: 'नई सुविधा का आइडिया',
    sugTypeCourier: 'कूरियर जोड़ें',
    sugTypeBug: 'कुछ काम नहीं कर रहा',
    sugTypeOther: 'कुछ और',
    sugMsg: 'आपका सुझाव',
    sugMsgPh: 'यहाँ लिखें, जितनी ज़्यादा जानकारी उतना अच्छा…',
    sugName: 'नाम',
    sugNamePh: 'वैकल्पिक',
    sugEmail: 'ईमेल',
    sugEmailPh: 'केवल जवाब चाहिए तो',
    sugSend: 'सुझाव भेजें',
    sugSending: 'भेज रहे हैं…',
    sugOk: 'धन्यवाद! आपका सुझाव भेज दिया गया है।',
    sugErr: 'भेजा नहीं जा सका: ',
    sugNet: 'कुछ गड़बड़ हो गई। कृपया कनेक्शन जाँचकर दोबारा कोशिश करें।',
    sugShort: 'कृपया थोड़ा और लिखें (कम से कम 5 अक्षर)।',
    sugBadEmail: 'यह ईमेल पता सही नहीं लग रहा।',
    footSuggest: 'सुझाव',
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
    statAds: 'विज्ञापन, कभी नहीं',
    feat4t: 'ऑटो डिटेक्शन 2.0',
    feat4d: 'नंबर, लिंक या SMS पेस्ट करें। OneParcel कूरियर पहचानता है और आपके नंबरों से सीखता है।',
    feat5t: 'स्कैन और बल्क',
    feat5d: 'कैमरे से बारकोड स्कैन करें, या नंबरों की पूरी सूची एक साथ ट्रैक करें।',
    feat6t: 'निजी और विज्ञापन-मुक्त',
    feat6d: 'न साइन-अप, न विज्ञापन। आपके ट्रैकिंग नंबर आपके ब्राउज़र में ही रहते हैं।',
    supPickApp: 'अपना UPI ऐप चुनें',
    supPickNote: '₹{amt} पहले से भरे हुए अपने ऐप को खोलने के लिए उस पर टैप करें।',
    supOtherApp: 'दूसरा UPI ऐप',
    supIosNoApp: 'ऐप नहीं खुला? देखें कि वह इंस्टॉल है, इस पेज को Safari में खोलें (किसी दूसरे ऐप के अंदर नहीं), या दूसरे फ़ोन से QR कोड स्कैन करें।',

    tagBegin: 'शुरू करने के लिए कूरियर चुनें',
    subEmpty: 'नीचे अपना नंबर पेस्ट करें, या अपना कूरियर चुनें।',
    chipNone: 'कोई कूरियर नहीं चुना',
    btnNone: 'पहले कूरियर चुनें',
    labelAwb: 'एयरवे बिल (AWB) नंबर', labelTracking: 'ट्रैकिंग नंबर', labelShipment: 'शिपमेंट नंबर',
    subAwb: 'नीचे अपना {name} AWB नंबर डालें और आधिकारिक {name} वेबसाइट पर लाइव शिपमेंट स्टेटस देखें।',
    subTracking: 'नीचे अपना {name} ट्रैकिंग नंबर डालें और आधिकारिक {name} वेबसाइट पर लाइव शिपमेंट स्टेटस देखें।',
    subShipment: 'नीचे अपना {name} शिपमेंट नंबर डालें और आधिकारिक {name} वेबसाइट पर लाइव शिपमेंट स्टेटस देखें।',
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
    step1: 'कूरियर चुनें', step2: 'नंबर डालें', step3: 'लाइव स्टेटस',
    qrTitle: 'AWB बारकोड स्कैन करें',
    qrHint: 'अपना कैमरा पैकेज पर लगे AWB बारकोड या QR कोड की ओर करें',
    qrDenied: 'कैमरा की अनुमति नहीं मिली। कृपया कैमरा की अनुमति दें।',
    labelModalTitle: 'इस शिपमेंट को नाम दें', labelPlaceholder: 'जैसे Myntra से जूते',
    cancel: 'रद्द करें', saveLabel: 'नाम सेव करें',
  },

  bn: {
    navHome: 'হোম', navCouriers: 'কুরিয়ার', navHow: 'কীভাবে কাজ করে', navTrack: 'ট্র্যাক করুন',
    langTitle: 'ভাষা', themeTitle: 'লাইট/ডার্ক মোড পরিবর্তন করুন', homeTip: 'উপরে যান',

    liveTag: 'লাইভ শিপমেন্ট ট্র্যাকিং',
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
    how3t: 'লাইভ স্ট্যাটাস খুলুন',
    how3d: 'কুরিয়ারের নিজস্ব ট্র্যাকিং পেজ নতুন ট্যাবে আপনার শিপমেন্টসহ খুলে যায়।',
    whyLabel: 'কেন ব্যবহার করবেন',
    featL1: 'আপনার যা দরকার, সবই।', featL2: 'অপ্রয়োজনীয় কিছুই নয়।',
    feat1t: 'তাৎক্ষণিক রিডাইরেক্ট',
    feat1d: 'সরাসরি অফিসিয়াল কুরিয়ার ট্র্যাকিং পেজে নিয়ে যায়। কোনো মধ্যস্থতাকারী নেই, দেরি নেই, বিজ্ঞাপন নেই।',
    feat2t: 'অফিসিয়াল তথ্য',
    feat2d: 'ট্র্যাকিংয়ের তথ্য সরাসরি প্রতিটি কুরিয়ারের নিজস্ব সিস্টেম থেকে দেখা যায়। সবসময় সঠিক, সবসময় আপ-টু-ডেট।',
    feat3t: 'এক ক্লিকে ট্র্যাকিং',
    feat3d: 'আপনার AWB পেস্ট করুন, এন্টার চাপুন। ব্যস, এটুকুই। নতুন ট্যাবে খোলে, তাই আপনি আপনার জায়গা হারান না।',
    ctaTitle: 'ট্র্যাকিং নম্বর আছে?',

    pwaTitle: 'OneParcel ইনস্টল করুন', pwaSub: 'দ্রুত খুলতে হোম স্ক্রিনে যোগ করুন', pwaInstall: 'ইনস্টল করুন',
    footCredits: '<span>Tausique</span> এর তৈরি &nbsp;·&nbsp; <span>CuriosityLabs</span> দ্বারা চালিত',
    footDisclaimer: 'এই টুল অফিসিয়াল কুরিয়ার ওয়েবসাইটে নিয়ে যায়। কোনো কুরিয়ার কোম্পানির সঙ্গে যুক্ত নয়।',
    tipText: "OneParcel সবসময় বিজ্ঞাপনমুক্ত থাকবে। এটি যদি আপনার দিনটা একটু সহজ করে থাকে, তবে প্রজেক্টটিকে সহায়তা করার কথা ভাবুন। প্রতিটি ছোট সহায়তাই অনেক মূল্যবান।", tipBtn: 'সহায়তা করুন',
    supStory: "হ্যালো, আমি Tausique। পার্সেল ট্র্যাকিংয়ের ভারী, বিজ্ঞাপনে ভরা ঝামেলা দূর করতে আমি OneParcel বানিয়েছি, যা কোনো মধ্যস্থতাকারী ছাড়াই আপনাকে সরাসরি কুরিয়ারের অফিসিয়াল পেজে নিয়ে যায়। আমি এই টুলকে সবসময় ১০০% বিনামূল্যে ও বিজ্ঞাপনমুক্ত রাখতে চাই, কিন্তু পরের ধাপে এগোতে আমার আপনার সাহায্য দরকার। আমার বর্তমান লক্ষ্য একটি নিজস্ব ডোমেইন কেনা এবং সাইটটি ঠিকভাবে হোস্ট করার মতো টাকা জোগাড় করা। আজ OneParcel যদি আপনার কয়েকটি ক্লিক বাঁচিয়ে থাকে, তবে এটিকে অফিসিয়াল রূপ দিতে সাহায্য করার কথা ভাবুন!",
    supPick: "একটি পরিমাণ বেছে নিন",
    capA: "ছোট্ট ধন্যবাদ",
    capB: "এটি চালু রাখে",
    capC: "হোস্টিংয়ে সাহায্য",
    capD: "বড় ধন্যবাদ",
    supCustom: "অন্য পরিমাণ",
    supChoose: "একটি পরিমাণ বেছে নিন",
    supPay: "UPI-তে ₹{amt} পাঠান",
    supErr: "₹১ থেকে ₹১,০০,০০০ এর মধ্যে একটি পূর্ণসংখ্যার পরিমাণ দিন।",
    supDesktop: "UPI অ্যাপ ফোনে খোলে। ₹{amt} পাঠাতে যেকোনো UPI অ্যাপ দিয়ে QR কোড স্ক্যান করুন, অথবা নিচের UPI ID কপি করুন।",
    supNoApp: "কিছু খোলেনি? QR কোড স্ক্যান করুন বা UPI ID কপি করে যেকোনো UPI অ্যাপ থেকে পাঠান।",
    supScan: "অথবা যেকোনো UPI অ্যাপ দিয়ে স্ক্যান করুন",
    supScanAmt: "₹{amt} পাঠাতে স্ক্যান করুন",
    supIdLabel: "UPI ID",
    supCopy: "কপি",
    supCopied: "কপি হয়েছে",
    supNote: "টাকা সরাসরি আমার UPI অ্যাকাউন্টে যায়। OneParcel আপনার পেমেন্টের কোনো তথ্য দেখে না, সংরক্ষণও করে না।",
    supThanks: "ধন্যবাদ, এটা আমার কাছে অনেক মূল্যবান।",
    supBack: "ট্র্যাকিংয়ে ফিরে যান",
    sugTitle: 'পরামর্শ',
    sugLead: 'কোনো আইডিয়া আছে, কোনো কুরিয়ার যোগ করতে চান, বা কিছু কাজ করছে না? আমাদের জানান। প্রতিটি বার্তা পড়া হয়।',
    sugType: 'এটি কী নিয়ে?',
    sugTypeIdea: 'নতুন ফিচারের আইডিয়া',
    sugTypeCourier: 'কুরিয়ার যোগ করুন',
    sugTypeBug: 'কিছু কাজ করছে না',
    sugTypeOther: 'অন্য কিছু',
    sugMsg: 'আপনার পরামর্শ',
    sugMsgPh: 'এখানে লিখুন, যত বিস্তারিত তত ভালো…',
    sugName: 'নাম',
    sugNamePh: 'ঐচ্ছিক',
    sugEmail: 'ইমেল',
    sugEmailPh: 'উত্তর চাইলে তবেই',
    sugSend: 'পরামর্শ পাঠান',
    sugSending: 'পাঠানো হচ্ছে…',
    sugOk: 'ধন্যবাদ! আপনার পরামর্শ পাঠানো হয়েছে।',
    sugErr: 'পাঠানো যায়নি: ',
    sugNet: 'কিছু একটা গোলমাল হয়েছে। সংযোগ দেখে আবার চেষ্টা করুন।',
    sugShort: 'আরেকটু লিখুন (কমপক্ষে ৫টি অক্ষর)।',
    sugBadEmail: 'এই ইমেল ঠিকানাটি ঠিক মনে হচ্ছে না।',
    footSuggest: 'পরামর্শ',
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
    statAds: 'বিজ্ঞাপন, কখনও না',
    feat4t: 'অটো ডিটেকশন ২.০',
    feat4d: 'নম্বর, লিংক বা SMS পেস্ট করুন। OneParcel কুরিয়ার চিনে নেয় এবং আপনার নম্বর থেকে শেখে।',
    feat5t: 'স্ক্যান ও বাল্ক',
    feat5d: 'ক্যামেরায় বারকোড স্ক্যান করুন, বা নম্বরের পুরো তালিকা একসাথে ট্র্যাক করুন।',
    feat6t: 'ব্যক্তিগত ও বিজ্ঞাপনমুক্ত',
    feat6d: 'সাইন-আপ নেই, বিজ্ঞাপন নেই। আপনার ট্র্যাকিং নম্বর আপনার ব্রাউজারেই থাকে।',
    supPickApp: 'আপনার UPI অ্যাপ বেছে নিন',
    supPickNote: '₹{amt} আগে থেকে বসানো অবস্থায় অ্যাপ খুলতে সেটিতে ট্যাপ করুন।',
    supOtherApp: 'অন্য UPI অ্যাপ',
    supIosNoApp: 'অ্যাপ খোলেনি? অ্যাপটি ইনস্টল আছে কিনা দেখুন, এই পেজ Safari-তে খুলুন (অন্য অ্যাপের ভেতরে নয়), অথবা অন্য ফোন থেকে QR কোড স্ক্যান করুন।',

    tagBegin: 'শুরু করতে একটি কুরিয়ার বেছে নিন',
    subEmpty: 'নিচে আপনার নম্বর পেস্ট করুন, অথবা আপনার কুরিয়ার বেছে নিন।',
    chipNone: 'কোনো কুরিয়ার নির্বাচিত নয়',
    btnNone: 'আগে একটি কুরিয়ার বেছে নিন',
    labelAwb: 'এয়ারওয়ে বিল (AWB) নম্বর', labelTracking: 'ট্র্যাকিং নম্বর', labelShipment: 'শিপমেন্ট নম্বর',
    subAwb: 'নিচে আপনার {name} AWB নম্বর দিন এবং অফিসিয়াল {name} ওয়েবসাইটে লাইভ শিপমেন্ট স্ট্যাটাস দেখুন।',
    subTracking: 'নিচে আপনার {name} ট্র্যাকিং নম্বর দিন এবং অফিসিয়াল {name} ওয়েবসাইটে লাইভ শিপমেন্ট স্ট্যাটাস দেখুন।',
    subShipment: 'নিচে আপনার {name} শিপমেন্ট নম্বর দিন এবং অফিসিয়াল {name} ওয়েবসাইটে লাইভ শিপমেন্ট স্ট্যাটাস দেখুন।',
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
    step1: 'কুরিয়ার বেছে নিন', step2: 'নম্বর দিন', step3: 'লাইভ স্ট্যাটাস',
    qrTitle: 'AWB বারকোড স্ক্যান করুন',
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
