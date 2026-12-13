"""Builds privacy.html, terms.html and cookies.html.

The pages reuse the header, footer and scripts of tools/legal-skeleton.html (a copy of the site shell). When the header or footer of index.html changes, copy the change there too.
All wording lives in this file. When something changes (a new tool, a new data field, a new contact method),
edit the text here, bump UPDATED, and run:  python3 tools/make-legal.py

IMPORTANT: these pages describe what the site does TODAY. Keep them true: if the site starts collecting
something new, change the text first. See LEGAL-NOTES.md for the open points a lawyer should review.
"""
import os
import re

E = 'utf8'
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.chdir(ROOT)

UPDATED = '4 December 2026'
LABS = '<a href="https://joincuriositylabs.vercel.app" target="_blank" rel="noopener noreferrer">CuriosityLabs</a>'
FORM = '<a href="https://feedbackcuriositylabs.vercel.app/?tool=oneparcel" target="_blank" rel="noopener noreferrer">CuriosityLabs feedback site</a>'

BIZ = f'''<dl class="biz">
  <dt>Service</dt><dd>OneParcel, a free tool that opens the official tracking pages of couriers</dd>
  <dt>Operator</dt><dd>{LABS}</dd>
  <dt>Contact</dt><dd>Through the {FORM} (opens in a new tab). Start your message with the word &ldquo;Privacy&rdquo;, &ldquo;Legal&rdquo; or &ldquo;Grievance&rdquo; so it is sorted correctly.</dd>
  <dt>Grievance contact</dt><dd>The CuriosityLabs team, through the same site. We aim to acknowledge within 3 working days and to resolve within 30 days, and always within 90 days.</dd>
  <dt>Data Fiduciary (DPDP Act)</dt><dd>CuriosityLabs, as operator of OneParcel. We have not been designated a Significant Data Fiduciary.</dd>
</dl>'''


def table(head, rows, label='Table'):
    th = ''.join(f'<th scope="col">{h}</th>' for h in head)
    body = ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows)
    return f'<div class="table-wrap" tabindex="0" role="region" aria-label="{label} (scrolls sideways on small screens)"><table><thead><tr>{th}</tr></thead><tbody>{body}</tbody></table></div>'


# ════════════════════════════════════════════ PRIVACY ════════════════════════════════════════════
STORAGE_ROWS = [
    ('<code>oneparcel_lang</code>', 'Your chosen language', 'Until you clear your browser data'),
    ('<code>oneparcel_theme</code>', 'Dark or light theme', 'Until you clear your browser data'),
    ('<code>op_motion</code>', 'Whether you paused animations', 'Until you clear your browser data'),
    ('<code>op_consent</code>', 'Your answer about visit statistics (yes or no) and the time you gave it', 'Until you clear your browser data or change your answer'),
    ('<code>courier_tracker_recent</code>', 'Your last five tracking numbers with the courier and the time (the &ldquo;recent shipments&rdquo; list)', 'Until you remove them or clear your browser data'),
    ('<code>courier_tracker_pinned</code>', 'Numbers you pinned (up to five)', 'Until you unpin them or clear your browser data'),
    ('<code>courier_tracker_labels</code>', 'Names you gave to numbers', 'Until you remove them or clear your browser data'),
    ('<code>op_learn</code>', 'Number &ldquo;shapes&rdquo; (length and first two digits, never the whole number) with the courier you chose, so Auto Detection ranks the likely courier first', 'Until you clear your browser data'),
    ('<code>sw.js</code> (service worker)', 'A small helper file your browser keeps only if you install OneParcel as an app, so that text you share to the app reaches the page. It stores no data and no tracking numbers.', 'Until you uninstall the app or clear your browser data'),
    ('<code>op_ask</code>', 'The date after which the feedback and share prompt may appear again (no tracking numbers)', 'Until you clear your browser data'),
    ('<code>pwa_dismissed</code>', 'That you closed an install prompt', 'Until you clear your browser data'),
]

