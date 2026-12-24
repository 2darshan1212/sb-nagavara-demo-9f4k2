/* Zia Luxury Spa, HRBR Layout. Everything the spa may change lives here.
   Address and phone are from ziaspa.in. The spa publishes no prices, no
   durations, no hours and no booking; every price, duration and slot in this
   file is an example and is labelled as one on the page. */
var CONFIG = {
  spa: {
    slug: "zia",
    name: "Zia Luxury Spa",
    short: "Zia",
    branch: "HRBR Layout",
    address: "2nd Floor, No. 5AC, 722 & 724, 8th Main Rd, above KIA Car Showroom, HRBR Layout 1st Block, Kalyan Nagar, Bengaluru 560043",
    area: "HRBR Layout, Kalyan Nagar, Bengaluru 560043",
    phone1: "90351 02957",
    phone1raw: "919035102957",
    phone2: "",
    phone2raw: "",
    email: "",
    brandSite: "ziaspa.in",
    hours: "",
    contactNote: "The address and the phone number are the ones Zia publishes on ziaspa.in. Their site lists no prices, no durations and no opening hours, so every price, duration and slot here is an example."
  },

  disclaimer: "Every price, duration and time slot on this site is an example. The spa confirms the real price and timing when you book.",

  heroTitle: "Your page says call. It is 10:40 pm.",
  heroLede: "Every page of ziaspa.in asks guests to call to check today's availability. After ten at night nobody is at the desk. This is the same spa with a desk that never closes: today's slots shown, the couple room bookable, vouchers without a phone call.",

  /* The eight services ziaspa.in lists. Nothing else is offered here.
     Prices and durations are examples. */
  groupTitles: { body: "Body massages", also: "Also at the desk" },

  treatments: [
    { id: "swedish", side: "body", name: "Swedish massage", time: "60 min", price: "\u20b92,400", oil: "Warm oil, long flowing strokes", best: "A first massage, or a body that wants to be settled rather than worked on." },
    { id: "deep-tissue", side: "body", name: "Deep tissue massage", time: "60 min", price: "\u20b92,900", oil: "Oil, slow and firm", best: "A tight band across the shoulders or lower back that has been there for weeks." },
    { id: "thai", side: "body", name: "Thai massage", time: "60 min", price: "\u20b92,600", oil: "No oil. Loose clothing, mat work", best: "You want to be moved and stretched rather than oiled, and you are happy in loose clothes." },
    { id: "balinese", side: "body", name: "Balinese massage", time: "75 min", price: "\u20b93,100", oil: "Warm oil, acupressure, gentle stretch", best: "You want the whole body covered at an even pace, with nothing rushed." },
    { id: "hot-stone", side: "body", name: "Hot stone therapy", time: "75 min", price: "\u20b93,400", oil: "Warm basalt stones and oil", best: "The shoulders and back are cold and clenched, and you want heat doing some of the work." },
    { id: "aroma", side: "body", name: "Aromatherapy massage", time: "60 min", price: "\u20b93,000", oil: "Warm oil with a chosen blend", best: "The head and shoulders are carrying the week and you want the room to do some of the work." },
    { id: "couple", side: "also", name: "Couple massage", time: "60 min", price: "\u20b95,200", guests: 2, oil: "Two guests, two therapists, one room", best: "Two of you, side by side, in the same room and on the same clock." },
    { id: "foot", side: "also", name: "Foot reflexology", time: "45 min", price: "\u20b91,800", oil: "Feet and calves, pressure points", best: "You have been on your feet all day and the rest of you is fine." }
  ],

  /* The couple booking: two people, two treatments, one slot. */
  couple: {
    heading: "Two of you",
    lede: "Pick what each of you wants. Both run in the same room over the same slot, so the desk will line the lengths up when it confirms.",
    note: "Example prices, added together on the card."
  },

  quiz: {
    sides: [
      { id: "treat", label: "Just me", note: "Swedish, deep tissue, Thai, hot stone" },
      { id: "couple", label: "The two of us", note: "Couple massage, one room" }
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
      { id: "same", label: "The same for both of us" },
      { id: "each", label: "Each of us picks" },
      { id: "unsure", label: "Not sure yet" }
    ],
    salonTimes: [
      { id: "hour", label: "About an hour" },
      { id: "long", label: "Ninety minutes" },
      { id: "open", label: "As long as it takes" }
    ],
    lastVisit: [
      { id: "recent", label: "This month" },
      { id: "quarter", label: "One to three months ago" },
      { id: "long", label: "More than three months ago" },
      { id: "never", label: "Never had one" }
    ]
  },

  slots: [
    { time: "11:00 am", taken: false },
    { time: "12:30 pm", taken: true },
    { time: "2:00 pm", taken: false },
    { time: "4:00 pm", taken: true },
    { time: "6:00 pm", taken: false },
    { time: "7:30 pm", taken: false },
    { time: "9:00 pm", taken: true }
  ],

  voucherAmounts: ["\u20b92,000", "\u20b93,000", "\u20b95,000", "\u20b910,000"],

  firstVisit: {
    steps: [
      { head: "Finding it", text: "8th Main Road, HRBR Layout 1st Block. The spa is on the second floor, above the KIA car showroom. Take the lift or the stairs and ring the bell at the door." },
      { head: "At the desk", text: "Give your name. If you booked here, the request has already reached the spa with the treatment, the time and the pressure you chose." },
      { head: "You talk first", text: "Two minutes before anything starts: where it hurts, how firm you want it, and anything the therapist should avoid. Say it here, not halfway through." },
      { head: "The treatment", text: "In a treatment room, or in the couple room if two of you booked. Speak up at any point if you want more or less pressure." },
      { head: "After", text: "Water, a few minutes to sit, and the desk settles the bill. Ask for the price before you start if you want it confirmed." }
    ],
    wear: "Anything comfortable. Loose clothing is easier for the Thai massage, which is done on a mat without oil. For the oil massages the spa will tell you what to take off and where to leave your things.",
    oil: "Swedish, deep tissue, Balinese, hot stone and aromatherapy use oil, so plan for a shower afterwards. Thai uses none. Foot reflexology is feet and calves only.",
    early: "Come ten minutes early. A first visit takes a little longer than the treatment, for the form and the room.",
    care: "If you are pregnant, have an injury, have had surgery recently, or are on medication, call the spa first and tell the therapist when you arrive. The therapist decides what is suitable. This site does not give medical advice."
  },

  deskSample: [
    { time: "12:30 pm", name: "Booked", treatment: "Deep tissue", note: "Taken" },
    { time: "4:00 pm", name: "Booked", treatment: "Couple room", note: "Taken" },
    { time: "9:00 pm", name: "Booked", treatment: "Swedish", note: "Taken" }
  ],

  facts: {
    en: {
      greeting: "Ask me about the massages, the couple room, timings, prices or booking a slot.",
      treatments: "Zia lists Swedish, deep tissue, Thai, Balinese, hot stone, aromatherapy, couple massage and foot reflexology. That is the whole menu on their site.",
      timings: "The spa's own site does not publish opening hours. Call 90351 02957 to check the hours and today's availability.",
      where: "It is on the second floor, above the KIA car showroom, 8th Main Road, HRBR Layout 1st Block, Kalyan Nagar, Bengaluru 560043.",
      phone: "The spa's published number is 90351 02957.",
      book: "Book on the booking page in three steps: pick the treatment, pick a day and a slot, then your name and phone. For two of you, pick the couple massage and each choose a treatment. The slot is held the moment you finish, day or night.",
      first: "Come ten minutes early. You talk to the therapist for two minutes before it starts, and you can ask for the price to be confirmed before you begin.",
      gift: "Gift vouchers are on the gift page: pick an amount, write a message, and it gives you a code to send.",
      care: "If you are pregnant, injured, recovering from surgery or on medication, call the spa first and tell the therapist when you arrive. The therapist decides what is suitable.",
      fallback: "I can help with the massages, the couple room, booking and gift vouchers. For anything else, call 90351 02957."
    },
    hi: {
      greeting: "मसाज, कपल रूम, समय, कीमत या बुकिंग के बारे में पूछें।",
      treatments: "ज़िया में स्वीडिश, डीप टिश्यू, थाई, बालिनीज़, हॉट स्टोन, अरोमाथेरेपी, कपल मसाज और फुट रिफ्लेक्सोलॉजी है। उनकी साइट पर पूरा मेन्यू यही है।",
      timings: "स्पा की साइट पर खुलने का समय नहीं लिखा है। समय और आज की उपलब्धता के लिए 90351 02957 पर फोन करें।",
      where: "पता: दूसरी मंज़िल, KIA कार शोरूम के ऊपर, 8th मेन रोड, एचआरबीआर लेआउट 1st ब्लॉक, कल्याण नगर, बेंगलुरु 560043।",
      phone: "स्पा का प्रकाशित नंबर 90351 02957 है।",
      book: "बुकिंग पेज पर तीन कदम: ट्रीटमेंट चुनें, दिन और समय चुनें, फिर नाम और फोन। दो लोगों के लिए कपल मसाज चुनें और हर एक अपना ट्रीटमेंट चुने।",
      first: "दस मिनट पहले आएँ। शुरू होने से पहले दो मिनट थेरेपिस्ट से बात होती है, और शुरू करने से पहले कीमत पूछ सकते हैं।",
      gift: "गिफ्ट वाउचर गिफ्ट पेज पर हैं: रकम चुनें, संदेश लिखें, भेजने के लिए कोड मिल जाएगा।",
      care: "गर्भावस्था, चोट, हाल का ऑपरेशन या दवा हो तो पहले स्पा को फोन करें और थेरेपिस्ट को बताएँ। यह साइट मेडिकल सलाह नहीं देती।",
      fallback: "मैं मसाज, कपल रूम, बुकिंग और वाउचर में मदद कर सकता हूँ। बाकी के लिए 90351 02957 पर फोन करें।"
    },
    kn: {
      greeting: "ಮಸಾಜ್, ಕಪಲ್ ರೂಮ್, ಸಮಯ, ಬೆಲೆ ಅಥವಾ ಬುಕಿಂಗ್ ಬಗ್ಗೆ ಕೇಳಿ.",
      treatments: "ಜಿಯಾದಲ್ಲಿ ಸ್ವೀಡಿಷ್, ಡೀಪ್ ಟಿಶ್ಯೂ, ಥಾಯ್, ಬಾಲಿನೀಸ್, ಹಾಟ್ ಸ್ಟೋನ್, ಅರೋಮಾಥೆರಪಿ, ಕಪಲ್ ಮಸಾಜ್ ಮತ್ತು ಫುಟ್ ರಿಫ್ಲೆಕ್ಸಾಲಜಿ ಇದೆ.",
      timings: "ಸ್ಪಾದ ಸೈಟ್‌ನಲ್ಲಿ ತೆರೆಯುವ ಸಮಯ ಇಲ್ಲ. ಸಮಯ ಮತ್ತು ಇಂದಿನ ಲಭ್ಯತೆಗೆ 90351 02957 ಗೆ ಕರೆ ಮಾಡಿ.",
      where: "ವಿಳಾಸ: ಎರಡನೇ ಮಹಡಿ, KIA ಕಾರ್ ಶೋರೂಮ್ ಮೇಲೆ, 8ನೇ ಮೇನ್ ರೋಡ್, ಎಚ್‌ಆರ್‌ಬಿಆರ್ ಲೇಔಟ್ 1ನೇ ಬ್ಲಾಕ್, ಕಲ್ಯಾಣ ನಗರ, ಬೆಂಗಳೂರು 560043.",
      phone: "ಸ್ಪಾದ ಪ್ರಕಟಿತ ನಂಬರ್ 90351 02957.",
      book: "ಬುಕಿಂಗ್ ಪುಟದಲ್ಲಿ ಮೂರು ಹಂತ: ಚಿಕಿತ್ಸೆ ಆಯ್ಕೆ, ದಿನ ಮತ್ತು ಸಮಯ, ನಂತರ ಹೆಸರು ಮತ್ತು ಫೋನ್. ಇಬ್ಬರಿಗೆ ಕಪಲ್ ಮಸಾಜ್ ಆಯ್ಕೆ ಮಾಡಿ.",
      first: "ಹತ್ತು ನಿಮಿಷ ಮೊದಲೇ ಬನ್ನಿ. ಶುರುವಿಗೆ ಮೊದಲು ಎರಡು ನಿಮಿಷ ಥೆರಪಿಸ್ಟ್ ಜೊತೆ ಮಾತು.",
      gift: "ಗಿಫ್ಟ್ ವೌಚರ್‌ಗಳು ಗಿಫ್ಟ್ ಪುಟದಲ್ಲಿವೆ: ಮೊತ್ತ ಆಯ್ಕೆ ಮಾಡಿ, ಸಂದೇಶ ಬರೆಯಿರಿ, ಕೋಡ್ ಸಿಗುತ್ತದೆ.",
      care: "ಗರ್ಭಿಣಿ, ಗಾಯ, ಇತ್ತೀಚಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಥವಾ ಔಷಧ ಇದ್ದರೆ ಮೊದಲು ಸ್ಪಾಗೆ ಫೋನ್ ಮಾಡಿ.",
      fallback: "ಮಸಾಜ್, ಕಪಲ್ ರೂಮ್, ಬುಕಿಂಗ್ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಬೇರೆ ವಿಷಯಕ್ಕೆ 90351 02957 ಗೆ ಕರೆ ಮಾಡಿ."
    }
  }
};

