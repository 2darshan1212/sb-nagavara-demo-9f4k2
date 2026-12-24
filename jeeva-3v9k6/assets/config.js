/* The Jeeva International Luxury Spa. Everything the spa may change lives here. */
var CONFIG = {
  spa: {
    slug: "jeeva",
    name: "The Jeeva International Luxury Spa",
    branch: "Kammanahalli",
    address: "401/A, Kammanahalli Main Rd, above ORRA Fine Jewellery, HRBR Layout 2nd Block, Kalyan Nagar, Bengaluru 560043",
    area: "Kammanahalli, Bengaluru 560043",
    phone1: "099009 70019",
    phone1raw: "919900970019",
    phone2: "",
    phone2raw: "",
    email: "support@thejeevainternationalspa.com",
    brandSite: "thejeevainternationalspa.com",
    hours: "Open all 7 days, 10:00 am to 11:00 pm",
    contactNote: "Address, phone, email and hours are the ones The Jeeva publishes on its own site. Prices, durations and slots here are examples."
  },

  disclaimer: "Every price, duration and time slot on this site is an example. The spa confirms the real price and timing when you book.",

  heroTitle: "Booked at 11pm, confirmed at 11pm.",
  heroLede: "The Jeeva takes bookings on WhatsApp, which means someone has to be awake to answer. This is the same spa with the desk always on: instant slots, vouchers anyone can buy, and a reminder before you come.",

  /* The spa's own site advertises Thai, Swedish, deep tissue and aroma
     massages, a private jacuzzi suite and a Turkish hammam. Those are the
     services here. Prices and durations are examples. */
  groupTitles: { treat: "Single treatments", package: "Packages" },

  treatments: [
    { id: "thai", side: "treat", name: "Thai massage", time: "60 min", price: "\u20b92,500", oil: "No oil. Loose clothing provided", best: "You want to be moved and stretched rather than oiled, and you are comfortable in loose clothes." },
    { id: "swedish", side: "treat", name: "Swedish massage", time: "60 min", price: "\u20b92,800", oil: "Warm oil, long strokes", best: "A first massage, or a body that wants to be settled rather than worked on." },
    { id: "deep-tissue", side: "treat", name: "Deep tissue massage", time: "60 min", price: "\u20b93,200", oil: "Oil, slow and firm", best: "A tight band across the shoulders or lower back that has been there for weeks." },
    { id: "aroma", side: "treat", name: "Aroma massage", time: "60 min", price: "\u20b93,000", oil: "Warm oil with a chosen blend", best: "The head and shoulders are carrying the week and you want the room to do some of the work." },

    { id: "jacuzzi", side: "package", name: "Private jacuzzi suite", time: "90 min", price: "\u20b97,500", oil: "Jacuzzi, then a massage in the suite", best: "The suite is yours for the booking: the jacuzzi first, then the massage on the bed beside it, with nobody else in the room." },
    { id: "hammam", side: "package", name: "Turkish hammam", time: "75 min", price: "\u20b94,500", oil: "Steam, black soap, scrub, rinse", best: "A hot marble room, steam, a scrub with black soap, and a rinse that leaves the skin clean rather than oily." }
  ],

  quiz: {
    sides: [
      { id: "treat", label: "A single treatment", note: "Thai, Swedish, deep tissue, aroma" },
      { id: "package", label: "A package", note: "Jacuzzi suite, Turkish hammam" }
    ],
    areas: [
      { id: "neck", label: "Neck and shoulders" },
      { id: "back", label: "Lower back" },
      { id: "legs", label: "Legs and feet" },
      { id: "whole", label: "Whole body" },
      { id: "head", label: "Head" }
    ],
    feelings: [
      { id: "stiff", label: "Stiff" },
      { id: "tired", label: "Tired" },
      { id: "stressed", label: "Stressed" },
      { id: "sore", label: "Sore after exercise" }
    ],
    salonWants: [
      { id: "jacuzzi", label: "The jacuzzi suite" },
      { id: "hammam", label: "The Turkish hammam" },
      { id: "unsure", label: "Not sure yet" }
    ],
    salonTimes: [
      { id: "short", label: "About two hours" },
      { id: "hour", label: "Half a day" },
      { id: "long", label: "An evening, no rush" }
    ],
    lastVisit: [
      { id: "recent", label: "This month" },
      { id: "quarter", label: "One to three months ago" },
      { id: "long", label: "More than three months ago" },
      { id: "never", label: "Never had one" }
    ]
  },

  slots: [
    { time: "10:30 am", taken: false },
    { time: "12:00 pm", taken: true },
    { time: "1:30 pm", taken: false },
    { time: "3:00 pm", taken: true },
    { time: "5:00 pm", taken: false },
    { time: "7:00 pm", taken: false },
    { time: "9:00 pm", taken: true }
  ],

  voucherAmounts: ["\u20b92,000", "\u20b93,000", "\u20b95,000", "\u20b910,000"],

  firstVisit: {
    steps: [
      { head: "You arrive", text: "The spa is on the first floor, above ORRA Fine Jewellery. Give the desk your name. If you booked here, the request is already with them. Tea or water while you fill one short form." },
      { head: "You are shown where to change", text: "A locker, a robe and slippers for your things. For the hammam you are given a wrap and a scrub mitt; for the jacuzzi suite the changing room is inside the suite." },
      { head: "You talk first", text: "Two minutes with the therapist: where it hurts, how firm you want it, and anything they should avoid. Say it here, not halfway through." },
      { head: "The treatment", text: "Massage in a treatment room, or the suite for the jacuzzi package, or the marble room for the hammam. Speak up at any point if you want something different." },
      { head: "After", text: "Water or tea, a few minutes to sit, and the desk takes payment. No rush." }
    ],
    wear: "Anything comfortable. You get a locker, a robe and slippers, and loose clothing for the Thai massage. For the hammam, bring nothing special: the wrap and the mitt are provided.",
    oil: "Swedish, deep tissue and aroma use warm oil. Thai uses none, so you can go back out after it. The hammam finishes with a rinse, so you leave clean rather than oily.",
    early: "Come ten minutes early. A first visit takes about fifteen minutes more than the treatment itself, for the form and the room.",
    care: "If you are pregnant, have an injury, have had surgery recently, or are on medication, call the spa first and tell the therapist when you arrive. The therapist decides what is suitable. This site does not give medical advice."
  },

  deskSample: [
    { time: "12:00 pm", name: "Booked", treatment: "Jacuzzi suite", note: "Taken" },
    { time: "3:00 pm", name: "Booked", treatment: "Deep tissue", note: "Taken" },
    { time: "9:00 pm", name: "Booked", treatment: "Turkish hammam", note: "Taken" }
  ],

  facts: {
    en: {
      greeting: "Ask me about the treatments, the jacuzzi suite, the hammam, timings, or booking a slot.",
      treatments: "The spa advertises Thai, Swedish, deep tissue and aroma massages. It also has a private jacuzzi suite and a Turkish hammam, both booked as packages.",
      timings: "The spa is open all seven days, 10:00 am to 11:00 pm. Those timings are from the spa's own site; check before you come.",
      where: "It is at 401/A Kammanahalli Main Rd, above ORRA Fine Jewellery, HRBR Layout 2nd Block, Kalyan Nagar, Bengaluru 560043.",
      phone: "The spa's published number is 099009 70019.",
      book: "Book on the booking page in three steps: pick the treatment, pick a day and a slot, then your name and phone. The slot is held the moment you finish, day or night.",
      first: "Come ten minutes early. You get a locker, a robe and slippers. You talk to the therapist for two minutes before it starts.",
      gift: "Gift vouchers are on the gift page: pick an amount, write a message, and it gives you a code to send.",
      care: "If you are pregnant, injured, recovering from surgery or on medication, call the spa first and tell the therapist when you arrive. The therapist decides what is suitable.",
      fallback: "I can help with the treatments, the packages, timings, booking and gift vouchers. For anything else, call 099009 70019."
    },
    hi: {
      greeting: "ट्रीटमेंट, जकूज़ी सूट, हम्माम, समय या बुकिंग के बारे में पूछें।",
      treatments: "स्पा में थाई, स्वीडिश, डीप टिश्यू और अरोमा मसाज है। प्राइवेट जकूज़ी सूट और तुर्किश हम्माम पैकेज के रूप में बुक होते हैं।",
      timings: "स्पा सातों दिन सुबह 10 से रात 11 बजे तक खुला है। यह समय स्पा की साइट से है, आने से पहले जाँच लें।",
      where: "पता: 401/A कम्मनहल्ली मेन रोड, ORRA फाइन ज्वेलरी के ऊपर, एचआरबीआर लेआउट 2nd ब्लॉक, कल्याण नगर, बेंगलुरु 560043।",
      phone: "स्पा का प्रकाशित नंबर 099009 70019 है।",
      book: "बुकिंग पेज पर तीन कदम: ट्रीटमेंट चुनें, दिन और समय चुनें, फिर नाम और फोन। स्लॉट तुरंत रुक जाता है, रात हो या दिन।",
      first: "दस मिनट पहले आएँ। लॉकर, रोब और चप्पल मिलती है। शुरू होने से पहले दो मिनट थेरेपिस्ट से बात होती है।",
      gift: "गिफ्ट वाउचर गिफ्ट पेज पर हैं: रकम चुनें, संदेश लिखें, भेजने के लिए कोड मिल जाएगा।",
      care: "गर्भावस्था, चोट, हाल का ऑपरेशन या दवा हो तो पहले स्पा को फोन करें और थेरेपिस्ट को बताएँ। यह साइट मेडिकल सलाह नहीं देती।",
      fallback: "मैं ट्रीटमेंट, पैकेज, समय, बुकिंग और वाउचर में मदद कर सकता हूँ। बाकी के लिए 099009 70019 पर फोन करें।"
    },
    kn: {
      greeting: "ಚಿಕಿತ್ಸೆ, ಜಕೂಜಿ ಸೂಟ್, ಹಮ್ಮಾಮ್, ಸಮಯ ಅಥವಾ ಬುಕಿಂಗ್ ಬಗ್ಗೆ ಕೇಳಿ.",
      treatments: "ಸ್ಪಾದಲ್ಲಿ ಥಾಯ್, ಸ್ವೀಡಿಷ್, ಡೀಪ್ ಟಿಶ್ಯೂ ಮತ್ತು ಅರೋಮಾ ಮಸಾಜ್ ಇದೆ. ಖಾಸಗಿ ಜಕೂಜಿ ಸೂಟ್ ಮತ್ತು ಟರ್ಕಿಷ್ ಹಮ್ಮಾಮ್ ಪ್ಯಾಕೇಜ್ ಆಗಿ ಬುಕ್ ಆಗುತ್ತದೆ.",
      timings: "ಸ್ಪಾ ಎಲ್ಲಾ ಏಳು ದಿನ ಬೆಳಿಗ್ಗೆ 10 ರಿಂದ ರಾತ್ರಿ 11 ರವರೆಗೆ ತೆರೆದಿರುತ್ತದೆ. ಈ ಸಮಯ ಸ್ಪಾದ ಸೈಟ್‌ನಿಂದ, ಬರುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ.",
      where: "ವಿಳಾಸ: 401/A ಕಮ್ಮನಹಳ್ಳಿ ಮೇನ್ ರೋಡ್, ORRA ಫೈನ್ ಜ್ಯುವೆಲ್ಲರಿ ಮೇಲೆ, ಎಚ್‌ಆರ್‌ಬಿಆರ್ ಲೇಔಟ್ 2ನೇ ಬ್ಲಾಕ್, ಕಲ್ಯಾಣ ನಗರ, ಬೆಂಗಳೂರು 560043.",
      phone: "ಸ್ಪಾದ ಪ್ರಕಟಿತ ನಂಬರ್ 099009 70019.",
      book: "ಬುಕಿಂಗ್ ಪುಟದಲ್ಲಿ ಮೂರು ಹಂತ: ಚಿಕಿತ್ಸೆ ಆಯ್ಕೆ, ದಿನ ಮತ್ತು ಸಮಯ, ನಂತರ ಹೆಸರು ಮತ್ತು ಫೋನ್.",
      first: "ಹತ್ತು ನಿಮಿಷ ಮೊದಲೇ ಬನ್ನಿ. ಲಾಕರ್, ರೋಬ್ ಮತ್ತು ಚಪ್ಪಲಿ ಸಿಗುತ್ತದೆ.",
      gift: "ಗಿಫ್ಟ್ ವೌಚರ್‌ಗಳು ಗಿಫ್ಟ್ ಪುಟದಲ್ಲಿವೆ: ಮೊತ್ತ ಆಯ್ಕೆ ಮಾಡಿ, ಸಂದೇಶ ಬರೆಯಿರಿ, ಕೋಡ್ ಸಿಗುತ್ತದೆ.",
      care: "ಗರ್ಭಿಣಿ, ಗಾಯ, ಇತ್ತೀಚಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಥವಾ ಔಷಧ ಇದ್ದರೆ ಮೊದಲು ಸ್ಪಾಗೆ ಫೋನ್ ಮಾಡಿ.",
      fallback: "ಚಿಕಿತ್ಸೆ, ಪ್ಯಾಕೇಜ್, ಸಮಯ, ಬುಕಿಂಗ್ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಬೇರೆ ವಿಷಯಕ್ಕೆ 099009 70019 ಗೆ ಕರೆ ಮಾಡಿ."
    }
  }
};