PRIVACY = dict(
    title='Privacy Policy',
    desc='How OneParcel handles your data under India\'s DPDP Act, 2023: what it collects, why, who it is shared with, how long it is kept, and your rights.',
    sector=('01', 'Privacy'),
    lead='OneParcel is built to know as little about you as possible. This page explains exactly what happens to your data, in plain language.',
    sections=[
        ('summary', 'The short version', f'''
<ul>
  <li><strong>No accounts, no ads, no cookies.</strong> You never have to give us your name or email to use OneParcel.</li>
  <li><strong>Your tracking numbers stay on your device.</strong> OneParcel works out the courier in your browser. We do not receive, see or store your tracking numbers.</li>
  <li><strong>When you press Track, you leave OneParcel.</strong> The courier&rsquo;s own website opens and receives the number. Its privacy policy applies there.</li>
  <li><strong>Visit statistics are off unless you allow them.</strong> You are asked once and can change your mind at any time with &ldquo;Privacy settings&rdquo; in the footer.</li>
  <li><strong>If you write to us,</strong> you do it on the CuriosityLabs feedback site, a separate site. OneParcel itself has no form and receives no messages.</li>
</ul>'''),
        ('dpdp', 'Notice under India&rsquo;s DPDP Act', f'''
<p>This is the notice required by the <strong>Digital Personal Data Protection Act, 2023</strong> and the DPDP Rules, 2025. It stands on its own and uses plain language. You can read it in English, <a href="#dpdp-hi">हिन्दी</a> or <a href="#dpdp-bn">বাংলা</a>.</p>
{table(['Personal data', 'Specific purpose', 'Your consent', 'Withdraw or use your rights'], label='DPDP notice', rows=[
    ('<strong>None</strong> for tracking. Tracking numbers, links, SMS text and scanned codes stay in your browser', 'Working out the courier and opening its official page', 'Not needed: we do not receive this data', 'Clear your browser data, or use the &ldquo;Recent&rdquo; list controls'),
    ('Visit statistics: page opened, page you came from, approximate country, device, browser and operating system', 'Seeing which pages are used so the site can improve', 'Only if you press &ldquo;Allow analytics&rdquo;. Off by default', 'Footer &rarr; &ldquo;Privacy settings&rdquo; &rarr; &ldquo;No thanks&rdquo;. Takes one click'),
])}
<p><strong>How to use your rights or complain.</strong> Use the {FORM} and start your message with &ldquo;Privacy&rdquo; or &ldquo;Grievance&rdquo;. If we cannot settle it, you may complain to the <strong>Data Protection Board of India</strong>. Details are in &ldquo;Your rights&rdquo; and &ldquo;Complaints&rdquo; below.</p>
<p>The DPDP Rules were notified in November 2025 and their main duties for data fiduciaries start on 13 May 2027. OneParcel already follows them.</p>
<div lang="hi" id="dpdp-hi">
<h3>डेटा संरक्षण सूचना (DPDP अधिनियम, 2023)</h3>
<p>OneParcel (CuriosityLabs द्वारा संचालित) आपसे कोई व्यक्तिगत डेटा लिए बिना काम करता है। आपके ट्रैकिंग नंबर आपके ब्राउज़र में ही रहते हैं।</p>
<p>आपकी सहमति से ही हम केवल एक काम करते हैं: <strong>विज़िट के आँकड़े</strong>: कितने पेज खुले, यह गिनना, केवल तब जब आप &ldquo;Allow analytics&rdquo; दबाएँ।</p>
<p><strong>सहमति वापस लेना:</strong> पेज के नीचे &ldquo;Privacy settings&rdquo; से कभी भी, उतनी ही आसानी से जितनी आसानी से दी थी।</p>
<p><strong>आपके अधिकार:</strong> अपने डेटा की जानकारी का सार पाना, सुधार, मिटवाना, शिकायत निवारण, और अपने अधिकार इस्तेमाल करने के लिए किसी को नामित करना। संपर्क के लिए CuriosityLabs फ़ीडबैक साइट पर संदेश की शुरुआत &ldquo;Privacy&rdquo; या &ldquo;Grievance&rdquo; से करें। शिकायत का उत्तर अधिकतम 90 दिनों में दिया जाएगा।</p>
<p>यदि समाधान न हो, तो आप <strong>भारतीय डेटा संरक्षण बोर्ड</strong> (Data Protection Board of India) में शिकायत कर सकते हैं। 18 वर्ष से कम आयु के लिए माता-पिता या अभिभावक की सहमति ज़रूरी है।</p>
</div>
<div lang="bn" id="dpdp-bn">
<h3>ডেটা সুরক্ষা বিজ্ঞপ্তি (DPDP আইন, ২০২৩)</h3>
<p>OneParcel (CuriosityLabs দ্বারা পরিচালিত) আপনার কাছ থেকে ব্যক্তিগত তথ্য না নিয়েই কাজ করে। আপনার ট্র্যাকিং নম্বর আপনার ব্রাউজারেই থাকে।</p>
<p>আপনার সম্মতি পেলেই আমরা শুধু একটি কাজ করি: <strong>ভিজিটের পরিসংখ্যান</strong>: কতগুলো পেজ খোলা হয়েছে তা গোনা, শুধু আপনি &ldquo;Allow analytics&rdquo; চাপলে।</p>
<p><strong>সম্মতি প্রত্যাহার:</strong> পাতার নিচের &ldquo;Privacy settings&rdquo; থেকে যেকোনো সময়, দেওয়ার মতোই সহজে।</p>
<p><strong>আপনার অধিকার:</strong> আপনার তথ্যের সারাংশ জানা, সংশোধন, মুছে ফেলা, অভিযোগ নিষ্পত্তি, এবং আপনার অধিকার প্রয়োগের জন্য কাউকে মনোনীত করা। যোগাযোগের জন্য CuriosityLabs ফিডব্যাক সাইটে বার্তার শুরুতে &ldquo;Privacy&rdquo; বা &ldquo;Grievance&rdquo; লিখুন। অভিযোগের উত্তর সর্বোচ্চ ৯০ দিনের মধ্যে দেওয়া হবে।</p>
<p>সমাধান না হলে আপনি <strong>ভারতের ডেটা প্রোটেকশন বোর্ডে</strong> (Data Protection Board of India) অভিযোগ করতে পারেন। ১৮ বছরের কম বয়সীদের জন্য বাবা-মা বা অভিভাবকের সম্মতি প্রয়োজন।</p>
</div>'''),
        ('who', 'Who we are', f'''
<p>OneParcel is operated by {LABS}. In this policy &ldquo;we&rdquo;, &ldquo;us&rdquo; and &ldquo;OneParcel&rdquo; mean the operator of this website. We decide why and how the personal data described below is used (in data-protection terms, we are the &ldquo;Data Fiduciary&rdquo; under India&rsquo;s DPDP Act and the &ldquo;data controller&rdquo; under the GDPR).</p>
{BIZ}'''),
        ('data', 'What data is involved', f'''
<h3 id="tracking">Tracking numbers, links and SMS text you type, paste or scan</h3>
<p>When you type, paste or scan a tracking number, a tracking link or the text of an SMS, code running in <em>your browser</em> reads it to work out which courier it belongs to. This text is not sent to OneParcel or to any server of ours. When you press a Track button, your browser opens the courier&rsquo;s own website and puts the number into that website&rsquo;s address. From then on the courier&rsquo;s website, not OneParcel, receives the number, your IP address and other technical data. Courier websites are run by other companies and have their own privacy policies and cookies.</p>
<p><strong>Share tracking link.</strong> This button puts the courier and the tracking number into a OneParcel link, after a <code>#</code> sign. Browsers do not send the part after <code>#</code> to any server, so we still do not receive the number when the link is opened. On a phone the link goes to the app you choose; on a computer it is copied to your clipboard. Anyone who gets the link can see the number, so share it only with people you trust. The courier&rsquo;s address also carries a label (<code>utm_source=oneparcel.vercel.app</code>) so the courier can see that the visit came from OneParcel.</p>
<p><strong>Sharing a message to the OneParcel app.</strong> If you install OneParcel as an app on Android, you can share a courier message to it. A small helper file in your browser (a service worker) receives the text on your device and passes it to the page after a <code>#</code> sign, so it is not sent to our servers. The helper stores nothing and is only used once the app is installed.</p>
<h3 id="device">Information saved on your device</h3>
<p>To remember your choices, OneParcel saves small items in your browser&rsquo;s local storage. They stay on your device and are not sent to us. They are listed in full, with their purpose, in our <a href="cookies">Cookie policy</a>.</p>
<h3 id="camera">Camera (barcode scanner)</h3>
<p>If you tap the scan button, your browser asks for permission to use your camera. The camera picture is analysed on your device to find a barcode or QR code. It is not recorded, saved or uploaded. If your browser has no built-in barcode reader, the page loads a small QR-reading script that is hosted on this website (jsQR). You can refuse the permission and type the number instead.</p>
<h3 id="form">Feedback and contact</h3>
<p>OneParcel has no form of its own. The &ldquo;Suggestions&rdquo; link in the footer and the contact routes on these pages open the <a href="https://feedbackcuriositylabs.vercel.app/?tool=oneparcel" target="_blank" rel="noopener noreferrer">CuriosityLabs feedback site</a>, a separate site run by the same operator. Whatever you write there is handled under that site&rsquo;s own notice, not through OneParcel, and OneParcel does not receive it.</p>
<h3 id="analytics">Visit statistics (only if you allow them)</h3>
<p>If you press &ldquo;Allow analytics&rdquo;, the site loads <strong>Vercel Web Analytics</strong>, which counts visits. It records things like the page that was opened, the page you came from, your approximate country, and your device type, browser and operating system. Vercel describes this analytics as cookie-free and not tracking you across other websites. Tracking numbers are never part of it, because no page address on OneParcel ever contains one. The question appears by itself on your first visit. If you press &ldquo;No thanks&rdquo;, analytics is never loaded. A &ldquo;Do Not Track&rdquo; or &ldquo;Global Privacy Control&rdquo; signal from your browser never switches it on.</p>
<h3 id="hosting">Hosting</h3>
<p>OneParcel is hosted by <strong>Vercel Inc.</strong> Like any web host, Vercel&rsquo;s servers receive your IP address and the details of your request when your browser loads a page, and keep standard server logs for security and to keep the site running. See the <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel privacy policy</a>.</p>
<h3 id="fonts">Fonts and scripts</h3>
<p>The fonts and scripts used by the site are hosted on the OneParcel website itself. Your browser does not contact Google or any other font or script provider to show the pages.</p>'''),
        ('basis', 'Why we use data, and our legal basis', table(
            ['What', 'Why', 'Legal basis'], label='Legal bases', rows=
            [
                ('Server logs at our host (IP address, request details)', 'To deliver the pages, keep the site secure and fix faults', 'Legitimate interests (UK and EU GDPR, Article 6(1)(f))'),
                ('Items saved on your device (language, theme, recent numbers and so on)', 'To provide features you ask for and remember your choices', 'Needed to provide the feature you asked for; stays on your device'),
                ('Visit statistics', 'To see which pages are used and improve the site', 'Your consent (Article 6(1)(a)). You can say no and withdraw at any time'),
            ]) + '''
<p><strong>India (DPDP Act, 2023).</strong> We process personal data only (a) with your consent, which must be free, specific, informed, unconditional and unambiguous, and given by a clear action (pressing &ldquo;Allow analytics&rdquo;), or (b) where you voluntarily give us data for a stated purpose and have not said you object. We ask only for what that purpose needs. You can withdraw consent at any time and it is as easy to withdraw as to give; withdrawing does not undo what was done before. Saying no never stops you using OneParcel.</p>'''),
        ('sharing', 'Who we share data with', f'''
<p>We do <strong>not</strong> sell personal data, do not use it for advertising, and do not build profiles of visitors. Data reaches only these parties, and only for the reasons above:</p>
<ul>
  <li><strong>Vercel Inc.</strong>: hosting, and visit statistics if you allow them.</li>
  <li><strong>The CuriosityLabs feedback site</strong>: only if you choose to open it and write there. It is a separate site with its own notice.</li>
  <li><strong>The courier</strong> whose website you choose to open: it receives the tracking number once you press Track.</li>
  <li><strong>Authorities</strong>, if the law requires us to share data.</li>
</ul>'''),
        ('transfers', 'Transfers to other countries', '''
<p>Vercel may process data in countries other than your own, including the United States and India. Where the law requires it, this provider relies on recognised safeguards such as standard contractual clauses or equivalent mechanisms. Under section 16 of the DPDP Act, personal data may be processed outside India except in countries the Indian Government restricts by notification; we will stop using a provider in any such country. Because OneParcel does not receive your tracking numbers, the data that can travel is limited to what is described above.</p>'''),
        ('retention', 'How long we keep data', table(
            ['Data', 'How long'], label='Retention periods', rows=
            [
                ('Items on your device', 'Until you clear them or clear your browser data'),
                ('Visit statistics', 'Held by Vercel under its own retention settings; we use the totals only'),
                ('Server logs', 'Held by Vercel under its own retention settings'),
            ]) + '''
<p>We erase personal data once you withdraw your consent or the purpose it was given for has been served, unless a law requires us to keep it.</p>'''),
        ('rights', 'Your rights', '''
<p><strong>Under India&rsquo;s DPDP Act, 2023</strong> you have the right to:</p>
<ul>
  <li><strong>Information</strong> (section 11): a summary of the personal data we process about you, what we do with it, and who we share it with.</li>
  <li><strong>Correction, completion, updating and erasure</strong> (section 12).</li>
  <li><strong>Withdraw consent</strong> at any time, as easily as you gave it (section 6).</li>
  <li><strong>Grievance redressal</strong> (section 13): we will answer within the time stated below. You must use this route before going to the Data Protection Board.</li>
  <li><strong>Nominate</strong> another person to use your rights if you die or cannot act (section 14).</li>
</ul>
<p>In return, the Act asks you (section 15) not to pretend to be someone else, not to hide facts when giving information, not to file false or frivolous complaints, and to give only correct information when you ask for a correction or erasure.</p>
<p>If you are in the EU or UK you can also ask us to restrict or stop our use of your data, give you a copy in a usable format, and object to processing based on legitimate interests. <strong>California and other US states:</strong> we do not sell or share personal information for advertising.</p>
<p>Because we hold very little, your data lives mainly in your own browser (you can clear it) and, for visit statistics, with Vercel. To use a right, contact us as described in &ldquo;Contact and grievances&rdquo; below. We may need to confirm it is really you, for example by replying to the address you used. We charge no fee for a reasonable request. We aim to reply within 30 days and will never take longer than <strong>90 days</strong> to answer a grievance.</p>'''),
        ('children', 'Children', '''
<p>OneParcel is not directed at children. Under the DPDP Act a &ldquo;child&rdquo; is anyone under 18, and a parent or guardian&rsquo;s verifiable consent is needed to process a child&rsquo;s personal data. We never track children, monitor their behaviour or show them targeted advertising (we show no advertising at all). The feedback site is separate and has its own rules for children. If you think a child has sent us personal data without that consent, contact us and we will delete it.</p>'''),
        ('security', 'Security', '''
<p>The site is served over HTTPS. We reduce risk mainly by collecting almost nothing. No system is perfectly secure, so please do not send us sensitive information. We keep reasonable security safeguards in place. If a personal data breach ever affects you, we will tell you and the Data Protection Board of India as the law requires, describing what happened and what you can do.</p>'''),
        ('changes', 'Changes to this policy', f'''
<p>If our practices change we will update this page and the date at the top (currently {UPDATED}). If a change affects how we use your data in a significant way, we will also show a notice on the site.</p>'''),
        ('complaints', 'Complaints', '''
<p>Please contact us first so we can try to put things right. If you are in India and we have not resolved your grievance, you can complain to the <strong>Data Protection Board of India</strong>; the Board takes complaints through digital means. If you are in the EU or UK, you can complain to your local authority (for example the ICO in the UK).</p>'''),
        ('contact', 'Contact and grievances', f'''
<p>For any privacy question, request or complaint, use the {FORM} and start your message with &ldquo;Privacy&rdquo; or &ldquo;Grievance&rdquo;.</p>
{BIZ}'''),
    ])

