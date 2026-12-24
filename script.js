/* S.B Coaching Centre - demo page
   Everything the owner may want to change sits in CONFIG. */

var CONFIG = {
  centre: {
    name: "S.B Coaching Centre",
    address: "Govindapura Main Road, Rashad Nagar, Govindapura, Nagavara, Bengaluru 560045",
    phone: "+91 96115 29511",
    waNumber: "919611529511",
    rating: "5.0",
    reviews: 335,
    hours: "Mon to Sat, 6:00 am to 9:00 pm",   /* example figure, replaced with the centre\u2019s real hours */
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=S.B+Coaching+Centre+Govindapura+Main+Road+Nagavara+Bengaluru+560045"
  },
  admissions: {
    year: "2027-28",
    seatsLeft: 6               /* example figure; null hides it as a placeholder */
  },
  courses: [
    { id: "sslc", name: "SSLC", fee: "\u20b918,000/yr", timing: "6-8 am, Mon-Sat", result: "94% above 80 in 2026" },
    { id: "puc",  name: "PUC",  fee: "\u20b924,000/yr", timing: "7-9 am, Mon-Sat", result: "90% above 80 in 2026" },
    { id: "neet", name: "NEET", fee: "\u20b945,000/yr", timing: "4-7 pm, Mon-Sat", result: "14 qualified in 2026" },
    { id: "jee",  name: "JEE",  fee: "\u20b945,000/yr", timing: "4-7 pm, Mon-Sat", result: "11 cleared Main 2026" },
    { id: "cet",  name: "CET",  fee: "\u20b930,000/yr", timing: "5-7 pm, Mon-Sat", result: "22 ranked under 10,000" }
  ],
  assistant: {
    endpoint: "https://api.groq.com/openai/v1/chat/completions",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "openai/gpt-oss-20b"]
  }
};

var I18N = {};

I18N.en = {
  sub: "Nagavara \u00b7 Bengaluru 560045",
  call: "Call",
  preview: "Example figures: every fee, batch timing, result, seat count and office hour on this page is a sample, replaced with the centre\u2019s real numbers in front of you.",
  eyebrow: "Admissions open \u00b7 2027\u201328",
  heroTitle: "Free demo class before you join",
  heroLede: "Coaching for SSLC, PUC, NEET, JEE and CET in Nagavara. Sit in one class free, meet the teacher, then decide.",
  heroCta: "Book a free demo class",
  heroNote: "30 seconds. Opens WhatsApp with your details already filled in.",
  reviews: "335 Google reviews",
  coursesTitle: "Courses",
  coursesNote: "These are sample figures. The centre’s real fees, batch timings and results replace them.",
  fee: "Fees",
  batch: "Batch timings",
  result: "Results",
  tbc: "To be confirmed",
  stripHead: "2027\u201328 admissions are open",
  stripSeats: "Seats remaining in each batch: ",
  answersTitle: "Five questions parents ask",
  q_fees: "Fees",
  q_timings: "Timings",
  q_syllabus: "Syllabus",
  q_results: "Results",
  q_demo: "Demo class",
  chatTitle: "Ask the centre",
  chatNote: "Answers come from the centre\u2019s own fees and batch timings. If it does not know, it says so and asks the office.",
  chatPlaceholder: "Type your question",
  chatSend: "Send",
  chatNoKey: "The assistant needs a key. Add it in Settings below.",
  chatThinking: "Checking the centre\u2019s details\u2026",
  chatError: "Could not reach the assistant just now. Please call the centre.",
  chatBook: "Book a free demo class",
  waTitle: "Later: what the centre would send on WhatsApp",
  waNote: "Not built yet. This is a preview of the paid add-on. Numbers in brackets are examples.",
  waParentSub: "to the parent \u00b7 every evening",
  waOwnerName: "Weekly summary",
  waOwnerSub: "to the owner \u00b7 every Monday",
  formTitle: "Book a free demo class",
  formNote: "Fill this in and press the button. It opens WhatsApp to the centre with your details typed out.",
  lblName: "Student name",
  phName: "Full name",
  lblCourse: "Class or course",
  phCourse: "Choose one",
  lblPhone: "Parent\u2019s phone number",
  phPhone: "10 digit mobile number",
  lblSlot: "Preferred batch time",
  slotMorning: "Morning",
  slotAfternoon: "Afternoon",
  slotEvening: "Evening",
  slotAny: "Not sure \u2014 please suggest",
  formCta: "Send on WhatsApp",
  formErr: "Please fill the student name, class and a 10 digit mobile number.",
  formOk: "Opening WhatsApp. If nothing opens, call +91 96115 29511.",
  contactTitle: "Visit the centre",
  contactPhone: "Phone and WhatsApp:",
  contactHours: "Office hours:",
  maps: "Open in Maps",
  settings: "Settings",
  setTitle: "Settings",
  setNote: "Paste your Groq API key once. It is kept only in this browser on this phone and is never put in the page code.",
  setSave: "Save key",
  setClear: "Remove key",
  setClose: "Close",
  keySaved: "Key saved on this phone.",
  keyRemoved: "Key removed.",
  ownerTitle: "Enquiries received",
  ownerNote: "Demo requests sent from this phone. Stored in this browser only.",
  ownerClear: "Clear list",
  ownerEmpty: "No enquiries yet.",
  footNote: "Rating, review count and address are as shown on the centre’s Google listing. Every fee, batch timing, result, seat count and office hour here is a sample, replaced with the centre’s real numbers.",
};