/* Room light: choosing one changes the page's accent and travels with the
   booking. A preference, not a product. */
CONFIG.aromas = [
  { id: "low", name: "Lights low", note: "Dim, warm, no glare", ink: "#0d3b40", soft: "#e3efe9", accent: "#2b8c82", leans: "aroma" },
  { id: "soft", name: "Soft light", note: "Low and even", ink: "#2c4a63", soft: "#e6ecf3", accent: "#3f6f92", leans: "swedish" },
  { id: "day", name: "Daylight", note: "Curtains open", ink: "#5a6a3a", soft: "#eef0e0", accent: "#75873f", leans: "thai" }
];

CONFIG.loyalty = {
  needed: 5,
  reward: "The sixth visit is free in this example.",
  line: "An example loyalty card: five visits, the sixth free. A sample of what the spa could run, not a current offer."
};

CONFIG.followUpLoop = [
  { when: "The day before", head: "Reminder on WhatsApp", text: "A gentle reminder of your {treatment} tomorrow at {slot} at Zia Luxury Spa. Reply here if you need to move it." },
  { when: "The evening after", head: "Review ask", text: "Thank you for coming today. If the hour helped, a short review helps the spa get found. Reply with one line and we will add it." }
];

/* What happens in each service, step by step. Kept to what the treatment
   itself involves; where the spa's own text says nothing about the room, the
   step stays general. */