# ════════════════════════════════════════════ COOKIES ════════════════════════════════════════════
COOKIES = dict(
    title='Cookie Policy',
    desc='OneParcel sets no cookies. This page lists the items it saves in your browser and how visit statistics work.',
    sector=('01', 'Cookies'),
    lead='OneParcel does not set any cookies. This page explains what it saves in your browser instead, and how you stay in control.',
    sections=[
        ('what', 'What cookies are', '''
<p>Cookies are small text files that websites place on your device. Related technologies, such as the browser&rsquo;s &ldquo;local storage&rdquo;, also let a website save information on your device. Rules such as the EU&rsquo;s ePrivacy Directive and the UK&rsquo;s PECR cover both.</p>'''),
        ('ours', 'Cookies on OneParcel', '''
<p><strong>None.</strong> OneParcel does not set cookies of its own, and it does not load advertising or social-media trackers. Fonts and scripts come from this website itself, so no outside provider is contacted to display the pages.</p>
<p>Our hosting provider, Vercel, may in some cases set a strictly necessary technical cookie (for example to keep you on the same version of the site while it is being updated). If it does, it is used only to deliver the site and holds no personal details about you.</p>'''),
        ('storage', 'What we save in your browser instead', '<p>These items are saved in your browser&rsquo;s local storage. They stay on your device, are never sent to us, and are used only to provide the features you ask for (language, theme, recent shipments, remembering your choices). We treat them as <em>strictly necessary / functional</em> items.</p>' + table(['Name', 'What it holds', 'How long'], STORAGE_ROWS, 'Items saved in your browser')),
        ('analytics', 'Visit statistics', '''
<p>OneParcel can use <strong>Vercel Web Analytics</strong> to count visits. It is <strong>off by default</strong>. It is loaded only if you press &ldquo;Allow analytics&rdquo;. It is cookie-free. If you press &ldquo;No thanks&rdquo;, it is never loaded. The question appears automatically on your first visit, also when your browser sends a &ldquo;Do Not Track&rdquo; or &ldquo;Global Privacy Control&rdquo; signal; such a signal never switches analytics on. More detail is in the <a href="privacy#analytics">Privacy policy</a>.</p>'''),
        ('choices', 'Your choices', '''
<ul>
  <li>Change your answer at any time with <strong>Privacy settings</strong> in the footer of every page.</li>
  <li>Remove everything OneParcel saved by clearing your browser&rsquo;s site data for this website. The next visit will ask the analytics question again.</li>
  <li>Set your browser to send &ldquo;Global Privacy Control&rdquo; or &ldquo;Do Not Track&rdquo;. Analytics then stays off unless you press &ldquo;Allow analytics&rdquo; yourself.</li>
</ul>'''),
        ('others', 'Other websites', '''
<p>When you press a Track button, the courier&rsquo;s website opens. Those websites are run by other companies and may set their own cookies. Please read their cookie policies.</p>'''),
        ('changes', 'Changes', f'''
<p>If we start using a new cookie or tool, we will update this page and ask for your permission where the law requires it. This page was last updated on {UPDATED}.</p>'''),
        ('contact', 'Contact', f'''
<p>Questions? Use the {FORM} and start your message with &ldquo;Privacy&rdquo;.</p>
{BIZ}'''),
    ])