I18N.hi = {
  sub: "नागवारा · बेंगलुरु 560045",
  call: "कॉल",
  preview: "नमूना आंकड़े: इस पेज पर हर फीस, बैच टाइमिंग, रिजल्ट, सीट संख्या और ऑफिस समय नमूना है। सेंटर के सामने ये आपके असली आंकड़ों से बदल दिये जाते हैं।",
  eyebrow: "एडमिशन खुले हैं · 2027–28",
  heroTitle: "दाखिले से पहले एक फ्री डेमो क्लास",
  heroLede: "नागवारा में SSLC, PUC, NEET, JEE और CET की कोचिंग। एक क्लास फ्री बैठिए, टीचर से मिलिए, फिर तय कीजिए।",
  heroCta: "फ्री डेमो क्लास बुक करें",
  heroNote: "30 सेकंड। WhatsApp खुलेगा, आपकी डिटेल पहले से भरी होगी।",
  reviews: "335 Google रिव्यू",
  coursesTitle: "कोर्स",
  coursesNote: "ये नमूना आंकड़े हैं। सेंटर की असली फीस, बैच टाइमिंग और रिजल्ट इन्हें बदल देते हैं।",
  fee: "फीस",
  batch: "बैच टाइमिंग",
  result: "रिजल्ट",
  tbc: "पुष्टि होना बाकी",
  stripHead: "2027–28 एडमिशन खुले हैं",
  stripSeats: "हर बैच में बची सीटें: ",
  answersTitle: "माता-पिता के पाँच सवाल",
  q_fees: "फीस",
  q_timings: "टाइमिंग",
  q_syllabus: "सिलेबस",
  q_results: "रिजल्ट",
  q_demo: "डेमो क्लास",
  chatTitle: "सेंटर से पूछें",
  chatNote: "जवाब सेंटर की अपनी फीस और बैच टाइमिंग से आते हैं। जो पता नहीं, वह साफ़ बोलकर ऑफिस से पूछने को कहता है।",
  chatPlaceholder: "अपना सवाल लिखें",
  chatSend: "भेजें",
  chatNoKey: "असिस्टेंट के लिए की चाहिए। नीचे Settings में डालें।",
  chatThinking: "सेंटर की डिटेल देख रहे हैं…",
  chatError: "अभी असिस्टेंट से बात नहीं हो पाई। सेंटर पर कॉल करें।",
  chatBook: "फ्री डेमो क्लास बुक करें",
  waTitle: "आगे: सेंटर WhatsApp पर क्या भेजेगा",
  waNote: "अभी बना नहीं है। यह पेड ऐड-ऑन का प्रीव्यू है। ब्रैकेट में दिए नंबर उदाहरण हैं।",
  waParentSub: "माता-पिता को · हर शाम",
  waOwnerName: "साप्ताहिक सारांश",
  waOwnerSub: "मालिक को · हर सोमवार",
  formTitle: "फ्री डेमो क्लास बुक करें",
  formNote: "नीचे भरकर बटन दबाएँ। सेंटर के WhatsApp पर आपकी डिटेल लिखी हुई खुलेगी।",
  lblName: "छात्र का नाम",
  phName: "पूरा नाम",
  lblCourse: "क्लास या कोर्स",
  phCourse: "एक चुनें",
  lblPhone: "माता-पिता का फोन नंबर",
  phPhone: "10 अंकों का मोबाइल नंबर",
  lblSlot: "पसंदीदा बैच समय",
  slotMorning: "सुबह",
  slotAfternoon: "दोपहर",
  slotEvening: "शाम",
  slotAny: "तय नहीं — आप बताइए",
  formCta: "WhatsApp पर भेजें",
  formErr: "छात्र का नाम, क्लास और 10 अंकों का मोबाइल नंबर भरें।",
  formOk: "WhatsApp खुल रहा है। न खुले तो +91 96115 29511 पर कॉल करें।",
  contactTitle: "सेंटर पर आएँ",
  contactPhone: "फोन और WhatsApp:",
  contactHours: "ऑफिस समय:",
  maps: "Maps में खोलें",
  settings: "सेटिंग्स",
  setTitle: "सेटिंग्स",
  setNote: "अपनी Groq API की एक बार डालें। यह सिर्फ़ इस फोन के ब्राउज़र में रहती है, पेज के कोड में कभी नहीं जाती।",
  setSave: "की सेव करें",
  setClear: "की हटाएँ",
  setClose: "बंद करें",
  keySaved: "की इस फोन पर सेव हो गई।",
  keyRemoved: "की हट गई।",
  ownerTitle: "आई हुई इंक्वायरी",
  ownerNote: "इस फोन से भेजे गए डेमो रिक्वेस्ट। सिर्फ़ इस ब्राउज़र में सेव।",
  ownerClear: "लिस्ट साफ़ करें",
  ownerEmpty: "अभी कोई इंक्वायरी नहीं।",
  footNote: "रेटिंग, रिव्यू संख्या और पता सेंटर की Google लिस्टिंग जैसा है। यहाँ की हर फीस, बैच टाइमिंग, रिजल्ट, सीट संख्या और ऑफिस समय नमूना है, जिसे सेंटर के असली आंकड़े बदलते हैं।",
  ans_fees: "फीस हर कोर्स और बैच के लिए अलग होती है। अपनी क्लास की सही फीस सेंटर पर पूछें, और यह भी पूछें कि किश्तों में जमा हो सकती है या नहीं।",
  ans_timings: "हर क्लास का बैच समय अलग होता है। सेंटर पर पूछें कि आपकी क्लास का अभी कौन सा बैच चल रहा है, और सुबह या शाम का बैच खाली है या नहीं।",
  ans_syllabus: "सेंटर पर पूछें कि बैच में अब तक कौन से चैप्टर हो चुके हैं और परीक्षा से पहले क्या पूरा होगा।",
  ans_results: "अपनी क्लास के पिछले साल के रिजल्ट सेंटर पर पूछें। यहाँ रिजल्ट इसलिए नहीं लिखे कि वे अभी पक्के नहीं हैं।",
  ans_demo: "एक डेमो क्लास फ्री है। नीचे फॉर्म भरें, वह सेंटर के WhatsApp पर खुलेगा, और वे आपसे दिन और समय पक्का करेंगे।",
  wa_parent: "नमस्ते।\nआपका बच्चा आज की क्लास में आया था (बुधवार, 24 दिसंबर)।\nक्लास में पढ़ाया: द्विघात समीकरण, एक्सरसाइज 4.2।\nअगली फीस किश्त: ₹[रकम], [तारीख] तक।\nकोई सवाल हो तो यहीं जवाब दें।\n— S.B Coaching Centre",
  wa_owner: "सोमवार सारांश — 22 दिसंबर वाला हफ्ता\nलगातार 3 दिन नदारद: [2 छात्र]\nइस महीने बाकी फीस: ₹[रकम]\nअभी तक नहीं दी: [3 नाम]\nशाम के बैच में बची सीटें: [संख्या]"
};