/* Signature oils: choosing one changes the page's accent and nudges the suggestion. */
CONFIG.aromas = [
  { id: "oud", name: "Oud", note: "Deep and resinous", ink: "#7a5a2e", soft: "#f2e9d8", accent: "#a8813f", leans: "deep-tissue" },
  { id: "jasmine", name: "Jasmine", note: "Soft and floral", ink: "#6c4a52", soft: "#f4e8e9", accent: "#8d5f68", leans: "aroma" },
  { id: "sandalwood", name: "Sandalwood", note: "Warm and woody", ink: "#7a4a2a", soft: "#f6ebe1", accent: "#9c5f34", leans: "swedish" },
  { id: "lemongrass", name: "Lemongrass", note: "Bright and clean", ink: "#5b6b2f", soft: "#f0f2df", accent: "#6f7d33", leans: "thai" }
];

CONFIG.loyalty = {
  needed: 5,
  reward: "The sixth visit is free in this example.",
  line: "An example loyalty card: five visits, the sixth free. A sample of what the spa could run, not a current offer."
};

CONFIG.followUpLoop = [
  { when: "The day before", head: "Reminder on WhatsApp", text: "A gentle reminder of your {treatment} tomorrow at {slot} at The Jeeva International Luxury Spa. Reply here if you need to move it." },
  { when: "The evening after", head: "Review ask", text: "Thank you for coming today. If the hour helped, a short review helps the spa get found. Reply with one line and we will add it." }
];