# ════════════════════════════════════════════ TERMS ════════════════════════════════════════════
TERMS = dict(
    title='Terms and Conditions',
    desc='The rules for using OneParcel: what it is, what it is not, acceptable use, liability and governing law.',
    sector=('01', 'Terms'),
    lead='These terms are the rules for using OneParcel. Please read them. If you do not agree, please do not use the site.',
    sections=[
        ('who', 'Who runs OneParcel', f'''
<p>OneParcel is operated by {LABS}. By using the site you agree to these terms and to our <a href="privacy">Privacy policy</a> and <a href="cookies">Cookie policy</a>.</p>
{BIZ}'''),
        ('what', 'What OneParcel is', '''
<p>OneParcel is a free tool that helps you find the official tracking page of a courier and opens it for you. It can suggest which courier a tracking number belongs to.</p>
<p><strong>OneParcel is not a courier, a carrier or a delivery service.</strong> We do not collect, move or deliver parcels, and we do not hold, store or change tracking information. The status of your shipment is shown by the courier on the courier&rsquo;s own website. For questions about a delivery, contact the courier or the seller.</p>'''),
        ('use', 'Using the site', '''
<p>You may use OneParcel for your own lawful purposes. You agree not to:</p>
<ul>
  <li>use it to break the law or other people&rsquo;s rights;</li>
  <li>try to disrupt, overload, probe or break into the site or its hosting, or use automated tools to copy it in bulk;</li>
  <li>use the site, its name or its logo in a way that suggests we are connected with, or endorse, you or any courier;</li>
  <li>send us harmful, unlawful or abusive messages.</li>
</ul>
<p>Some features (such as tracking many numbers at once) open several browser tabs. Please use them responsibly and respect the courier websites you are sent to.</p>'''),
        ('accuracy', 'No guarantees about accuracy or availability', '''
<p>OneParcel is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. Auto Detection works from number formats, links and text, and it can be wrong: always check that the courier shown is the right one. Courier websites can change, be unavailable, or ask you to do extra steps (for example a CAPTCHA). We do not promise that the site will always work, be free of errors, or that links will always lead where you expect.</p>'''),
        ('third', 'Other websites and trademarks', '''
<p>OneParcel links to websites run by couriers and others. We do not control them and are not responsible for them. Courier names and brands belong to their owners and are used only to say which courier a link opens. OneParcel is <strong>not affiliated with, endorsed by or sponsored by</strong> any courier.</p>'''),
        ('content', 'What you send us', '''
<p>If you send a suggestion on the CuriosityLabs feedback site, you keep ownership of it. You allow us to use your ideas and feedback to improve OneParcel without payment or credit, because that is the purpose of the site. Please do not send anything confidential, unlawful or sensitive.</p>'''),
        ('ip', 'Ownership', '''
<p>The OneParcel name, logo, design and code belong to the operator, except for third-party materials that keep their own licences: the fonts (SIL Open Font License) and the jsQR scanner script (Apache License 2.0). You may use the site, but may not copy its logo or design to imply a connection with us.</p>'''),
        ('liability', 'Limits on our liability', '''
<p>To the fullest extent the law allows, we are not liable for indirect or consequential loss, lost profits, or losses from a late, lost or damaged parcel, from information shown by a courier, or from anything you do on another website. For any direct loss that is our fault, our total liability is limited to the amount you paid us in the 12 months before the claim (which is nothing, because OneParcel is free).</p>
<p><strong>Nothing in these terms limits liability that cannot be limited by law</strong>, such as liability for fraud or for death or personal injury caused by negligence, and nothing removes the rights you have as a consumer under the law where you live.</p>'''),
        ('changes', 'Changes, suspension and ending', f'''
<p>We may change the site or these terms, and may suspend or stop the site at any time. If we change these terms, we will update the date above (currently {UPDATED}). Using the site after a change means you accept the new terms.</p>'''),
        ('law', 'Governing law', '''
<p>These terms are governed by the laws of India, and the courts of India can hear disputes about them, without affecting any rights you may have under the mandatory consumer laws of the place where you live. If any part of these terms is found to be unenforceable, the rest still applies.</p>'''),
        ('contact', 'Contact', f'''
<p>Questions about these terms? Use the {FORM} and start your message with &ldquo;Legal&rdquo;.</p>
{BIZ}'''),
    ])