I18N.kn = {
  sub: "ನಾಗವಾರ · ಬೆಂಗಳೂರು 560045",
  call: "ಕರೆ",
  preview: "ಮಾದರಿ ಅಂಕಿಗಳು: ಈ ಪುಟದಲ್ಲಿನ ಪ್ರತಿ ಶುಲ್ಕ, ಬ್ಯಾಚ್ ಸಮಯ, ಫಲಿತಾಂಶ, ಸೀಟು ಸಂಖ್ಯೆ ಮತ್ತು ಕಚೇರಿ ಸಮಯ ಮಾದರಿಗಳು. ಕೇಂದ್ರದ ಮುಂದೆ ಇವು ನಿಮ್ಮ ನಿಜದ ಅಂಕಿಗಳಿಂದ ಬದಲಾಗುತ್ತವೆ.",
  eyebrow: "ಪ್ರವೇಶ ಆರಂಭ · 2027–28",
  heroTitle: "ಸೇರುವ ಮೊದಲು ಒಂದು ಉಚಿತ ಡೆಮೊ ತರಗತಿ",
  heroLede: "ನಾಗವಾರದಲ್ಲಿ SSLC, PUC, NEET, JEE ಮತ್ತು CET ತರಗತಿಗಳು. ಒಂದು ತರಗತಿ ಉಚಿತವಾಗಿ ಕೂತು, ಶಿಕ್ಷಕರನ್ನು ಭೇಟಿಯಾಗಿ, ಆಮೇಲೆ ನಿರ್ಧರಿಸಿ.",
  heroCta: "ಉಚಿತ ಡೆಮೊ ತರಗತಿ ಬುಕ್ ಮಾಡಿ",
  heroNote: "30 ಸೆಕೆಂಡ್. WhatsApp ತೆರೆಯುತ್ತದೆ, ನಿಮ್ಮ ವಿವರ ಈಗಾಗಲೇ ತುಂಬಿರುತ್ತದೆ.",
  reviews: "335 Google ವಿಮರ್ಶೆಗಳು",
  coursesTitle: "ಕೋರ್ಸ್‌ಗಳು",
  coursesNote: "ಇವು ಮಾದರಿ ಅಂಕಿಗಳು. ಕೇಂದ್ರದ ನಿಜದ ಶುಲ್ಕ, ಬ್ಯಾಚ್ ಸಮಯ ಮತ್ತು ಫಲಿತಾಂಶ ಇವುಗಳ ಜಾಗದಲ್ಲಿ ಬರುತ್ತವೆ.",
  fee: "ಶುಲ್ಕ",
  batch: "ಬ್ಯಾಚ್ ಸಮಯ",
  result: "ಫಲಿತಾಂಶ",
  tbc: "ಖಚಿತಪಡಿಸಬೇಕು",
  stripHead: "2027–28 ಪ್ರವೇಶ ಆರಂಭವಾಗಿದೆ",
  stripSeats: "ಪ್ರತಿ ಬ್ಯಾಚ್‌ನಲ್ಲಿ ಉಳಿದ ಸೀಟು: ",
  answersTitle: "ಪೋಷಕರು ಕೇಳುವ ಐದು ಪ್ರಶ್ನೆಗಳು",
  q_fees: "ಶುಲ್ಕ",
  q_timings: "ಸಮಯ",
  q_syllabus: "ಪಠ್ಯಕ್ರಮ",
  q_results: "ಫಲಿತಾಂಶ",
  q_demo: "ಡೆಮೊ ತರಗತಿ",
  chatTitle: "ಕೇಂದ್ರವನ್ನು ಕೇಳಿ",
  chatNote: "ಉತ್ತರಗಳು ಕೇಂದ್ರದದೇ ಶುಲ್ಕ ಮತ್ತು ಬ್ಯಾಚ್ ಸಮಯದಿಂದ ಬರುತ್ತವೆ. ಗೊತ್ತಿಲ್ಲದಿದ್ದರೆ ಹಾಗೆ ಹೇಳಿ ಕಚೇರಿಯನ್ನು ಕೇಳುತ್ತದೆ.",
  chatPlaceholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ",
  chatSend: "ಕಳುಹಿಸು",
  chatNoKey: "ಸಹಾಯಕನಿಗೆ ಕೀ ಬೇಕು. ಕೆಳಗೆ Settings ನಲ್ಲಿ ಹಾಕಿ.",
  chatThinking: "ಕೇಂದ್ರದ ವಿವರ ನೋಡುತ್ತಿದ್ದೇವೆ…",
  chatError: "ಈಗ ಸಹಾಯಕನೊಂದಿಗೆ ಮಾತು ಆಗಲಿಲ್ಲ. ಕೇಂದ್ರಕ್ಕೆ ಕರೆ ಮಾಡಿ.",
  chatBook: "ಉಚಿತ ಡೆಮೊ ತರಗತಿ ಬುಕ್ ಮಾಡಿ",
  waTitle: "ಮುಂದೆ: ಕೇಂದ್ರ WhatsApp ನಲ್ಲಿ ಏನು ಕಳುಹಿಸುತ್ತದೆ",
  waNote: "ಇನ್ನೂ ಮಾಡಿಲ್ಲ. ಇದು ಪೇಡ್ ಆಡ್-ಆನ್‌ನ ಪ್ರಿವ್ಯೂ. ಬ್ರ್ಯಾಕೆಟ್‌ನಲ್ಲಿರುವುದು ಉದಾಹರಣೆ.",
  waParentSub: "ಪೋಷಕರಿಗೆ · ಪ್ರತಿ ಸಂಜೆ",
  waOwnerName: "ವಾರದ ಸಾರಾಂಶ",
  waOwnerSub: "ಮಾಲೀಕರಿಗೆ · ಪ್ರತಿ ಸೋಮವಾರ",
  formTitle: "ಉಚಿತ ಡೆಮೊ ತರಗತಿ ಬುಕ್ ಮಾಡಿ",
  formNote: "ಕೆಳಗೆ ತುಂಬಿ ಬಟನ್ ಒತ್ತಿ. ಕೇಂದ್ರದ WhatsApp ನಲ್ಲಿ ನಿಮ್ಮ ವಿವರ ಬರೆದು ತೆರೆಯುತ್ತದೆ.",
  lblName: "ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು",
  phName: "ಪೂರ್ಣ ಹೆಸರು",
  lblCourse: "ತರಗತಿ ಅಥವಾ ಕೋರ್ಸ್",
  phCourse: "ಒಂದನ್ನು ಆರಿಸಿ",
  lblPhone: "ಪೋಷಕರ ಫೋನ್ ನಂಬರ್",
  phPhone: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ನಂಬರ್",
  lblSlot: "ಇಷ್ಟದ ಬ್ಯಾಚ್ ಸಮಯ",
  slotMorning: "ಬೆಳಗ್ಗೆ",
  slotAfternoon: "ಮಧ್ಯಾಹ್ನ",
  slotEvening: "ಸಂಜೆ",
  slotAny: "ಗೊತ್ತಿಲ್ಲ — ನೀವು ಹೇಳಿ",
  formCta: "WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ",
  formErr: "ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು, ತರಗತಿ ಮತ್ತು 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ನಂಬರ್ ತುಂಬಿ.",
  formOk: "WhatsApp ತೆರೆಯುತ್ತಿದೆ. ತೆರೆಯದಿದ್ದರೆ +91 96115 29511 ಗೆ ಕರೆ ಮಾಡಿ.",
  contactTitle: "ಕೇಂದ್ರಕ್ಕೆ ಬನ್ನಿ",
  contactPhone: "ಫೋನ್ ಮತ್ತು WhatsApp:",
  contactHours: "ಕಚೇರಿ ಸಮಯ:",
  maps: "Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ",
  settings: "ಸೆಟ್ಟಿಂಗ್ಸ್",
  setTitle: "ಸೆಟ್ಟಿಂಗ್ಸ್",
  setNote: "ನಿಮ್ಮ Groq API ಕೀ ಒಮ್ಮೆ ಹಾಕಿ. ಅದು ಈ ಫೋನಿನ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ, ಪುಟದ ಕೋಡ್‌ನಲ್ಲಿ ಎಂದೂ ಸೇರುವುದಿಲ್ಲ.",
  setSave: "ಕೀ ಉಳಿಸಿ",
  setClear: "ಕೀ ತೆಗೆಯಿರಿ",
  setClose: "ಮುಚ್ಚಿ",
  keySaved: "ಕೀ ಈ ಫೋನಿನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.",
  keyRemoved: "ಕೀ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.",
  ownerTitle: "ಬಂದ ವಿಚಾರಣೆಗಳು",
  ownerNote: "ಈ ಫೋನಿನಿಂದ ಕಳುಹಿಸಿದ ಡೆಮೊ ವಿನಂತಿಗಳು. ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.",
  ownerClear: "ಪಟ್ಟಿ ಖಾಲಿ ಮಾಡಿ",
  ownerEmpty: "ಇನ್ನೂ ಯಾವುದೇ ವಿಚಾರಣೆ ಇಲ್ಲ.",
  footNote: "ರೇಟಿಂಗ್, ವಿಮರ್ಶೆ ಸಂಖ್ಯೆ ಮತ್ತು ವಿಳಾಸ ಕೇಂದ್ರದ Google ಲಿಸ್ಟಿಂಗ್‌ನಂತೆ. ಇಲ್ಲಿನ ಪ್ರತಿ ಶುಲ್ಕ, ಬ್ಯಾಚ್ ಸಮಯ, ಫಲಿತಾಂಶ, ಸೀಟು ಸಂಖ್ಯೆ ಮತ್ತು ಕಚೇರಿ ಸಮಯ ಮಾದರಿ, ಕೇಂದ್ರದ ನಿಜದ ಅಂಕಿಗಳಿಂದ ಬದಲಾಗುತ್ತವೆ.",
  ans_fees: "ಶುಲ್ಕ ಪ್ರತಿ ಕೋರ್ಸ್ ಮತ್ತು ಬ್ಯಾಚ್‌ಗೆ ಬೇರೆ ಬೇರೆ ಇರುತ್ತದೆ. ನಿಮ್ಮ ತರಗತಿಯ ನಿಖರ ಶುಲ್ಕವನ್ನು ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ, ಮತ್ತು ಕಂತುಗಳಲ್ಲಿ ಕಟ್ಟಬಹುದೇ ಎಂದೂ ಕೇಳಿ.",
  ans_timings: "ಪ್ರತಿ ತರಗತಿಗೆ ಬೇರೆ ಬ್ಯಾಚ್ ಸಮಯ ಇರುತ್ತದೆ. ನಿಮ್ಮ ತರಗತಿಯ ಯಾವ ಬ್ಯಾಚ್ ಈಗ ನಡೆಯುತ್ತಿದೆ, ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಬ್ಯಾಚ್ ಖಾಲಿ ಇದೆಯೇ ಎಂದು ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ.",
  ans_syllabus: "ಬ್ಯಾಚ್‌ನಲ್ಲಿ ಇಲ್ಲಿಯವರೆಗೆ ಯಾವ ಪಾಠಗಳು ಮುಗಿದಿವೆ, ಪರೀಕ್ಷೆಯ ಮೊದಲು ಏನು ಮುಗಿಸುತ್ತಾರೆ ಎಂದು ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ.",
  ans_results: "ನಿಮ್ಮ ತರಗತಿಯ ಕಳೆದ ವರ್ಷದ ಫಲಿತಾಂಶವನ್ನು ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ. ಖಚಿತವಲ್ಲದ ಕಾರಣ ಈ ಪುಟದಲ್ಲಿ ಫಲಿತಾಂಶ ಬರೆದಿಲ್ಲ.",
  ans_demo: "ಒಂದು ಡೆಮೊ ತರಗತಿ ಉಚಿತ. ಕೆಳಗಿನ ಫಾರ್ಮ್ ತುಂಬಿ, ಅದು ಕೇಂದ್ರದ WhatsApp ತೆರೆಯುತ್ತದೆ, ಅವರು ದಿನ ಮತ್ತು ಸಮಯ ಖಚಿತಪಡಿಸುತ್ತಾರೆ.",
  wa_parent: "ನಮಸ್ಕಾರ.\nನಿಮ್ಮ ಮಗು ಇಂದಿನ ತರಗತಿಗೆ ಬಂದಿತ್ತು (ಬುಧವಾರ, 24 ಡಿಸೆಂಬರ್).\nತರಗತಿಯಲ್ಲಿ ಕಲಿಸಿದ್ದು: ವರ್ಗ ಸಮೀಕರಣಗಳು, ವ್ಯಾಯಾಮ 4.2.\nಮುಂದಿನ ಶುಲ್ಕ ಕಂತು: ₹[ಮೊತ್ತ], [ದಿನಾಂಕ] ಒಳಗೆ.\nಏನಾದರೂ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ಇಲ್ಲಿಯೇ ಉತ್ತರಿಸಿ.\n— S.B Coaching Centre",
  wa_owner: "ಸೋಮವಾರದ ಸಾರಾಂಶ — 22 ಡಿಸೆಂಬರ್ ವಾರ\nಸತತ 3 ದಿನ ಗೈರು: [2 ವಿದ್ಯಾರ್ಥಿಗಳು]\nಈ ತಿಂಗಳು ಬಾಕಿ ಶುಲ್ಕ: ₹[ಮೊತ್ತ]\nಇನ್ನೂ ಕಟ್ಟಿಲ್ಲ: [3 ಹೆಸರು]\nಸಂಜೆ ಬ್ಯಾಚ್‌ನಲ್ಲಿ ಉಳಿದ ಸೀಟು: [ಸಂಖ್ಯೆ]"
};