/* What happens in each service, step by step. Taken from what the spa
   publishes about a treatment; where its own text says nothing, the step stays
   general and claims nothing. */
CONFIG.walkthroughs = {
  thai: [
    { art: "shirt", line: "You keep your clothes on. Loose clothing is provided if you came in something fitted." },
    { art: "mat", line: "It is done on a mat, not on an oiled table." },
    { art: "hand", line: "Palms and feet press along the body, slowly, with your breath." },
    { art: "legs-up", line: "Then assisted stretches, arms and legs, as far as you want to go." },
    { art: "cup", line: "It ends with water and a minute to sit before you stand up." }
  ],
  swedish: [
    { art: "lying", line: "You lie face down under a towel and tell the therapist where the week has settled." },
    { art: "oil", line: "Warm oil, and long gliding strokes from the shoulders down." },
    { art: "forearm", line: "Kneading on the tight areas, still at an even pace." },
    { art: "cup", line: "A quiet finish, water, and a few minutes before you get up." }
  ],
  "deep-tissue": [
    { art: "talk", line: "Two minutes first: where it is tight, and how firm you want it." },
    { art: "lying", line: "You lie face down on the table." },
    { art: "forearm", line: "Firm, slow pressure with thumbs and forearms on the tight band." },
    { art: "hand", line: "The therapist checks in. Say if you want it lighter, any time." },
    { art: "cup", line: "Water at the end, and a slow sit-up." }
  ],
  aroma: [
    { art: "oil", line: "You choose the oil. It carries its scent through the whole session." },
    { art: "lying", line: "You lie down. The room stays quiet and the lights stay low." },
    { art: "hand", line: "Slow strokes with the warm oil, shoulders down to the feet." },
    { art: "cup", line: "It ends slowly, with water and time to come back." }
  ],
  jacuzzi: [
    { art: "towel", line: "The suite is yours for the booking. You change inside it, so nobody else is in the room." },
    { art: "cup", line: "The jacuzzi first, as long as you like within the booking." },
    { art: "lying", line: "Then the massage, on the bed beside the jacuzzi." },
    { art: "oil", line: "Warm oil, the treatment you picked when you booked." },
    { art: "cup", line: "Water or tea in the suite before you dress." }
  ],
  hammam: [
    { art: "towel", line: "You are given a wrap and a scrub mitt at the changing room." },
    { art: "mask", line: "The marble room is hot and steamy. You sit or lie on the warm stone while the heat does its work." },
    { art: "hand", line: "Black soap goes on, then the scrub with the mitt, in long strokes." },
    { art: "bottle", line: "A rinse, warm then cool, and a last rest on the stone." },
    { art: "cup", line: "Tea afterwards, and time to sit before you go back out." }
  ]
};