PAGES = {'privacy': PRIVACY, 'cookies': COOKIES, 'terms': TERMS}


def build(slug, page, skeleton_head, skeleton_tail):
    secs = page['sections']
    toc = ''.join(f'<li><a href="#{i}">{t}</a></li>' for i, t, _ in secs)
    body = ''.join(f'<h2 id="{i}">{t}</h2>{b}' for i, t, b in secs)
    n, name = page['sector']
    main = f'''<main id="main" tabindex="-1" class="support legal" lang="en">
  <header class="support-head">
    <div class="sector sector-page"><span class="sector-num"><span lang="en">Sector</span> {n}</span><span class="sector-name">{name}</span></div>
    <h1>{page['title']}</h1>
    <p class="support-lead">{page['lead']}</p>
    <p class="legal-meta">Last updated: {UPDATED}</p>
  </header>
  <p class="legal-note" lang="en" data-i18n="legalEnglishOnly">These legal pages are available in English only.</p>
  <div class="legal-toc" role="navigation" aria-label="On this page"><p>On this page</p><ol>{toc}</ol></div>
  <section class="legal-card" aria-label="{page['title']}">
    {body}
  </section>
  <a class="support-back" href="./" data-i18n="supBack">Back to tracking</a>
</main>'''
    head = skeleton_head.replace('<title>Legal · OneParcel</title>', f'<title>{page["title"]} · OneParcel</title>')
    head = re.sub(r'<meta name="description"[^>]*>\s*', '', head)
    head = head.replace('</title>', f'</title>\n<meta name="description" content="{page["desc"]}"/>', 1)
    return head + main + skeleton_tail


def main():
    s = open('tools/legal-skeleton.html', encoding=E).read()
    a = s.index('<main')
    b = s.index('</main>') + len('</main>')
    head, tail = s[:a], s[b:]
    for slug, page in PAGES.items():
        html = build(slug, page, head, tail)
        open(f'{slug}.html', 'w', encoding=E).write(html)
        print(slug + '.html', len(html), 'bytes,', len(page['sections']), 'sections')


main()