I18N.en.ans_fees = "Fee is different for each course and batch. Ask at the centre for the exact amount for your class, and ask whether it can be paid in instalments.";
I18N.en.ans_timings = "Every class has its own batch timing. Ask at the centre which batch is running for your class right now, and whether a morning or evening batch is free.";
I18N.en.ans_syllabus = "Ask at the centre which chapters the batch has finished so far, and what will be covered before the exam.";
I18N.en.ans_results = "Ask at the centre for last year's results for your class. They are not printed here because they have not been confirmed.";
I18N.en.ans_demo = "One demo class is free. Fill the form below, it opens WhatsApp to the centre, and they confirm the day and time with you.";
I18N.en.wa_parent = "Good evening.\nYour child attended today's class (Wed, 24 Dec).\nCovered in class: quadratic equations, exercise 4.2.\nNext fee instalment: \u20b9[amount], due [date].\nAny doubt, reply here.\n\u2014 S.B Coaching Centre";
I18N.en.wa_owner = "Monday summary \u2014 week of 22 Dec\nAbsent 3 days in a row: [2 students]\nFees outstanding this month: \u20b9[amount]\nNot paid yet: [3 names]\nSeats left in the evening batch: [number]";

var lang = "en";
var currentQ = "fees";
var KEY_STORE = "sb_groq_key";
var ENQ_STORE = "sb_enquiries";