CONFIG.walkthroughs = {
  swedish: [
    { art: "talk", line: "Two minutes first: where the week has settled, and how firm you want it." },
    { art: "lying", line: "You lie face down, under a towel, and the room stays quiet." },
    { art: "oil", line: "Warm oil, then long gliding strokes from the shoulders down." },
    { art: "hand", line: "Kneading on the tight areas, at an even pace, both sides of the body." },
    { art: "cup", line: "It ends slowly. Water, and a minute to sit before you dress." }
  ],
  "deep-tissue": [
    { art: "talk", line: "Say where it is tight and how firm you want it. That sets the session." },
    { art: "lying", line: "You lie face down on the table." },
    { art: "forearm", line: "Slow, firm pressure with thumbs and forearms on the tight band." },
    { art: "hand", line: "The therapist checks in as it goes. Ask for less at any point." },
    { art: "cup", line: "Water at the end, and a slow sit-up. It can leave you sore for a day." }
  ],
  thai: [
    { art: "shirt", line: "No oil, so you keep loose clothing on. The spa can tell you what to wear." },
    { art: "mat", line: "It is done on a mat on the floor, not on an oiled table." },
    { art: "knee", line: "Palms, thumbs and feet press along the body, slowly, with your breath." },
    { art: "side", line: "Then assisted stretches, arms and legs, as far as you want to go." },
    { art: "cup", line: "Water at the end. You can go straight back out afterwards." }
  ],
  balinese: [
    { art: "talk", line: "A minute to say what you want more of: the back, the legs, or the whole of it." },
    { art: "towel", line: "You lie down and the room goes quiet." },
    { art: "oil", line: "Warm oil, acupressure with the thumbs, and long strokes over the whole body." },
    { art: "hand", line: "Gentle stretches at the shoulders and hips, then the other side." },
    { art: "cup", line: "A quiet finish with water, and time to come back before you stand." }
  ],
  "hot-stone": [
    { art: "talk", line: "Tell the therapist if you run hot or cold. The stones are set to what you can take." },
    { art: "towel", line: "You lie face down with a towel over you." },
    { art: "bottle", line: "Warm basalt stones are placed along the back and worked over the muscles." },
    { art: "hand", line: "Oil and hands in between, so the heat does not sit in one place." },
    { art: "cup", line: "Water at the end. The warmth stays in the back for a while." }
  ],
  aroma: [
    { art: "oil", line: "The oil is chosen with you, and it carries its scent through the session." },
    { art: "lying", line: "You lie down. The room stays quiet and the light stays low." },
    { art: "hand", line: "Slow strokes with the warm oil, shoulders down to the feet." },
    { art: "bottle", line: "The head and shoulders get the most time if that is what you asked for." },
    { art: "cup", line: "It ends slowly, with water and time to come back." }
  ],
  couple: [
    { art: "talk", line: "Each of you says what you want: which treatment, how firm, which areas." },
    { art: "towel", line: "Two tables in one room, two therapists, and the same start time." },
    { art: "lying", line: "You lie down side by side. Talk if you like; the room is yours." },
    { art: "oil", line: "Each therapist works to the treatment that person picked." },
    { art: "cup", line: "You finish together, and the desk settles both on one bill." }
  ],
  foot: [
    { art: "seated", line: "You stay seated, shoes off, feet up. No need to change." },
    { art: "foot", line: "Pressure with the thumbs on the points of the foot, and the arch." },
    { art: "hand", line: "Then the calves, and a stretch of each foot at the end." },
    { art: "cup", line: "Water, and you walk out in the same clothes you came in." }
  ]
};
