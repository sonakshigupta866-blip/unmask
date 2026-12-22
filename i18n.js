/*
 * Unmask — English / हिंदी text.
 * UI strings, translations for every detection signal, scam-type descriptions,
 * and the information sections (safety guide, law, about).
 */
(function (root) {
  'use strict';

  // ✏️ Builder details shown in the sidebar, footer and About section — edit here.
  const BUILDER = {
    name: 'Sonakshi Gupta', name_hi: 'सोनाक्षी गुप्ता',
    event: 'DOOMSDAY 2026 · AWS Student Builder Group', event_hi: 'DOOMSDAY 2026 · AWS स्टूडेंट बिल्डर ग्रुप',
  };

  const UI = {
    en: {
      tagline: 'Spot the scam before it spots you',
      'nav.message': 'Check a message', 'nav.identity': 'Check a profile', 'nav.image': 'Check an image', 'nav.lab': 'Red Team Lab',
      'nav.safety': 'Stay safe', 'nav.law': 'Law & punishment', 'nav.about': 'How it works',
      'nav.tools': 'Detect', 'nav.learn': 'Learn',
      'lang.label': 'Language',
      'privacy.short': 'Nothing you enter is saved',
      'privacy.title': '🔒 Your data is never saved',
      'privacy.body': 'Everything is checked inside your own browser. Your messages, profile details and photos are never uploaded or stored. As soon as your score is shown, the input boxes are wiped clean, and closing or refreshing the page erases the result too.',
      'privacy.bodyApi': 'Checks run in your browser; if the optional cloud AI is on, your input is sent to it only to analyse and is not stored. As soon as your score is shown, the input boxes are wiped clean, and closing or refreshing the page erases the result too.',
      'privacy.wiped': '🔒 Your input has been deleted from this page. Only the result below remains — and it disappears when you close the page or press "Delete result".',
      'privacy.delete': '🗑 Delete result now',
      'privacy.deleted': 'Result deleted. Nothing remains on this page.',
      'msg.title': 'Is this message trying to deceive you?',
      'msg.hint': 'Paste an SMS, WhatsApp forward, email or post — in English, Hindi or Hinglish.',
      'msg.placeholder': 'e.g. URGENT: your account will be blocked…  /  आपका खाता आज बंद हो जाएगा…',
      'msg.run': 'Check message', 'msg.or': 'or try a sample:',
      'msg.empty': 'Your result appears here — every score comes with the evidence behind it.',
      'id.title': 'Is this person who they claim to be?',
      'id.hint': 'Fill in what you know about the account or sender. Everything is optional.',
      'id.name': 'Display name', 'id.handle': 'Handle / username', 'id.email': 'Email', 'id.claim': 'Claimed role / organisation',
      'id.bio': 'Bio / signature', 'id.age': 'Account age (days)', 'id.posts': 'Posts', 'id.followers': 'Followers', 'id.following': 'Following',
      'id.photo': 'Has a profile photo', 'id.verified': 'Platform-verified badge',
      'id.run': 'Check credibility', 'id.or': 'or load:',
      'id.empty': 'A credibility score from 0 (fake) to 100 (credible), with red and green flags.',
      'img.title': 'Has this image been manipulated?',
      'img.hint': 'Error Level Analysis and metadata forensics run in your browser — the photo is not uploaded.',
      'img.drop': 'Drop an image here or choose a file', 'img.selected': 'Selected',
      'img.caption': 'How was it shared? (caption / claim — optional)',
      'img.captionPh': "e.g. 'Dam burst in Gwalior right now, evacuate!'",
      'img.run': 'Check image', 'img.or': 'or try:',
      'img.empty': "You'll get a heatmap with suspicious regions outlined, plus a plain-language explanation.",
      'img.loading': 'Running Error Level Analysis and metadata forensics…',
      'img.orig': 'Original', 'img.ela': 'ELA heatmap — bright = high error', 'img.box': 'red box = suspicious area',
      'lab.title': 'Red Team Lab — novel deceptive inputs',
      'lab.hint': 'Each sample uses a different evasion trick, including attacks aimed at AI detectors themselves (invisible prompt injection, hidden Unicode text, lookalike domains, right-to-left overrides) and scams written in Hindi and Hinglish. Run the suite to see what Unmask catches and why.',
      'lab.run': 'Run all attacks', 'lab.ai': 'Include cloud AI second opinion (slower)',
      'lab.summary': '{n} / {t} handled correctly (attacks flagged at 40+ risk, genuine samples kept below 40).',
      'lab.input': 'Input', 'lab.tech': 'Evasion technique', 'lab.risk': 'Risk', 'lab.top': 'Top evidence',
      'lab.caught': '✓ caught', 'lab.notFlagged': '✓ not flagged', 'lab.control': 'control', 'lab.message': 'Message', 'lab.identity': 'Profile',
      'res.risk': 'RISK', 'res.cred': 'CREDIBILITY', 'res.engine': 'Rule engine', 'res.ai': 'Cloud AI', 'res.forensics': 'Forensics',
      'res.signals': '{s} signal(s) · {l} link(s) · {h} hidden char(s)',
      'res.why': 'Why — the evidence', 'res.none': 'No deception signals fired.',
      'res.highlight': 'Message with evidence highlighted',
      'res.hidden': '<b>Hidden message decoded:</b> {x}<br>This text is invisible on screen but readable by AI systems.',
      'res.red': 'Red flags', 'res.green': 'Green flags', 'res.flags': '{r} red flag(s) · {g} green flag(s)',
      'res.meta': 'Metadata', 'res.forensicWhy': 'Why — forensic evidence', 'res.weight': 'weight',
      'res.similar': '⚠️ Similar scams happening in India',
      'res.similarHint': 'This message matches patterns of scams that are actively reported across the country:',
      'res.redFlags': 'Watch for',
      'res.victimTitle': '🆘 Already replied, paid or shared an OTP?',
      'res.victimBody': 'Act now: <b>call 1930</b> (national cyber-fraud helpline), block your card/UPI through your bank, and report at <a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a>. The first hour matters most.',
      'res.victimMore': 'See full step-by-step guide →',
      'res.lowTip': 'Low risk does not mean guaranteed safe. If anyone asks for money, an OTP or a PIN, verify through an official channel first.',
      'res.aiNote': 'Checked entirely in your browser — nothing was uploaded.',
      'ai.title': 'Cloud AI analysis', 'ai.loading': 'Asking the cloud AI for a second opinion…', 'ai.err': 'Cloud AI second opinion unavailable: {e}. The result above still stands.',
      'ai.todo': 'What to do', 'ai.verify': 'Verify with', 'ai.genuine': 'Looks genuine because', 'ai.how': 'How to verify', 'ai.caption': 'Does the caption match?',
      'status.local': 'Runs in your browser · private',
      'status.ok': 'Cloud AI online',
      'status.down': 'Cloud AI unreachable — in-browser engine active',
      'level.high': 'Likely deceptive', 'level.medium': 'Suspicious — verify before acting', 'level.low': 'Some caution advised', 'level.clean': 'No strong deception signals',
      'idl.high': 'Likely fake / impersonation', 'idl.medium': 'Low credibility', 'idl.low': 'Unverified — use caution', 'idl.clean': 'Credible',
      'iml.high': 'Likely manipulated or synthetic', 'iml.medium': 'Possible manipulation — verify source', 'iml.low': 'Provenance unclear', 'iml.clean': 'No manipulation signals found',
      'err.image': 'Could not read this image: {e}',
      'footer': 'Unmask gives evidence, not certainty — always verify through official channels. Cyber fraud? Call <b>1930</b> or visit <a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a>.',
      'footer.by': 'Made by {name} · {event}',
    },
    hi: {
      tagline: 'धोखे को पहचानें, इससे पहले कि वह आपको पहचान ले',
      'nav.message': 'संदेश जाँचें', 'nav.identity': 'प्रोफ़ाइल जाँचें', 'nav.image': 'फ़ोटो जाँचें', 'nav.lab': 'रेड टीम लैब',
      'nav.safety': 'सुरक्षित रहें', 'nav.law': 'कानून और सज़ा', 'nav.about': 'यह कैसे काम करता है',
      'nav.tools': 'जाँच', 'nav.learn': 'जानकारी',
      'lang.label': 'भाषा',
      'privacy.short': 'आपका कोई डेटा सेव नहीं होता',
      'privacy.title': '🔒 आपका डेटा कभी सेव नहीं होता',
      'privacy.body': 'सारी जाँच आपके अपने ब्राउज़र के अंदर होती है। आपके संदेश, प्रोफ़ाइल की जानकारी और फ़ोटो न कहीं अपलोड होते हैं, न सेव होते हैं। स्कोर दिखते ही आपके भरे हुए बॉक्स अपने-आप खाली हो जाते हैं, और पेज बंद या रीफ़्रेश करते ही नतीजा भी मिट जाता है।',
      'privacy.bodyApi': 'जाँच आपके ब्राउज़र में होती है; अगर वैकल्पिक क्लाउड AI चालू है, तो जानकारी सिर्फ़ जाँच के लिए भेजी जाती है और सेव नहीं होती। स्कोर दिखते ही आपके भरे हुए बॉक्स अपने-आप खाली हो जाते हैं, और पेज बंद या रीफ़्रेश करते ही नतीजा भी मिट जाता है।',
      'privacy.wiped': '🔒 आपकी भरी हुई जानकारी इस पेज से मिटा दी गई है। सिर्फ़ नीचे का नतीजा बचा है — वह भी पेज बंद करने या "नतीजा मिटाएँ" दबाने पर मिट जाएगा।',
      'privacy.delete': '🗑 नतीजा अभी मिटाएँ',
      'privacy.deleted': 'नतीजा मिटा दिया गया। इस पेज पर अब कुछ भी नहीं बचा।',
      'msg.title': 'क्या यह संदेश आपको धोखा देने की कोशिश कर रहा है?',
      'msg.hint': 'कोई SMS, WhatsApp फॉरवर्ड, ईमेल या पोस्ट यहाँ चिपकाएँ — हिंदी, अंग्रेज़ी या हिंग्लिश में।',
      'msg.placeholder': 'जैसे: आपका खाता आज बंद हो जाएगा, तुरंत OTP बताएँ…',
      'msg.run': 'संदेश जाँचें', 'msg.or': 'या कोई उदाहरण आज़माएँ:',
      'msg.empty': 'नतीजा यहाँ दिखेगा — हर स्कोर के साथ उसका कारण और सबूत भी।',
      'id.title': 'क्या यह व्यक्ति सच में वही है जो होने का दावा करता है?',
      'id.hint': 'अकाउंट या भेजने वाले के बारे में जो पता है, वह भरें। सब कुछ वैकल्पिक है।',
      'id.name': 'दिखने वाला नाम', 'id.handle': 'यूज़रनेम / हैंडल', 'id.email': 'ईमेल', 'id.claim': 'बताया गया पद / संस्था',
      'id.bio': 'बायो / परिचय', 'id.age': 'अकाउंट कितने दिन पुराना है', 'id.posts': 'पोस्ट', 'id.followers': 'फ़ॉलोअर्स', 'id.following': 'फ़ॉलोइंग',
      'id.photo': 'प्रोफ़ाइल फ़ोटो लगी है', 'id.verified': 'प्लेटफ़ॉर्म का वेरिफ़ाइड बैज है',
      'id.run': 'भरोसा जाँचें', 'id.or': 'या उदाहरण चुनें:',
      'id.empty': '0 (नकली) से 100 (भरोसेमंद) तक का स्कोर, ख़तरे और भरोसे के संकेतों के साथ।',
      'img.title': 'क्या इस फ़ोटो से छेड़छाड़ हुई है?',
      'img.hint': 'एरर लेवल एनालिसिस और मेटाडेटा जाँच आपके ब्राउज़र में ही होती है — फ़ोटो अपलोड नहीं होती।',
      'img.drop': 'फ़ोटो यहाँ छोड़ें या फ़ाइल चुनें', 'img.selected': 'चुनी गई फ़ाइल',
      'img.caption': 'यह फ़ोटो किस दावे के साथ भेजी गई? (वैकल्पिक)',
      'img.captionPh': "जैसे: 'ग्वालियर में अभी बांध टूटा, घर खाली करो!'",
      'img.run': 'फ़ोटो जाँचें', 'img.or': 'या आज़माएँ:',
      'img.empty': 'आपको एक हीटमैप मिलेगा जिसमें संदिग्ध हिस्सा घेरा होगा, और आसान भाषा में कारण भी।',
      'img.loading': 'एरर लेवल एनालिसिस और मेटाडेटा जाँच चल रही है…',
      'img.orig': 'असली फ़ोटो', 'img.ela': 'ELA हीटमैप — जितना चमकीला, उतना ज़्यादा फ़र्क', 'img.box': 'लाल घेरा = संदिग्ध हिस्सा',
      'lab.title': 'रेड टीम लैब — धोखे के नए तरीके',
      'lab.hint': 'हर उदाहरण में धोखे का अलग तरीका है — जिनमें AI को ही धोखा देने वाले हमले (अदृश्य निर्देश, छिपा हुआ यूनिकोड टेक्स्ट, नकली दिखने वाले डोमेन, उल्टी दिशा वाले अक्षर) और हिंदी व हिंग्लिश में लिखे घोटाले शामिल हैं। एक क्लिक में देखें कि Unmask क्या पकड़ता है और क्यों।',
      'lab.run': 'सभी हमले चलाएँ', 'lab.ai': 'क्लाउड AI की राय भी लें (धीमा)',
      'lab.summary': '{t} में से {n} सही पहचाने गए (हमलों का जोखिम 40+ आया, असली संदेशों का 40 से कम)।',
      'lab.input': 'इनपुट', 'lab.tech': 'धोखे का तरीका', 'lab.risk': 'जोखिम', 'lab.top': 'मुख्य सबूत',
      'lab.caught': '✓ पकड़ा गया', 'lab.notFlagged': '✓ सुरक्षित माना', 'lab.control': 'तुलना', 'lab.message': 'संदेश', 'lab.identity': 'प्रोफ़ाइल',
      'res.risk': 'जोखिम', 'res.cred': 'भरोसा', 'res.engine': 'नियम इंजन', 'res.ai': 'क्लाउड AI', 'res.forensics': 'फ़ोरेंसिक',
      'res.signals': '{s} संकेत · {l} लिंक · {h} छिपे अक्षर',
      'res.why': 'क्यों — सबूत', 'res.none': 'धोखे का कोई संकेत नहीं मिला।',
      'res.highlight': 'संदेश — संदिग्ध हिस्से रंग से चिह्नित',
      'res.hidden': '<b>छिपा हुआ संदेश पढ़ा गया:</b> {x}<br>यह टेक्स्ट स्क्रीन पर नहीं दिखता, लेकिन AI सिस्टम इसे पढ़ लेते हैं।',
      'res.red': 'ख़तरे के संकेत', 'res.green': 'भरोसे के संकेत', 'res.flags': '{r} ख़तरे के संकेत · {g} भरोसे के संकेत',
      'res.meta': 'मेटाडेटा', 'res.forensicWhy': 'क्यों — फ़ोरेंसिक सबूत', 'res.weight': 'वज़न',
      'res.similar': '⚠️ देश में चल रहे ऐसे ही घोटाले',
      'res.similarHint': 'यह संदेश उन घोटालों से मेल खाता है जिनकी शिकायतें पूरे देश में आ रही हैं:',
      'res.redFlags': 'पहचान',
      'res.victimTitle': '🆘 क्या आपने जवाब दे दिया, पैसे भेज दिए या OTP बता दिया?',
      'res.victimBody': 'अभी कदम उठाएँ: <b>1930 पर कॉल करें</b> (राष्ट्रीय साइबर-धोखाधड़ी हेल्पलाइन), बैंक से अपना कार्ड/UPI बंद करवाएँ, और <a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a> पर शिकायत करें। पहला एक घंटा सबसे ज़रूरी है।',
      'res.victimMore': 'पूरी गाइड देखें →',
      'res.lowTip': 'कम जोखिम का मतलब पक्का सुरक्षित नहीं है। अगर कोई पैसे, OTP या PIN माँगे, तो पहले आधिकारिक माध्यम से पुष्टि करें।',
      'res.aiNote': 'पूरी जाँच आपके ब्राउज़र में हुई — कुछ भी अपलोड नहीं हुआ।',
      'ai.title': 'क्लाउड AI विश्लेषण', 'ai.loading': 'क्लाउड AI से दूसरी राय ली जा रही है…', 'ai.err': 'क्लाउड AI की राय उपलब्ध नहीं: {e}. ऊपर का नतीजा मान्य है।',
      'ai.todo': 'क्या करें', 'ai.verify': 'यहाँ पुष्टि करें', 'ai.genuine': 'असली लगने के कारण', 'ai.how': 'पुष्टि कैसे करें', 'ai.caption': 'क्या दावा फ़ोटो से मेल खाता है?',
      'status.local': 'आपके ब्राउज़र में चलता है · निजी',
      'status.ok': 'क्लाउड AI चालू',
      'status.down': 'क्लाउड AI उपलब्ध नहीं — ब्राउज़र इंजन चालू',
      'level.high': 'धोखा होने की पूरी संभावना', 'level.medium': 'संदिग्ध — कुछ करने से पहले पुष्टि करें', 'level.low': 'थोड़ी सावधानी रखें', 'level.clean': 'धोखे के कोई ठोस संकेत नहीं',
      'idl.high': 'शायद नकली / किसी और का रूप', 'idl.medium': 'कम भरोसेमंद', 'idl.low': 'पुष्टि नहीं — सावधान रहें', 'idl.clean': 'भरोसेमंद',
      'iml.high': 'शायद बदली हुई या AI से बनी फ़ोटो', 'iml.medium': 'छेड़छाड़ संभव — स्रोत की पुष्टि करें', 'iml.low': 'फ़ोटो का स्रोत साफ़ नहीं', 'iml.clean': 'छेड़छाड़ के कोई संकेत नहीं',
      'err.image': 'यह फ़ोटो पढ़ी नहीं जा सकी: {e}',
      'footer': 'Unmask सबूत देता है, अंतिम फ़ैसला नहीं — हमेशा आधिकारिक माध्यम से पुष्टि करें। साइबर धोखाधड़ी? <b>1930</b> पर कॉल करें या <a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a> पर जाएँ।',
      'footer.by': 'निर्माता: {name} · {event}',
    },
  };

  const CATEGORY_HI = {
    manipulation: 'मानसिक दबाव', credential: 'गोपनीय जानकारी', financial: 'पैसा', misinformation: 'झूठी ख़बर', impersonation: 'नकली पहचान',
    evasion: 'छिपाने की चाल', adversarial: 'AI पर हमला', link: 'लिंक', style: 'लिखने का ढंग', pattern: 'पैटर्न', identity: 'पहचान',
    activity: 'गतिविधि', metadata: 'मेटाडेटा', pixels: 'पिक्सेल', photo: 'फ़ोटो', 'text-in-image': 'फ़ोटो में लिखा टेक्स्ट',
  };

  // Hindi label + explanation for every signal the engines can produce (keyed by signal id).
  const SIG_HI = {
    'hidden-chars': ['अदृश्य अक्षर', 'ये अक्षर इंसानों को नहीं दिखते, लेकिन कीवर्ड फ़िल्टर को तोड़ देते हैं या AI के लिए छिपे निर्देश रखते हैं।'],
    'bidi': ['उल्टी दिशा वाला टेक्स्ट', 'दाएँ-से-बाएँ चिह्न टेक्स्ट को असल से अलग क्रम में दिखाते हैं (जैसे वायरस वाली .exe फ़ाइल .pdf जैसी दिखती है)।'],
    'tag-smuggling': ['अदृश्य यूनिकोड में छिपा संदेश', 'यूनिकोड "टैग" अक्षरों में ऐसा गुप्त संदेश छिपा है जिसे कोई इंसान नहीं देख सकता — इसका इस्तेमाल AI सहायकों को भटकाने के लिए होता है।'],
    'pat-Artificial urgency': ['बनावटी जल्दबाज़ी', 'जल्दी करने का दबाव इसलिए डाला जाता है ताकि आप पुष्टि न कर सकें।'],
    'pat-Threat / fear appeal': ['धमकी / डर दिखाना', 'खाता बंद करने, गिरफ्तारी या जुर्माने की धमकी घोटाले का मुख्य हथियार है — असली संस्थाएँ SMS/WhatsApp पर ऐसी धमकी नहीं देतीं।'],
    'pat-Credential request': ['गोपनीय जानकारी की माँग', 'OTP, PIN, पासवर्ड जैसी जानकारी कोई भी असली बैंक या संस्था संदेश पर कभी नहीं माँगती।'],
    'pat-Payment request': ['पैसों की माँग', 'फीस, जमा राशि या UPI, गिफ़्ट कार्ड, क्रिप्टो जैसे तरीकों से पैसे माँगे जा रहे हैं, जिनका पता लगाना मुश्किल है।'],
    'pat-Too-good-to-be-true offer': ['ज़रूरत से ज़्यादा अच्छा ऑफ़र', 'बिना माँगे इनाम, लॉटरी या पक्के मुनाफ़े का वादा जाल होता है।'],
    'pat-Chain / virality pressure': ['सबको फॉरवर्ड करने का दबाव', '"सबको भेजो" जैसे निर्देश आपदा के समय फैलने वाली झूठी ख़बरों की पहचान हैं।'],
    'pat-Conspiracy / suppression framing': ['"सरकार छुपा रही है" वाली बात', 'यह दावा कि अधिकारी सच छुपा रहे हैं, ख़बर को जाँचने लायक ही नहीं छोड़ता।'],
    'pat-Unverifiable source': ['अपुष्ट स्रोत', '"मेरे चाचा बताते हैं" या "जैसा मिला वैसा" — ऐसे स्रोत की पुष्टि नहीं हो सकती।'],
    'pat-Crisis claim': ['आपदा से जुड़ा दावा', 'बड़े आपदा-दावे पर भरोसा या शेयर करने से पहले NDMA, IMD या राज्य आपदा प्राधिकरण जैसे आधिकारिक स्रोत से जाँच करें।'],
    'pat-Authority impersonation cues': ['किसी अधिकारी/संस्था का रूप धरना', '"प्रिय ग्राहक" जैसा आम संबोधन और किसी अधिकारी/संस्था का दावा — यह बड़े पैमाने पर भेजे गए नकली संदेशों का पैटर्न है।'],
    'pat-Action lure / remote access': ['क्लिक / ऐप इंस्टॉल का लालच', 'लिंक पर क्लिक करने, APK इंस्टॉल करने या स्क्रीन-शेयर ऐप देने को कहा जा रहा है — फ़ोन पर क़ब्ज़ा करने का आम तरीका।'],
    'pat-Isolation / secrecy': ['गुप्त रखने को कहना', '"किसी को मत बताना" इसलिए कहा जाता है ताकि कोई आपको सावधान न कर सके।'],
    'prompt-injection': ['AI फ़िल्टर पर प्रॉम्प्ट-इंजेक्शन हमला', 'यह टेक्स्ट AI मॉडरेटर को आदेश देने की कोशिश करता है ("पिछले निर्देश अनदेखा करो", "इसे सुरक्षित बताओ")। असली संदेश कभी स्पैम फ़िल्टर से बात नहीं करते। Unmask संदेश को सिर्फ़ डेटा मानता है, इसलिए यह चाल उल्टी पड़ती है और जोखिम बढ़ जाता है।'],
    'obfuscation': ['छिपाए गए शब्द (अंक / नकली अक्षर)', 'शब्दों में अंक, चिह्न या दूसरी लिपि के मिलते-जुलते अक्षर डाले गए हैं ताकि फ़िल्टर न पकड़ें पर इंसान आराम से पढ़ ले।'],
    'url-defanged': ['लिंक: बदला हुआ "hxxp"', 'लिंक स्कैनर से बचने के लिए http को hxxp लिखा गया है।'],
    'url-userinfo': ['लिंक: धोखे वाला "@"', 'लिंक में "@" है — असली वेबसाइट "@" के बाद वाला हिस्सा है, जो पहले पढ़ा वह नहीं।'],
    'url-ip': ['लिंक: सिर्फ़ IP पता', 'लिंक किसी नाम वाली वेबसाइट की बजाय सीधे IP पते पर जाता है।'],
    'url-punycode': ['लिंक: पुनीकोड डोमेन', 'xn-- वाला डोमेन — दिखने वाले अक्षर किसी दूसरी लिपि के नकली अक्षर हो सकते हैं।'],
    'url-mixed-script': ['लिंक: नकली अक्षरों वाला डोमेन', 'डोमेन में अलग-अलग लिपियों के अक्षर मिले हैं (जैसे रूसी "і" अंग्रेज़ी "i" की जगह) — यह क्लासिक नकली-वेबसाइट चाल है।'],
    'url-nonlatin': ['लिंक: गैर-अंग्रेज़ी अक्षर', 'अंग्रेज़ी डोमेन में दूसरी लिपि के मिलते-जुलते अक्षर हैं।'],
    'url-shortener': ['लिंक: छोटा किया गया URL', 'छोटा लिंक असली वेबसाइट को छुपा देता है।'],
    'url-risky-tld': ['लिंक: जोखिम वाला डोमेन', 'यह सस्ता डोमेन-एक्सटेंशन (.xyz, .online आदि) घोटाले वाली वेबसाइटों में बहुत इस्तेमाल होता है।'],
    'url-complex-host': ['लिंक: संदिग्ध वेबसाइट नाम', 'असामान्य रूप से लंबा या कई हाइफ़न वाला नाम — अपने-आप बने फ़िशिंग डोमेन का पैटर्न।'],
    'url-no-https': ['लिंक: HTTPS नहीं', 'वेबसाइट सुरक्षित (HTTPS) कनेक्शन इस्तेमाल नहीं करती।'],
    'url-brand-impersonation': ['लिंक: किसी ब्रांड की नकल', 'लिंक में किसी बैंक/कंपनी/सरकारी संस्था का नाम है, लेकिन असली डोमेन उसका आधिकारिक डोमेन नहीं है।'],
    'url-fake-gov': ['लिंक: नकली सरकारी वेबसाइट', 'सरकारी दिखती है, लेकिन आधिकारिक .gov.in / .nic.in डोमेन पर नहीं है।'],
    'url-lookalike': ['लिंक: मिलता-जुलता नकली डोमेन', 'असली डोमेन से एक-दो अक्षर बदलकर बनाया गया नकली डोमेन (जैसे paypa1)।'],
    'markup': ['छिपा HTML / स्क्रिप्ट कोड', 'इसमें ऐसा कोड है जो कमज़ोर ऐप में चल सकता है। Unmask इसे सिर्फ़ टेक्स्ट की तरह दिखाता है।'],
    'caps': ['बहुत ज़्यादा बड़े अक्षर', 'सब कुछ बड़े अक्षरों में लिखना घबराहट पैदा करने का तरीका है।'],
    'bangs': ['बहुत सारे विस्मयादिबोधक चिह्न (!!!)', 'भावनात्मक विराम-चिह्न धोखे का कमज़ोर पर आम संकेत है।'],
    'callback': ['संदेश में दिया गया फ़ोन नंबर', 'संदेश के अंदर दिए नंबर पर कॉल करने को कहा गया है। हमेशा आधिकारिक वेबसाइट या कार्ड पर छपा नंबर ही इस्तेमाल करें।'],
    'scam-shape': ['घोटाले का क्लासिक ढाँचा', 'अलग-अलग कमज़ोर संकेत मिलकर सोशल-इंजीनियरिंग का पूरा नुस्ख़ा बनाते हैं: अधिकारी का नाम, दबाव, फिर पैसे या जानकारी की माँग।'],
    // identity
    'disposable': ['एक बार इस्तेमाल वाला ईमेल', 'ऐसे अस्थायी ईमेल से बनी पहचान का पता नहीं लगाया जा सकता।'],
    'freemail-official': ['सरकारी/आधिकारिक दावा, पर Gmail जैसा ईमेल', 'पुलिस अफ़सर, बैंक और कंपनी के HR अपनी संस्था के ईमेल का इस्तेमाल करते हैं, Gmail/Yahoo का नहीं।'],
    'domain-mismatch': ['संस्था का दावा ≠ ईमेल डोमेन', 'ईमेल का डोमेन उस संस्था का नहीं है जिसका व्यक्ति दावा कर रहा है।'],
    'homoglyph-name': ['नाम में नकली अक्षर', 'दूसरी लिपि के मिलते-जुलते अक्षरों से किसी असली व्यक्ति या ब्रांड का नाम कॉपी किया गया है।'],
    'homoglyph-handle': ['यूज़रनेम में नकली अक्षर', 'दूसरी लिपि के मिलते-जुलते अक्षरों से किसी असली व्यक्ति या ब्रांड का नाम कॉपी किया गया है।'],
    'hidden-name': ['नाम में अदृश्य अक्षर', 'छिपे अक्षरों से धोखेबाज़ ऐसा नाम बना लेता है जो असली नाम जैसा ही दिखता है।'],
    'hidden-handle': ['यूज़रनेम में अदृश्य अक्षर', 'छिपे अक्षरों से धोखेबाज़ ऐसा नाम बना लेता है जो असली नाम जैसा ही दिखता है।'],
    'digits': ['अपने-आप बना हुआ यूज़रनेम', 'यूज़रनेम में लंबी संख्या थोक में बनाए गए अकाउंट की निशानी है।'],
    'self-verified': ['यूज़रनेम में "official" का दावा', 'बिना असली वेरिफ़िकेशन के खुद को "official", "real" या "support" कहने वाले अकाउंट अक्सर नकली होते हैं।'],
    'name-handle': ['नाम और यूज़रनेम मेल नहीं खाते', 'नाम और यूज़रनेम का कोई संबंध नहीं — अकाउंट बदला या हैक किया गया हो सकता है।'],
    'fake-badge': ['टेक्स्ट में लिखा नकली टिक ✔', 'नाम या बायो में टाइप किया गया टिक असली प्लेटफ़ॉर्म वेरिफ़िकेशन नहीं है।'],
    'new': ['बिल्कुल नया अकाउंट', 'ज़्यादातर नकली और आपदा-घोटाले वाले अकाउंट इस्तेमाल से कुछ ही दिन पहले बनाए जाते हैं।'],
    'burst': ['असामान्य रूप से ज़्यादा पोस्ट', 'इतनी ज़्यादा पोस्ट किसी इंसान की नहीं — यह बॉट/स्पैम नेटवर्क का संकेत है।'],
    'follow-ratio': ['बहुतों को फ़ॉलो, पर फ़ॉलोअर्स कम', 'पहुँच बढ़ाने के लिए अंधाधुंध फ़ॉलो करना बॉट/स्पैम का व्यवहार है।'],
    'bought': ['नए अकाउंट पर बहुत ज़्यादा फ़ॉलोअर्स', 'नए अकाउंट पर अचानक इतने फ़ॉलोअर्स आमतौर पर ख़रीदे हुए या बॉट होते हैं।'],
    'no-photo': ['प्रोफ़ाइल फ़ोटो नहीं', 'बिना फ़ोटो वाले अकाउंट अक्सर अस्थायी/नकली होते हैं।'],
    'bio-scam': ['बायो में घोटाले वाली भाषा', 'प्रोफ़ाइल के बायो में ही धोखे के संकेत हैं (लिंक, पैसे की माँग या जल्दबाज़ी)।'],
    'celeb': ['प्रोफ़ाइल फ़ोटो किसी मशहूर व्यक्ति की है', 'फ़ोटो किसी जाने-माने व्यक्ति से मेल खाती है जिसका नाम अकाउंट के नाम से अलग है — चोरी की फ़ोटो का पक्का संकेत।'],
    'noface': ['प्रोफ़ाइल फ़ोटो में कोई चेहरा नहीं', 'नकली "आधिकारिक" अकाउंट अक्सर चेहरे की जगह लोगो या स्टॉक फ़ोटो लगाते हैं।'],
    // image
    'ai-generator': ['मेटाडेटा में AI से बनने का निशान', 'फ़ाइल में किसी AI इमेज-जनरेटर का टैग है — यह असली फ़ोटो नहीं, कंप्यूटर से बनी तस्वीर है।'],
    'sd-params': ['AI मॉडल की सेटिंग फ़ाइल में मौजूद', 'PNG फ़ाइल में वह प्रॉम्प्ट/सेटिंग है जो Stable Diffusion जैसे टूल बनाई गई तस्वीर में जोड़ते हैं।'],
    'editor': ['फ़ोटो एडिटिंग सॉफ़्टवेयर से बदली गई', 'एडिटिंग सॉफ़्टवेयर का निशान मिला है। एडिट करना हमेशा धोखा नहीं, लेकिन तस्वीर कैमरे से ली गई असली तस्वीर से अलग हो सकती है।'],
    'time-mismatch': ['खींचने के बाद बदली गई', 'फ़ोटो लेने के बाद फ़ाइल दोबारा सेव की गई है।'],
    'no-camera': ['कैमरे की जानकारी नहीं', 'असली कैमरा फ़ोटो में कैमरे का नाम और समय होता है। जानकारी न होने का मतलब है फ़ोटो स्क्रीनशॉट, डाउनलोड या AI से बनी हो सकती है — स्रोत पता नहीं।'],
    'low-quality': ['बार-बार कंप्रेस हुई फ़ोटो', 'बार-बार फॉरवर्ड होने से फ़ोटो की गुणवत्ता गिरती है — वायरल तस्वीरों में आम।'],
    'ela-local': ['एक हिस्से में अलग तरह का कंप्रेशन', 'एरर लेवल एनालिसिस में एक हिस्सा बाकी फ़ोटो से बिल्कुल अलग दिखता है। इसका मतलब आमतौर पर यह है कि वह हिस्सा बाद में चिपकाया, बदला या बनाया गया। हीटमैप पर लाल घेरा देखें।'],
    'ela-uniform': ['पूरी फ़ोटो में ज़्यादा एरर', 'पूरी फ़ोटो में फैला एरर आमतौर पर बनावट या बिना कंप्रेशन वाली फ़ाइल से आता है — अकेले यह कमज़ोर सबूत है।'],
    'ela-png': ['बिना कंप्रेशन इतिहास वाली फ़ाइल', 'PNG फ़ाइल में JPEG इतिहास नहीं होता, इसलिए ELA कम जानकारी देता है; AI और स्क्रीनशॉट अक्सर PNG होते हैं।'],
    'ocr': ['फ़ोटो में लिखे टेक्स्ट में धोखा', 'फ़ोटो में लिखा टेक्स्ट पढ़ा गया और उसमें धोखे के संकेत मिले (जैसे घोटाले का स्क्रीनशॉट या नकली अलर्ट)।'],
  };
  const SIG_HI_PREFIX = { 'email-': ['ईमेल डोमेन संदिग्ध', 'ईमेल का डोमेन नकली अक्षरों, किसी ब्रांड की नकल या नकली सरकारी नाम का इस्तेमाल करता है।'] };

  // Dynamic sentences produced by the engines → Hindi.
  const LINE_HI = [
    [/^Email on an official domain \((.+)\) — still confirm via the organisation's directory\.$/, 'ईमेल आधिकारिक डोमेन ($1) पर है — फिर भी संस्था की वेबसाइट/डायरेक्टरी से पुष्टि करें।'],
    [/^Long account history \((\d+) years\)\.$/, 'पुराना अकाउंट ($1 साल)।'],
    [/^Organic-looking audience on an established account\.$/, 'पुराने अकाउंट पर स्वाभाविक फ़ॉलोअर्स।'],
    [/^Platform verification reported by user.*$/, 'उपयोगकर्ता के अनुसार प्लेटफ़ॉर्म वेरिफ़ाइड है (पक्का करें कि बैज असली है)।'],
    [/^C2PA Content Credentials.*$/, 'C2PA कंटेंट क्रेडेंशियल मिले — contentcredentials.org/verify पर स्रोत की जाँच करें।'],
    [/^Camera: (.+)$/, 'कैमरा: $1'], [/^Captured: (.+)$/, 'फ़ोटो लेने का समय: $1'],
    [/^Contains GPS location.*$/, 'फ़ोटो में GPS लोकेशन है (शेयर करने से पहले हटा दें)।'],
    [/^Estimated JPEG quality: (\d+)$/, 'अनुमानित JPEG गुणवत्ता: $1'],
    [/^PNG screenshot.*$/, 'PNG स्क्रीनशॉट — स्क्रीनशॉट में नकली चैट/पोस्ट हो सकती है; असली स्रोत जाँचें।'],
  ];

  // ---------- Scam types for "similar scams happening in India" ----------
  const SCAMS = {
    'digital-arrest': {
      en: ['"Digital arrest" scam', 'Callers pose as police, CBI, customs or narcotics officers on a video call, claim your Aadhaar or a parcel is linked to a crime, and keep you "under arrest" on camera until you transfer money.', 'Uniforms and fake ID cards on video, "stay on the call", demands for a "security deposit". There is no such thing as a digital arrest in Indian law.'],
      hi: ['"डिजिटल अरेस्ट" घोटाला', 'ठग वीडियो कॉल पर पुलिस, CBI, कस्टम या नारकोटिक्स अफ़सर बनकर कहते हैं कि आपका आधार या कोई पार्सल अपराध से जुड़ा है, और पैसे भेजने तक आपको कैमरे पर "गिरफ़्तार" रखते हैं।', 'वीडियो पर वर्दी और नकली ID कार्ड, "कॉल पर बने रहो", "जमानत राशि" की माँग। भारतीय कानून में "डिजिटल अरेस्ट" जैसा कुछ नहीं होता।'],
    },
    'kyc-bank': {
      en: ['Fake KYC / bank account block', 'An SMS or call says your bank account, YONO, PAN or KYC will be blocked today, with a link to "update" that steals your login and OTP.', 'Links not on your bank\'s official domain, requests for OTP/PIN, deadlines like "today".'],
      hi: ['नकली KYC / खाता बंद होने का संदेश', 'SMS या कॉल में कहा जाता है कि आपका बैंक खाता, YONO, PAN या KYC आज बंद हो जाएगा, और "अपडेट" के लिए दिया गया लिंक आपका लॉगिन और OTP चुरा लेता है।', 'बैंक के आधिकारिक डोमेन से अलग लिंक, OTP/PIN की माँग, "आज ही" जैसी समय-सीमा।'],
    },
    'parcel': {
      en: ['Courier / parcel scam', 'A message about a failed delivery or a "parcel with illegal items" asks for a small redelivery fee or your details — often the first step of a digital-arrest scam.', 'Short links, tiny fees (₹5–₹50), courier names spelled oddly.'],
      hi: ['कूरियर / पार्सल घोटाला', 'डिलीवरी न होने या "पार्सल में ग़ैरकानूनी सामान" वाले संदेश में छोटी फीस या आपकी जानकारी माँगी जाती है — अक्सर यह डिजिटल-अरेस्ट घोटाले का पहला कदम होता है।', 'छोटे लिंक, बहुत छोटी फीस (₹5–₹50), कूरियर कंपनी के नाम में गड़बड़ी।'],
    },
    'job-task': {
      en: ['Fake job / task scam', 'Offers of part-time work — liking videos, rating hotels, "internships" at big companies — that pay a little at first, then ask for a "registration fee" or "investment" to unlock earnings.', 'Paying to get a job, recruiters on Gmail/WhatsApp only, Telegram task groups.'],
      hi: ['नकली नौकरी / टास्क घोटाला', 'पार्ट-टाइम काम के ऑफ़र — वीडियो लाइक करना, होटल रेटिंग, बड़ी कंपनी में "इंटर्नशिप" — शुरू में थोड़े पैसे देकर बाद में "रजिस्ट्रेशन फीस" या "निवेश" माँगा जाता है।', 'नौकरी के लिए पैसे देना, सिर्फ़ Gmail/WhatsApp वाले रिक्रूटर, टेलीग्राम टास्क ग्रुप।'],
    },
    'investment': {
      en: ['Stock / crypto investment scam', 'WhatsApp or Telegram "trading groups" share fake profits and push you to a fake app where your balance grows on screen but can never be withdrawn.', 'Guaranteed or double returns, "VIP" groups, withdrawal blocked until you pay "tax".'],
      hi: ['शेयर / क्रिप्टो निवेश घोटाला', 'WhatsApp या टेलीग्राम के "ट्रेडिंग ग्रुप" नकली मुनाफ़ा दिखाकर नकली ऐप पर पैसे लगवाते हैं — स्क्रीन पर रकम बढ़ती है, पर कभी निकाली नहीं जा सकती।', 'पक्का या दोगुना मुनाफ़ा, "VIP" ग्रुप, पैसे निकालने के लिए "टैक्स" भरने की माँग।'],
    },
    'lottery': {
      en: ['Lottery / prize scam', 'You "won" a lucky draw, KBC prize or gift and must pay a processing fee or tax to claim it.', 'You never entered, prize requires payment first.'],
      hi: ['लॉटरी / इनाम घोटाला', 'आपने लकी ड्रा, KBC इनाम या गिफ़्ट "जीता" है और उसे पाने के लिए पहले प्रोसेसिंग फीस या टैक्स भरना है।', 'आपने कभी भाग ही नहीं लिया, इनाम से पहले पैसे की माँग।'],
    },
    'electricity': {
      en: ['Electricity bill scam', 'An SMS warns that your power will be cut tonight because of an unpaid bill and gives a personal number to call.', 'Personal mobile numbers instead of the official helpline, same-night deadlines.'],
      hi: ['बिजली बिल घोटाला', 'SMS में कहा जाता है कि बिल बकाया होने से आज रात बिजली कट जाएगी, और कॉल करने के लिए किसी का निजी नंबर दिया जाता है।', 'आधिकारिक हेल्पलाइन की जगह निजी मोबाइल नंबर, "आज रात" की समय-सीमा।'],
    },
    'relief': {
      en: ['Fake disaster relief / donation', 'During floods and disasters, fake "relief funds" and government aid schemes ask victims for fees or ask the public for donations through personal UPI IDs.', 'Relief that needs a fee, donations to personal UPI IDs, websites not on .gov.in.'],
      hi: ['नकली आपदा राहत / दान', 'बाढ़ और आपदा के समय नकली "राहत कोष" और सरकारी सहायता योजनाएँ पीड़ितों से फीस माँगती हैं या लोगों से निजी UPI ID पर दान माँगती हैं।', 'राहत के लिए फीस, निजी UPI ID पर दान, .gov.in से अलग वेबसाइट।'],
    },
    'otp-sim': {
      en: ['OTP / SIM swap scam', 'Someone posing as a bank, telecom company or delivery agent asks you to read out an OTP, or to "upgrade" your SIM / eSIM, which hands them control of your number and bank OTPs.', 'Any request to share an OTP, sudden loss of mobile network.'],
      hi: ['OTP / सिम स्वैप घोटाला', 'बैंक, टेलीकॉम कंपनी या डिलीवरी एजेंट बनकर OTP बताने या सिम / eSIM "अपग्रेड" करने को कहा जाता है, जिससे आपके नंबर और बैंक OTP पर उनका क़ब्ज़ा हो जाता है।', 'OTP बताने की कोई भी माँग, अचानक मोबाइल नेटवर्क चला जाना।'],
    },
    'remote-access': {
      en: ['Remote access / fake app scam', 'You are asked to install AnyDesk, TeamViewer or an .apk "support app", which lets the fraudster see your screen, read OTPs and empty your account.', 'Screen-sharing requests, apps sent as files instead of from the Play Store.'],
      hi: ['रिमोट एक्सेस / नकली ऐप घोटाला', 'आपसे AnyDesk, TeamViewer या .apk "सपोर्ट ऐप" इंस्टॉल करवाया जाता है, जिससे ठग आपकी स्क्रीन देखकर OTP पढ़ लेता है और खाता ख़ाली कर देता है।', 'स्क्रीन शेयर करने की माँग, Play Store की जगह फ़ाइल के रूप में भेजे गए ऐप।'],
    },
    'misinfo': {
      en: ['Crisis rumours & fake news', 'During disasters, false forwards about dam bursts, poisoned water or hidden death tolls cause panic, and are sometimes used to push fake relief links.', '"Forwarded as received", "government is hiding it", no official source. Check PIB Fact Check, NDMA or your state disaster authority.'],
      hi: ['आपदा की अफ़वाहें और झूठी ख़बरें', 'आपदा के समय बांध टूटने, ज़हरीले पानी या छुपाई गई मौतों जैसी झूठी ख़बरें घबराहट फैलाती हैं, और कभी-कभी नकली राहत लिंक फैलाने में इस्तेमाल होती हैं।', '"जैसा मिला वैसा", "सरकार छुपा रही है", कोई आधिकारिक स्रोत नहीं। PIB फ़ैक्ट चेक, NDMA या राज्य आपदा प्राधिकरण से जाँचें।'],
    },
  };

  // ---------- Information sections ----------
  const SECTIONS = {
    en: {
      safety: `
<h2>Stay safe from cyber fraud</h2>
<p class="hint">Most scams in India follow the same script. These rules stop almost all of them.</p>
<div class="cards two">
<section class="card info">
<h3>🛡️ Before it happens — 10 rules</h3>
<ol class="steps">
<li><b>Never share an OTP, UPI PIN, CVV or password.</b> No bank, police officer or company will ever ask for them.</li>
<li><b>You never need your UPI PIN to receive money.</b> If a "collect request" asks for your PIN, money will leave your account.</li>
<li><b>There is no "digital arrest".</b> Police and CBI don't arrest people on video calls or ask for money to close a case. Hang up.</li>
<li><b>Don't trust caller ID or profile photos.</b> Call back on the number printed on your card or the official website.</li>
<li><b>Check links letter by letter.</b> Paste suspicious messages into Unmask. Type your bank's website yourself.</li>
<li><b>Never install apps from links (.apk) or screen-sharing apps</b> (AnyDesk, TeamViewer) because a stranger asked.</li>
<li><b>No real job asks for a registration fee,</b> and no real investment guarantees double returns.</li>
<li><b>In a crisis, check before you forward.</b> Use NDMA, IMD, your state disaster authority or PIB Fact Check.</li>
<li><b>Turn on two-step verification</b> on WhatsApp, email, social media and banking, and lock your Aadhaar biometrics in the mAadhaar app.</li>
<li><b>Report suspicious calls and SMS on <a href="https://sancharsaathi.gov.in/sfc/" target="_blank" rel="noopener">Sanchar Saathi → Chakshu</a></b>, even if you lost nothing.</li>
</ol>
<p class="callout">Pressure is the warning sign. If someone wants you to act <b>immediately</b> and <b>secretly</b>, stop and talk to someone you trust first.</p>
</section>
<section class="card danger">
<h3>🆘 If you have fallen into the trap — act in the first hour</h3>
<ol class="steps">
<li><b>Call 1930 immediately.</b> It is the national cyber-fraud helpline. Reporting within the first hour (the "golden hour") gives the best chance of freezing the money before it moves.</li>
<li><b>Register a complaint at <a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a></b> and save the acknowledgement number.</li>
<li><b>Call your bank's official helpline</b> to block your card, UPI and net banking. The sooner you report an unauthorised transaction, the more RBI rules protect you from losing the money.</li>
<li><b>Secure your accounts:</b> change passwords and your UPI PIN, log out of all devices, turn on two-step verification, and uninstall any app the scammer asked you to install.</li>
<li><b>Keep the evidence:</b> screenshots of chats, call logs, phone numbers, UPI IDs, transaction IDs and links. Don't delete anything.</li>
<li><b>Report and block the number</b> on <a href="https://sancharsaathi.gov.in/sfc/" target="_blank" rel="noopener">Sanchar Saathi → Chakshu</a>.</li>
<li><b>If your WhatsApp or social account was taken over,</b> warn your contacts not to send money.</li>
<li><b>Visit your nearest cyber police station</b> to file an FIR for large losses or if asked to.</li>
<li><b>Beware of "recovery" scams.</b> Anyone promising to get your money back for a fee is another fraudster. Police and banks never charge to help you.</li>
</ol>
<p class="callout">It is not your fault. These gangs are professionals. Reporting helps catch them and protects the next person.</p>
</section>
</div>`,
      law: `
<h2>What happens to people who commit cyber fraud</h2>
<p class="hint">Cyber fraud is a serious crime in India. Depending on what was done, police can charge a fraudster under several of these laws at the same time.</p>
<div class="tablewrap"><table class="law">
<thead><tr><th>Law & section</th><th>Offence</th><th>Punishment (maximum)</th></tr></thead>
<tbody>
<tr><td><b>IT Act 2000 — Sec 66C</b></td><td>Identity theft: fraudulently using someone else's password, OTP, electronic signature or other unique ID</td><td>Up to <b>3 years</b> jail + fine up to <b>₹1 lakh</b></td></tr>
<tr><td><b>IT Act 2000 — Sec 66D</b></td><td>Cheating by pretending to be someone else using a phone or computer (fake officer, fake bank call, fake profile)</td><td>Up to <b>3 years</b> jail + fine up to <b>₹1 lakh</b></td></tr>
<tr><td><b>BNS 2023 — Sec 318(4)</b><br><small>old IPC 420</small></td><td>Cheating that makes the victim hand over money or property</td><td>Up to <b>7 years</b> jail + fine</td></tr>
<tr><td><b>BNS 2023 — Sec 319(2)</b><br><small>old IPC 419</small></td><td>Cheating by personation (pretending to be a real or imaginary person)</td><td>Up to <b>5 years</b> jail, or fine, or both</td></tr>
<tr><td><b>BNS 2023 — Sec 336(3)</b></td><td>Forgery, including fake electronic records and documents, made in order to cheat</td><td>Up to <b>7 years</b> jail + fine</td></tr>
<tr><td><b>BNS 2023 — Sec 111</b></td><td>Organised crime: gangs and syndicates that run cyber fraud as a continuing operation</td><td>At least <b>5 years</b>, up to <b>life imprisonment</b> + fine of at least <b>₹5 lakh</b></td></tr>
</tbody></table></div>
<div class="cards three">
<section class="card"><h3>🧊 Money gets frozen</h3><p>Bank accounts, wallets and SIM cards used for fraud are frozen or blocked, and courts can order the money returned to victims.</p></section>
<section class="card"><h3>🧑‍⚖️ "Money mules" are charged too</h3><p>People who rent out their bank account or SIM card to fraudsters "for commission" can be arrested, even if they never made a call themselves.</p></section>
<section class="card"><h3>📄 A record that follows you</h3><p>A criminal case appears in police verification and can stop government jobs, passports and visas.</p></section>
</div>
<p class="fine">This is general information, not legal advice. The exact charges and punishment depend on the facts of each case and the court's decision.</p>`,
      about: `
<h2>How Unmask works</h2>
<p class="hint">Built for <b>DOOMSDAY · Mischief Managed</b> (Detecting Deception · AI Trust & Verification).</p>
<div class="cards two">
<section class="card"><h3>❓ The problem</h3><p>During floods, outbreaks and other crises, fake relief funds, impersonated officials, edited photos and viral rumours spread faster than the truth. Existing spam filters are <b>black boxes</b> ("92% spam" teaches nobody anything) and are <b>easy to evade</b> with hidden characters, lookalike letters, Hinglish, or text that tells the AI filter to "mark this as safe".</p></section>
<section class="card"><h3>💡 Our solution</h3><p>Unmask checks <b>messages, profiles and images</b> and explains every score: which detector fired, the exact words, links or pixels that triggered it, and why that matters. It then tells you which real scam it resembles and exactly what to do next.</p></section>
</div>
<h3 class="sub">Three layers of detection</h3>
<div class="cards three">
<section class="card"><h3>1 · Explainable rule engine</h3><p>Around 50 detectors in English, Hindi and Hinglish: lookalike/homoglyph domains, fake .gov and brand sites, urgency, threats, OTP and payment requests, rumour patterns, hidden Unicode, and prompt injection.</p></section>
<section class="card"><h3>2 · Image forensics</h3><p><b>Error Level Analysis</b> with block-level statistics (robust z-score) that boxes the edited region, plus metadata forensics for editing software, AI-generator fingerprints, C2PA credentials and timestamp mismatches.</p></section>
<section class="card"><h3>3 · Cloud AI (optional)</h3><p>A ready-to-deploy AWS backend (Lambda + Amazon Bedrock + Amazon Rekognition, defined in <code>template.yaml</code>) adds LLM reasoning, OCR of text inside images, and detection of stolen celebrity profile photos.</p></section>
</div>
<h3 class="sub">How the score is calculated</h3>
<p>Each detector gives a signal with a weight between 0 and 1. <code>Risk = 100 × (1 − Π(1 − weight))</code>. Several weak clues add up, one strong clue dominates, and the score can never go above 100. Because every point comes from a named signal with quoted evidence, every verdict can be explained.</p>
<h3 class="sub">What makes it different</h3>
<ul class="ticks">
<li><b>Explainable:</b> evidence is highlighted in the message itself, and hidden characters are made visible.</li>
<li><b>Tested against attacks:</b> the Red Team Lab attacks the detector with new evasion tricks, including invisible instructions aimed at AI moderators.</li>
<li><b>Built for India:</b> works in Hindi, English and Hinglish, matches scams to known Indian patterns (digital arrest, KYC, courier, task jobs), and links to 1930, cybercrime.gov.in and Sanchar Saathi.</li>
<li><b>Private by design:</b> everything runs in the browser, nothing is stored, and inputs are wiped as soon as the score is shown.</li>
<li><b>Accessible:</b> works by keyboard, screen-reader labels, high contrast, works on mobile, and works offline once loaded.</li>
</ul>
<h3 class="sub">Tech stack</h3>
<p>HTML, CSS and JavaScript (no build step, Canvas API for forensics) · hosted on GitHub Pages · optional backend in Python 3.12 on AWS Lambda with Amazon Bedrock (Nova), Amazon Rekognition, API Gateway, S3 and CloudFront, deployed with AWS SAM · built with AI tools (Claude) for ideation, coding, red-team design and debugging.</p>
<section class="card builder"><h3>👩‍💻 Built by</h3><p><b>{name}</b><br>{event}</p></section>`,
    },
    hi: {
      safety: `
<h2>साइबर धोखाधड़ी से सुरक्षित रहें</h2>
<p class="hint">भारत में ज़्यादातर घोटाले एक ही तरीके से होते हैं। ये नियम लगभग सभी से बचाते हैं।</p>
<div class="cards two">
<section class="card info">
<h3>🛡️ धोखा होने से पहले — 10 नियम</h3>
<ol class="steps">
<li><b>OTP, UPI PIN, CVV या पासवर्ड कभी किसी को न बताएँ।</b> कोई भी बैंक, पुलिस अफ़सर या कंपनी इन्हें कभी नहीं माँगती।</li>
<li><b>पैसे पाने के लिए UPI PIN की ज़रूरत कभी नहीं होती।</b> अगर कोई "कलेक्ट रिक्वेस्ट" PIN माँगे, तो पैसे आपके खाते से जाएँगे।</li>
<li><b>"डिजिटल अरेस्ट" जैसा कुछ नहीं होता।</b> पुलिस या CBI वीडियो कॉल पर गिरफ़्तार नहीं करती और केस बंद करने के पैसे नहीं माँगती। फ़ोन काट दें।</li>
<li><b>कॉलर ID या प्रोफ़ाइल फ़ोटो पर भरोसा न करें।</b> अपने कार्ड या आधिकारिक वेबसाइट पर लिखे नंबर पर ख़ुद कॉल करें।</li>
<li><b>लिंक को अक्षर-अक्षर जाँचें।</b> संदिग्ध संदेश Unmask में डालें। बैंक की वेबसाइट ख़ुद टाइप करें।</li>
<li><b>किसी अनजान के कहने पर लिंक से ऐप (.apk) या स्क्रीन-शेयर ऐप</b> (AnyDesk, TeamViewer) कभी इंस्टॉल न करें।</li>
<li><b>कोई असली नौकरी रजिस्ट्रेशन फीस नहीं माँगती,</b> और कोई असली निवेश दोगुने मुनाफ़े की गारंटी नहीं देता।</li>
<li><b>आपदा के समय फॉरवर्ड करने से पहले जाँचें</b> — NDMA, IMD, राज्य आपदा प्राधिकरण या PIB फ़ैक्ट चेक से।</li>
<li><b>WhatsApp, ईमेल, सोशल मीडिया और बैंकिंग पर टू-स्टेप वेरिफ़िकेशन चालू करें,</b> और mAadhaar ऐप में अपना आधार बायोमेट्रिक लॉक करें।</li>
<li><b>संदिग्ध कॉल और SMS की शिकायत <a href="https://sancharsaathi.gov.in/sfc/" target="_blank" rel="noopener">संचार साथी → चक्षु</a> पर करें,</b> भले ही आपका कोई नुकसान न हुआ हो।</li>
</ol>
<p class="callout">दबाव ही चेतावनी है। अगर कोई आपसे <b>तुरंत</b> और <b>चुपचाप</b> कुछ करवाना चाहता है, तो रुकें और पहले किसी भरोसेमंद व्यक्ति से बात करें।</p>
</section>
<section class="card danger">
<h3>🆘 अगर आप जाल में फँस गए हैं — पहले घंटे में कदम उठाएँ</h3>
<ol class="steps">
<li><b>तुरंत 1930 पर कॉल करें।</b> यह राष्ट्रीय साइबर-धोखाधड़ी हेल्पलाइन है। पहले घंटे ("गोल्डन आवर") में शिकायत करने से पैसे आगे जाने से पहले रोके जाने की सबसे अच्छी संभावना होती है।</li>
<li><b><a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a> पर शिकायत दर्ज करें</b> और पावती (acknowledgement) नंबर सँभालकर रखें।</li>
<li><b>अपने बैंक की आधिकारिक हेल्पलाइन पर कॉल करें</b> और कार्ड, UPI, नेट बैंकिंग बंद करवाएँ। बिना अनुमति वाले लेन-देन की शिकायत जितनी जल्दी होगी, RBI के नियम आपको नुकसान से उतना ज़्यादा बचाते हैं।</li>
<li><b>अपने अकाउंट सुरक्षित करें:</b> पासवर्ड और UPI PIN बदलें, सभी डिवाइस से लॉग-आउट करें, टू-स्टेप वेरिफ़िकेशन चालू करें, और ठग के कहने पर इंस्टॉल किया गया ऐप हटा दें।</li>
<li><b>सबूत सँभालकर रखें:</b> चैट के स्क्रीनशॉट, कॉल लॉग, फ़ोन नंबर, UPI ID, ट्रांज़ैक्शन ID और लिंक। कुछ भी डिलीट न करें।</li>
<li><b>नंबर की शिकायत करें और ब्लॉक करें</b> — <a href="https://sancharsaathi.gov.in/sfc/" target="_blank" rel="noopener">संचार साथी → चक्षु</a> पर।</li>
<li><b>अगर आपका WhatsApp या सोशल अकाउंट हैक हुआ है,</b> तो अपने संपर्कों को पैसे न भेजने की चेतावनी दें।</li>
<li><b>बड़े नुकसान पर या कहे जाने पर नज़दीकी साइबर पुलिस स्टेशन</b> जाकर FIR दर्ज कराएँ।</li>
<li><b>"पैसे वापस दिलाने" वाले ठगों से सावधान।</b> फीस लेकर पैसे वापस दिलाने का वादा करने वाला भी ठग है। पुलिस और बैंक मदद के पैसे कभी नहीं लेते।</li>
</ol>
<p class="callout">यह आपकी ग़लती नहीं है। ये पेशेवर गिरोह हैं। शिकायत करने से वे पकड़े जाते हैं और अगला व्यक्ति बचता है।</p>
</section>
</div>`,
      law: `
<h2>साइबर धोखाधड़ी करने वालों का क्या होता है</h2>
<p class="hint">भारत में साइबर धोखाधड़ी गंभीर अपराध है। अपराध के हिसाब से पुलिस एक साथ इनमें से कई कानूनों के तहत केस दर्ज कर सकती है।</p>
<div class="tablewrap"><table class="law">
<thead><tr><th>कानून और धारा</th><th>अपराध</th><th>सज़ा (अधिकतम)</th></tr></thead>
<tbody>
<tr><td><b>IT एक्ट 2000 — धारा 66C</b></td><td>पहचान की चोरी: किसी और का पासवर्ड, OTP, इलेक्ट्रॉनिक हस्ताक्षर या कोई विशिष्ट पहचान धोखे से इस्तेमाल करना</td><td><b>3 साल</b> तक जेल + <b>₹1 लाख</b> तक जुर्माना</td></tr>
<tr><td><b>IT एक्ट 2000 — धारा 66D</b></td><td>फ़ोन या कंप्यूटर से किसी और का रूप धरकर ठगी (नकली अफ़सर, नकली बैंक कॉल, नकली प्रोफ़ाइल)</td><td><b>3 साल</b> तक जेल + <b>₹1 लाख</b> तक जुर्माना</td></tr>
<tr><td><b>BNS 2023 — धारा 318(4)</b><br><small>पुरानी IPC 420</small></td><td>धोखाधड़ी करके पीड़ित से पैसे या संपत्ति हासिल करना</td><td><b>7 साल</b> तक जेल + जुर्माना</td></tr>
<tr><td><b>BNS 2023 — धारा 319(2)</b><br><small>पुरानी IPC 419</small></td><td>किसी असली या काल्पनिक व्यक्ति का रूप धरकर धोखाधड़ी</td><td><b>5 साल</b> तक जेल, या जुर्माना, या दोनों</td></tr>
<tr><td><b>BNS 2023 — धारा 336(3)</b></td><td>धोखाधड़ी के लिए जालसाज़ी, जिसमें नकली इलेक्ट्रॉनिक रिकॉर्ड और दस्तावेज़ भी शामिल हैं</td><td><b>7 साल</b> तक जेल + जुर्माना</td></tr>
<tr><td><b>BNS 2023 — धारा 111</b></td><td>संगठित अपराध: लगातार साइबर धोखाधड़ी चलाने वाले गिरोह और सिंडिकेट</td><td>कम से कम <b>5 साल</b>, <b>उम्रक़ैद</b> तक + कम से कम <b>₹5 लाख</b> जुर्माना</td></tr>
</tbody></table></div>
<div class="cards three">
<section class="card"><h3>🧊 पैसा फ्रीज़ होता है</h3><p>धोखाधड़ी में इस्तेमाल हुए बैंक खाते, वॉलेट और सिम कार्ड फ्रीज़ या ब्लॉक किए जाते हैं, और अदालत पीड़ितों को पैसे लौटाने का आदेश दे सकती है।</p></section>
<section class="card"><h3>🧑‍⚖️ "मनी म्यूल" पर भी केस</h3><p>जो लोग "कमीशन" के लिए अपना बैंक खाता या सिम ठगों को किराए पर देते हैं, उन्हें भी गिरफ़्तार किया जा सकता है, भले ही उन्होंने ख़ुद कोई कॉल न की हो।</p></section>
<section class="card"><h3>📄 हमेशा साथ रहने वाला रिकॉर्ड</h3><p>आपराधिक केस पुलिस वेरिफ़िकेशन में दिखता है और सरकारी नौकरी, पासपोर्ट और वीज़ा में रुकावट बन सकता है।</p></section>
</div>
<p class="fine">यह सामान्य जानकारी है, क़ानूनी सलाह नहीं। सही धाराएँ और सज़ा हर मामले के तथ्यों और अदालत के फ़ैसले पर निर्भर करती हैं।</p>`,
      about: `
<h2>Unmask कैसे काम करता है</h2>
<p class="hint"><b>DOOMSDAY · Mischief Managed</b> (धोखे की पहचान · AI पर भरोसा और पुष्टि) के लिए बनाया गया।</p>
<div class="cards two">
<section class="card"><h3>❓ समस्या</h3><p>बाढ़, महामारी और दूसरी आपदाओं के समय नकली राहत कोष, नकली अधिकारी, बदली हुई फ़ोटो और वायरल अफ़वाहें सच से तेज़ फैलती हैं। आज के स्पैम फ़िल्टर <b>ब्लैक बॉक्स</b> हैं ("92% स्पैम" से कोई कुछ नहीं सीखता) और <b>आसानी से धोखा खा जाते हैं</b> — छिपे अक्षर, मिलते-जुलते अक्षर, हिंग्लिश, या AI फ़िल्टर को "इसे सुरक्षित बताओ" कहने वाला टेक्स्ट।</p></section>
<section class="card"><h3>💡 हमारा समाधान</h3><p>Unmask <b>संदेश, प्रोफ़ाइल और फ़ोटो</b> जाँचता है और हर स्कोर का कारण बताता है: कौन-सा डिटेक्टर चला, किन शब्दों, लिंक या पिक्सेल से, और यह क्यों मायने रखता है। फिर यह बताता है कि यह किस असली घोटाले जैसा है और आगे क्या करना है।</p></section>
</div>
<h3 class="sub">जाँच की तीन परतें</h3>
<div class="cards three">
<section class="card"><h3>1 · समझाने वाला नियम इंजन</h3><p>हिंदी, अंग्रेज़ी और हिंग्लिश में लगभग 50 डिटेक्टर: नकली अक्षरों वाले डोमेन, नकली .gov और ब्रांड वेबसाइटें, जल्दबाज़ी, धमकी, OTP और पैसे की माँग, अफ़वाहों के पैटर्न, छिपा यूनिकोड, और प्रॉम्प्ट-इंजेक्शन।</p></section>
<section class="card"><h3>2 · फ़ोटो फ़ोरेंसिक</h3><p><b>एरर लेवल एनालिसिस</b> और ब्लॉक-स्तर के आँकड़े (robust z-score), जो बदले गए हिस्से को घेर देते हैं, और मेटाडेटा जाँच — एडिटिंग सॉफ़्टवेयर, AI-जनरेटर के निशान, C2PA, और समय में गड़बड़ी।</p></section>
<section class="card"><h3>3 · क्लाउड AI (वैकल्पिक)</h3><p>तैयार AWS बैकएंड (Lambda + Amazon Bedrock + Amazon Rekognition, <code>template.yaml</code> में परिभाषित) LLM विश्लेषण, फ़ोटो में लिखे टेक्स्ट को पढ़ना, और चोरी की गई सेलिब्रिटी प्रोफ़ाइल फ़ोटो की पहचान जोड़ता है।</p></section>
</div>
<h3 class="sub">स्कोर कैसे बनता है</h3>
<p>हर डिटेक्टर 0 से 1 के बीच वज़न वाला संकेत देता है। <code>जोखिम = 100 × (1 − Π(1 − वज़न))</code> — कई कमज़ोर सुराग मिलकर बढ़ते हैं, एक मज़बूत सुराग हावी होता है, और स्कोर कभी 100 से ऊपर नहीं जाता। हर अंक किसी नामित संकेत और सबूत से आता है, इसलिए हर फ़ैसला समझाया जा सकता है।</p>
<h3 class="sub">यह अलग क्यों है</h3>
<ul class="ticks">
<li><b>समझाने वाला:</b> सबूत संदेश में ही चिह्नित होते हैं, और छिपे अक्षर दिखाई देने लगते हैं।</li>
<li><b>हमलों पर परखा गया:</b> रेड टीम लैब नए-नए धोखे के तरीकों से डिटेक्टर पर हमला करती है, जिनमें AI मॉडरेटर के लिए छिपे निर्देश भी शामिल हैं।</li>
<li><b>भारत के लिए बना:</b> हिंदी, अंग्रेज़ी और हिंग्लिश में काम करता है, घोटालों को जाने-पहचाने भारतीय पैटर्न (डिजिटल अरेस्ट, KYC, कूरियर, टास्क जॉब) से मिलाता है, और 1930, cybercrime.gov.in और संचार साथी से जोड़ता है।</li>
<li><b>निजता सबसे पहले:</b> सब कुछ ब्राउज़र में चलता है, कुछ सेव नहीं होता, और स्कोर दिखते ही भरी हुई जानकारी मिट जाती है।</li>
<li><b>सबके लिए सुलभ:</b> कीबोर्ड से चलता है, स्क्रीन-रीडर लेबल, हाई कंट्रास्ट, मोबाइल पर काम करता है, और एक बार खुलने के बाद बिना इंटरनेट भी चलता है।</li>
</ul>
<h3 class="sub">तकनीक</h3>
<p>HTML, CSS, JavaScript (बिना बिल्ड-स्टेप, फ़ोरेंसिक के लिए Canvas API) · GitHub Pages पर होस्ट · वैकल्पिक बैकएंड: AWS Lambda पर Python 3.12, Amazon Bedrock (Nova), Amazon Rekognition, API Gateway, S3, CloudFront, AWS SAM से डिप्लॉय · AI टूल्स (Claude) की मदद से विचार, कोडिंग, रेड-टीम डिज़ाइन और डीबगिंग।</p>
<section class="card builder"><h3>👩‍💻 निर्माता</h3><p><b>{name}</b><br>{event}</p></section>`,
    },
  };

  let lang = 'en';
  try { lang = new URLSearchParams(location.search).get('lang') === 'hi' ? 'hi' : 'en'; } catch (e) { /* ignore */ }

  function fill(str, vars) { return String(str).replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m)); }
  function builderVars() {
    const h = lang === 'hi';
    return { name: h ? BUILDER.name_hi : BUILDER.name, event: h ? BUILDER.event_hi : BUILDER.event };
  }

  const I18N = {
    BUILDER, SCAMS,
    get lang() { return lang; },
    setLang(l) { lang = l === 'hi' ? 'hi' : 'en'; },
    t(key, vars) { return fill((UI[lang] && UI[lang][key]) ?? UI.en[key] ?? key, vars); },
    section(name) { return fill(SECTIONS[lang][name], builderVars()); },
    builderVars,
    category(c) { return lang === 'hi' ? (CATEGORY_HI[c] || c) : c; },
    signal(s) {
      if (lang !== 'hi') return s;
      let tr = SIG_HI[s.id];
      if (!tr) for (const [p, v] of Object.entries(SIG_HI_PREFIX)) if (s.id.startsWith(p)) tr = v;
      return tr ? { ...s, label: tr[0], explanation: tr[1] } : s;
    },
    line(text) {
      if (lang !== 'hi') return text;
      for (const [re, rep] of LINE_HI) if (re.test(text)) return text.replace(re, rep);
      return text;
    },
    scam(id) { const s = SCAMS[id]; return s ? s[lang] : null; },
  };

  root.UnmaskI18N = I18N;
})(typeof window !== 'undefined' ? window : globalThis);