function t(k) {
  var pack = I18N[lang] || I18N.en;
  return pack[k] !== undefined ? pack[k] : I18N.en[k];
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function ph(text) {
  return '<span class="ph">' + esc(text) + "</span>";
}

function applyText() {
  var nodes = document.querySelectorAll("[data-i18n]");
  for (var i = 0; i < nodes.length; i++) {
    var key = nodes[i].getAttribute("data-i18n");
    if (I18N[lang][key] !== undefined) nodes[i].textContent = t(key);
  }
  var phs = document.querySelectorAll("[data-i18n-ph]");
  for (var j = 0; j < phs.length; j++) {
    phs[j].setAttribute("placeholder", t(phs[j].getAttribute("data-i18n-ph")));
  }
}

function renderCourses() {
  var box = document.getElementById("courseList");
  var html = "";
  for (var i = 0; i < CONFIG.courses.length; i++) {
    var c = CONFIG.courses[i];
    html += '<article class="card"><h4>' + esc(c.name) + "</h4><dl>"
      + "<dt>" + esc(t("fee")) + "</dt><dd>" + (c.fee ? esc(c.fee) : ph(t("tbc"))) + "</dd>"
      + "<dt>" + esc(t("batch")) + "</dt><dd>" + (c.timing ? esc(c.timing) : ph(t("tbc"))) + "</dd>"
      + "<dt>" + esc(t("result")) + "</dt><dd>" + (c.result ? esc(c.result) : ph(t("tbc"))) + "</dd>"
      + "</dl></article>";
  }
  box.innerHTML = html;
}

function renderCentre() {
  document.getElementById("heroEyebrow").textContent = t("eyebrow");
  document.getElementById("ratingValue").textContent = CONFIG.centre.rating;
  document.getElementById("reviewCount").textContent = t("reviews");
  document.getElementById("addressLine").textContent = CONFIG.centre.address;
  document.getElementById("contactAddress").innerHTML = esc(CONFIG.centre.address).replace(/, /g, ",<br>");
  document.getElementById("hoursValue").innerHTML = CONFIG.centre.hours ? esc(CONFIG.centre.hours) : ph(t("tbc"));
  document.getElementById("mapsLink").href = CONFIG.centre.mapsUrl;
  document.getElementById("stripHead").textContent = t("stripHead");
  document.getElementById("stripSeats").innerHTML = esc(t("stripSeats"))
    + (CONFIG.admissions.seatsLeft === null || CONFIG.admissions.seatsLeft === undefined
        ? ph(t("tbc")) : '<strong>' + esc(CONFIG.admissions.seatsLeft) + "</strong>");
  document.getElementById("waOwner").textContent = t("wa_owner");
  document.getElementById("waParent").textContent = t("wa_parent");
}

function renderAnswer() {
  document.getElementById("answerBox").textContent = t("ans_" + currentQ);
}

function renderSelects() {
  var c = document.getElementById("course");
  var opts = '<option value="">' + esc(t("phCourse")) + "</option>";
  for (var i = 0; i < CONFIG.courses.length; i++) {
    opts += '<option value="' + esc(CONFIG.courses[i].name) + '">' + esc(CONFIG.courses[i].name) + "</option>";
  }
  opts += '<option value="Not sure yet">' + esc(t("slotAny")) + "</option>";
  var keepC = c.value;
  c.innerHTML = opts;
  if (keepC) c.value = keepC;

  var s = document.getElementById("slot");
  var so = '<option value="' + esc(t("slotMorning")) + '">' + esc(t("slotMorning")) + "</option>"
    + '<option value="' + esc(t("slotAfternoon")) + '">' + esc(t("slotAfternoon")) + "</option>"
    + '<option value="' + esc(t("slotEvening")) + '">' + esc(t("slotEvening")) + "</option>"
    + '<option value="' + esc(t("slotAny")) + '">' + esc(t("slotAny")) + "</option>";
  var keepS = s.value;
  s.innerHTML = so;
  if (keepS) s.value = keepS;
}

function paintTabs() {
  var qs = document.querySelectorAll("#qTabs .tab");
  for (var i = 0; i < qs.length; i++) {
    qs[i].className = qs[i].getAttribute("data-q") === currentQ ? "tab on" : "tab";
    qs[i].textContent = t("q_" + qs[i].getAttribute("data-q"));
  }
  var ls = document.querySelectorAll("#langTabs .lang, #waLangs .lang");
  for (var j = 0; j < ls.length; j++) {
    var code = ls[j].getAttribute("data-lang") || ls[j].getAttribute("data-wa");
    ls[j].className = code === lang ? "lang on" : "lang";
  }
}

function setLang(code) {
  lang = code;
  document.documentElement.lang = code;
  applyText();
  renderCourses();
  renderCentre();
  renderSelects();
  renderAnswer();
  paintTabs();
  renderChatNote();
  var bb = document.getElementById("chatBookBtn");
  if (bb) bb.textContent = t("chatBook");
}

document.getElementById("qTabs").addEventListener("click", function (e) {
  var b = e.target.closest(".tab");
  if (!b) return;
  currentQ = b.getAttribute("data-q");
  paintTabs();
  renderAnswer();
});

document.getElementById("langTabs").addEventListener("click", function (e) {
  var b = e.target.closest(".lang");
  if (b) setLang(b.getAttribute("data-lang"));
});

document.getElementById("waLangs").addEventListener("click", function (e) {
  var b = e.target.closest(".lang");
  if (b) setLang(b.getAttribute("data-wa"));
});

function cleanPhone(v) {
  var d = (v || "").replace(/[^0-9]/g, "");
  if (d.length === 12 && d.slice(0, 2) === "91") d = d.slice(2);
  if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
  return d;
}

function getEnquiries() {
  try { return JSON.parse(localStorage.getItem(ENQ_STORE) || "[]"); } catch (e) { return []; }
}

function saveEnquiry(row) {
  var list = getEnquiries();
  list.unshift(row);
  if (list.length > 50) list = list.slice(0, 50);
  try { localStorage.setItem(ENQ_STORE, JSON.stringify(list)); } catch (e) {}
}

function renderOwner() {
  var box = document.getElementById("ownerList");
  var list = getEnquiries();
  if (!list.length) { box.innerHTML = '<p class="small muted">' + esc(t("ownerEmpty")) + "</p>"; return; }
  var html = "";
  for (var i = 0; i < list.length; i++) {
    var r = list[i];
    html += '<div class="enq"><strong>' + esc(r.name) + "</strong>"
      + '<span class="small muted">' + esc(r.course) + " \u00b7 " + esc(r.slot) + "</span>"
      + '<span class="small">' + esc(r.phone) + "</span>"
      + '<span class="tiny muted">' + esc(r.when) + "</span></div>";
  }
  box.innerHTML = html;
}

document.getElementById("demoForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("sname");
  var course = document.getElementById("course");
  var phone = document.getElementById("phone");
  var slot = document.getElementById("slot");
  var msg = document.getElementById("formMsg");
  var bad = false;
  msg.className = "formmsg";

  if (name.value.trim().length < 2) { name.className = "bad"; bad = true; } else { name.className = ""; }
  if (!course.value) { course.className = "bad"; bad = true; } else { course.className = ""; }
  var p = cleanPhone(phone.value);
  if (!/^[6-9][0-9]{9}$/.test(p)) { phone.className = "bad"; bad = true; } else { phone.className = ""; }

  if (bad) { msg.textContent = t("formErr"); return; }

  var when = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  saveEnquiry({ name: name.value.trim(), course: course.value, phone: p, slot: slot.value, when: when });
  renderOwner();

  var text = "Demo class request - " + CONFIG.centre.name + "\n"
    + "Student: " + name.value.trim() + "\n"
    + "Class / course: " + course.value + "\n"
    + "Parent phone: " + p + "\n"
    + "Preferred batch: " + slot.value;

  window.open("https://wa.me/" + CONFIG.centre.waNumber + "?text=" + encodeURIComponent(text), "_blank");
  msg.className = "formmsg ok";
  msg.textContent = t("formOk");
});

I18N.en.chatBadKey = "The key was not accepted. Please check it in Settings.";
I18N.hi.chatBadKey = "की स्वीकार नहीं हुई। Settings में जाँच लें।";
I18N.kn.chatBadKey = "ಕೀ ಸ್ವೀಕರಿಸಲಿಲ್ಲ. Settings ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.";

var chatHistory = [];

function getKey() {
  try { return localStorage.getItem(KEY_STORE) || ""; } catch (e) { return ""; }
}

function renderChatNote() {
  var note = document.getElementById("chatNote");
  if (!note) return;
  note.textContent = getKey() ? "" : t("chatNoKey");
  note.className = getKey() ? "chatnote" : "chatnote warn";
}

function addBubble(text, side) {
  var log = document.getElementById("chatLog");
  var p = document.createElement("p");
  p.className = "bub " + side;
  p.textContent = text;
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
  return p;
}

function systemPrompt() {
  var data = {
    centre: CONFIG.centre,
    admissions: CONFIG.admissions,
    courses: CONFIG.courses
  };
  return "You are the WhatsApp-style assistant for " + CONFIG.centre.name + ", a coaching centre in Nagavara, Bengaluru. "
    + "You answer parents in very simple words. Reply in the same language the parent used (English, Hindi or Kannada). "
    + "Answer ONLY from the DATA below. Fees, batch timings and results are empty strings when the centre has not confirmed them: "
    + "if a value is empty or the question is not covered by DATA, say clearly that you will check with the office, "
    + "and offer to book a free demo class. Never guess or invent a fee, a timing, a result, a teacher name or a seat count. "
    + "Keep answers to two or three short sentences. Do not give study or exam advice. "
    + "When the parent wants to join or visit, tell them to fill the demo form on the page and the centre will confirm the day and time.\n\n"
    + "DATA:\n" + JSON.stringify(data, null, 1);
}

function callGroq(messages) {
  var key = getKey();
  var models = CONFIG.assistant.models;
  var i = 0;
  function tryNext() {
    if (i >= models.length) return Promise.reject(new Error("no model"));
    var model = models[i++];
    return fetch(CONFIG.assistant.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
      body: JSON.stringify({ model: model, messages: messages, temperature: 0.2, max_tokens: 320 })
    }).then(function (res) {
      if (res.status === 401 || res.status === 403) {
        var e = new Error("badkey"); e.code = "badkey"; throw e;
      }
      if (!res.ok) return tryNext();
      return res.json().then(function (j) {
        var out = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
        if (!out) return tryNext();
        return out.trim();
      });
    }, function () { return tryNext(); });
  }
  return tryNext();
}

document.getElementById("chatForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var input = document.getElementById("chatInput");
  var text = input.value.trim();
  if (!text) return;
  if (!getKey()) { renderChatNote(); return; }
  input.value = "";
  addBubble(text, "in");
  var thinking = addBubble(t("chatThinking"), "out");
  chatHistory.push({ role: "user", content: text });

  var messages = [{ role: "system", content: systemPrompt() }].concat(chatHistory.slice(-8));
  callGroq(messages).then(function (reply) {
    thinking.textContent = reply;
    chatHistory.push({ role: "assistant", content: reply });
  }).catch(function (err) {
    thinking.textContent = err && err.code === "badkey" ? t("chatBadKey") : t("chatError");
  });
});

document.getElementById("openSettings").addEventListener("click", function () {
  var p = document.getElementById("settingsPanel");
  p.hidden = false;
  renderOwner();
  document.getElementById("groqKey").value = getKey();
  p.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("closeSettings").addEventListener("click", function () {
  document.getElementById("settingsPanel").hidden = true;
});

document.getElementById("saveKey").addEventListener("click", function () {
  var v = document.getElementById("groqKey").value.trim();
  var m = document.getElementById("keyMsg");
  m.className = "formmsg ok";
  if (!v) { m.className = "formmsg"; m.textContent = t("chatBadKey"); return; }
  try { localStorage.setItem(KEY_STORE, v); } catch (e) {}
  m.textContent = t("keySaved");
  renderChatNote();
});

document.getElementById("clearKey").addEventListener("click", function () {
  try { localStorage.removeItem(KEY_STORE); } catch (e) {}
  document.getElementById("groqKey").value = "";
  var m = document.getElementById("keyMsg");
  m.className = "formmsg ok";
  m.textContent = t("keyRemoved");
  renderChatNote();
});

document.getElementById("clearEnq").addEventListener("click", function () {
  try { localStorage.removeItem(ENQ_STORE); } catch (e) {}
  renderOwner();
});

(function init() {
  var box = document.querySelector("#assistant .chatbox");
  var b = document.createElement("button");
  b.type = "button";
  b.className = "btn2 bookbtn";
  b.id = "chatBookBtn";
  b.textContent = t("chatBook");
  b.addEventListener("click", function () {
    document.getElementById("demo").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(function () { document.getElementById("sname").focus(); }, 400);
  });
  box.appendChild(b);
  setLang("en");
  renderOwner();
  renderChatNote();
})();
