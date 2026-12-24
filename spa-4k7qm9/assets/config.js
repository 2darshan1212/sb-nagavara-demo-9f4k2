/* The Magic Hand Thai Wellness Spa, Nagavara branch.
   One place for everything the spa may change. Every page reads this file. */

var CONFIG = {
  spa: {
    slug: "magichand",
    name: "The Magic Hand Thai Wellness Spa",
    branch: "Nagavara",
    address: "Vyalikaval HBCS Layout, Nagavara",
    area: "Bengaluru 560045",
    phone1: "+91 99022 28669",
    phone1raw: "919902228669",
    phone2: "+91 81052 29002",
    phone2raw: "918105229002",
    email: "themagichandstws@gmail.com",
    brandSite: "magichandsthaispa.in",
    hours: "Open daily, 10:00 am to 8:00 pm"
  },

  disclaimer: "Prices, durations and time slots on this site are examples. The spa confirms the real price and timing when you book.",

  heroTitle: "Three taps, and you know which massage you need.",
  heroLede: "A Thai wellness spa in Nagavara. Tell us where it hurts, and we will point you to one treatment, then take the booking on WhatsApp.",

  /* Treatments the brand publishes. Prices and durations are examples. */
  treatments: [
    { id: "swedish", name: "Swedish massage", time: "60 min", price: "\u20b92,200", oil: "Warm oil, long flowing strokes", best: "A first massage, or a tired body that wants to be settled rather than worked on." },
    { id: "aroma", name: "Aroma massage", time: "60 min", price: "\u20b92,500", oil: "Warm oil with a chosen aroma", best: "When the head and shoulders are carrying the week and you want the room to do some of the work." },
    { id: "deep-tissue", name: "Deep tissue massage", time: "60 min", price: "\u20b92,800", oil: "Oil, slow and firm", best: "A tight band across the shoulders or the lower back that has been there for weeks." },
    { id: "thai-dry", name: "Thai dry massage", time: "60 min", price: "\u20b92,400", oil: "No oil. Loose clothing is provided", best: "When you want stretching and movement rather than oil on the skin." },
    { id: "balinese", name: "Balinese massage", time: "75 min", price: "\u20b93,000", oil: "Warm oil, slow and even", best: "A long, unhurried session for the whole body when the week has been loud." },
    { id: "foot", name: "Foot massage", time: "45 min", price: "\u20b91,600", oil: "Warm oil on the feet and calves", best: "Legs and feet that have been standing, walking or in traffic all day." }
  ],

  /* Quiz: three taps, no typing. */
  quiz: {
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
    lastVisit: [
      { id: "recent", label: "This month" },
      { id: "quarter", label: "One to three months ago" },
      { id: "long", label: "More than three months ago" },
      { id: "never", label: "Never had one" }
    ]
  },

  /* Booking slots. taken:true shows a slot as already booked. */
  slots: [
    { time: "10:00 am", taken: false },
    { time: "11:30 am", taken: true },
    { time: "1:00 pm", taken: false },
    { time: "3:00 pm", taken: true },
    { time: "4:30 pm", taken: false },
    { time: "6:00 pm", taken: false },
    { time: "7:30 pm", taken: true }
  ],

  /* Gift vouchers. Amounts are examples. */
  voucherAmounts: ["\u20b91,500", "\u20b92,500", "\u20b93,500", "\u20b95,000"],

  firstVisit: {
    steps: [
      { head: "You arrive", text: "Tell the desk your name. If you booked here, the request is already with them. Tea or water while you fill one short form." },
      { head: "You change", text: "A clean room, a locker for your things, and loose clothing if you booked the Thai dry massage. You keep your undergarments on; the therapist works around a towel." },
      { head: "You talk first", text: "Two minutes with the therapist: where it hurts, how firm you want it, and anything they should avoid. Say it here, not halfway through." },
      { head: "The massage", text: "The therapist works through the session. Speak up at any point if the pressure is too much or you want a different area." },
      { head: "After", text: "Water, a few minutes to sit, and the desk takes payment. No rush." }
    ],
    wear: "Anything comfortable. You will be given a towel and, for the Thai dry massage, loose clothing. There is a locker for your bag and phone.",
    oil: "Swedish, aroma, deep tissue, Balinese and foot massage use warm oil. Thai dry massage uses no oil, so you can go back to work after it.",
    early: "Come ten minutes early. A first visit takes about fifteen minutes more than the massage itself, for the form and the room.",
    care: "If you are pregnant, have an injury, have had surgery recently, or are on medication, call the spa first on the number below and tell the therapist when you arrive. The therapist decides what is suitable. This site does not give medical advice."
  },

  /* Front desk sample bookings, so the page looks like a working day. */
  deskSample: [
    { time: "11:30 am", name: "Booked", treatment: "Deep tissue", note: "Taken" },
    { time: "3:00 pm", name: "Booked", treatment: "Aroma", note: "Taken" },
    { time: "7:30 pm", name: "Booked", treatment: "Foot massage", note: "Taken" }
  ],

  /* Assistant answers, in three languages, from the spa's own facts only. */
  facts: {
    en: {
      greeting: "Ask me about the treatments, timings, where the spa is, or booking a slot.",
      treatments: "The spa does Swedish, aroma, deep tissue, Thai dry, Balinese and foot massage. Tell me where it hurts and I will suggest one, or take the quiz on the home page.",
      timings: "The spa is open daily from 10:00 am to 8:00 pm. Those timings are an example on this site, so call before you come.",
      where: "The Nagavara branch is at Vyalikaval HBCS Layout, Nagavara, Bengaluru 560045.",
      phone: "The spa's lines are +91 99022 28669 and +91 81052 29002. You can also write to themagichandstws@gmail.com.",
      book: "Book on the booking page in three steps: pick the treatment, pick a day and a slot, then your name and phone. It opens WhatsApp with the details filled in.",
      first: "Come ten minutes early. You get a room, a locker and loose clothing if you chose the Thai dry massage. You talk to the therapist for two minutes before it starts.",
      gift: "Gift vouchers are on the gift page: pick an amount, write a message, and it gives you a code and a WhatsApp message to send.",
      care: "If you are pregnant, injured, recovering from surgery or on medication, call the spa first and tell the therapist when you arrive. The therapist decides what is suitable.",
      fallback: "I can help with treatments, timings, the address, booking and gift vouchers. For anything else, call +91 99022 28669."
    },
    hi: {
      greeting: "मसाज, समय, पता या बुकिंग के बारे में पूछें।",
      treatments: "यहाँ स्वीडिश, अरोमा, डीप टिश्यू, थाई ड्राई, बालीनीज़ और फुट मसाज होती है। बताइए कहाँ तकलीफ़ है, मैं एक सुझाऊँगा।",
      timings: "स्पा रोज़ सुबह 10 से शाम 8 बजे तक खुला है। यह समय इस साइट पर उदाहरण है, आने से पहले फोन कर लें।",
      where: "नगवारा ब्रांच: व्यालिकवल HBCS लेआउट, नगवारा, बेंगलुरु 560045।",
      phone: "स्पा के नंबर +91 99022 28669 और +91 81052 29002 हैं। ईमेल themagichandstws@gmail.com।",
      book: "बुकिंग पेज पर तीन कदम: मसाज चुनें, दिन और समय चुनें, फिर नाम और फोन। व्हाट्सऐप खुल जाएगा।",
      first: "दस मिनट पहले आएँ। कमरा, लॉकर और थाई ड्राई के लिए ढीले कपड़े मिलते हैं। शुरू होने से पहले दो मिनट थेरेपिस्ट से बात होती है।",
      gift: "गिफ्ट वाउचर गिफ्ट पेज पर हैं: रकम चुनें, संदेश लिखें, कोड और व्हाट्सऐप संदेश मिल जाएगा।",
      care: "गर्भावस्था, चोट, हाल का ऑपरेशन या दवा हो तो पहले स्पा को फोन करें और थेरेपिस्ट को बताएँ। यह साइट मेडिकल सलाह नहीं देती।",
      fallback: "मैं मसाज, समय, पता, बुकिंग और गिफ्ट वाउचर में मदद कर सकता हूँ। बाकी के लिए +91 99022 28669 पर फोन करें।"
    },
    kn: {
      greeting: "ಮಸಾಜ್, ಸಮಯ, ವಿಳಾಸ ಅಥವಾ ಬುಕಿಂಗ್ ಬಗ್ಗೆ ಕೇಳಿ.",
      treatments: "ಇಲ್ಲಿ ಸ್ವೀಡಿಷ್, ಅರೋಮಾ, ಡೀಪ್ ಟಿಶ್ಯೂ, ಥಾಯ್ ಡ್ರೈ, ಬಾಲಿನೀಸ್ ಮತ್ತು ಫುಟ್ ಮಸಾಜ್ ಇದೆ. ಎಲ್ಲಿ ನೋವು ಇದೆ ಹೇಳಿ, ಒಂದನ್ನು ಸೂಚಿಸುತ್ತೇನೆ.",
      timings: "ಸ್ಪಾ ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 10 ರಿಂದ ರಾತ್ರಿ 8 ರವರೆಗೆ ತೆರೆದಿರುತ್ತದೆ. ಈ ಸಮಯ ಈ ಸೈಟ್‌ನಲ್ಲಿ ಉದಾಹರಣೆ, ಬರುವ ಮೊದಲು ಫೋನ್ ಮಾಡಿ.",
      where: "ನಗವಾರ ಶಾಖೆ: ವ್ಯಾಲಿಕವಲ್ HBCS ಲೇಔಟ್, ನಗವಾರ, ಬೆಂಗಳೂರು 560045.",
      phone: "ಸ್ಪಾದ ನಂಬರ್‌ಗಳು +91 99022 28669 ಮತ್ತು +91 81052 29002. ಇಮೇಲ್ themagichandstws@gmail.com.",
      book: "ಬುಕಿಂಗ್ ಪುಟದಲ್ಲಿ ಮೂರು ಹಂತ: ಮಸಾಜ್ ಆಯ್ಕೆ, ದಿನ ಮತ್ತು ಸಮಯ, ನಂತರ ಹೆಸರು ಮತ್ತು ಫೋನ್. ವಾಟ್ಸಾಪ್ ತೆರೆಯುತ್ತದೆ.",
      first: "ಹತ್ತು ನಿಮಿಷ ಮೊದಲೇ ಬನ್ನಿ. ಕೊಠಡಿ, ಲಾಕರ್ ಮತ್ತು ಥಾಯ್ ಡ್ರೈಗೆ ಸಡಿಲ ಬಟ್ಟೆ ಸಿಗುತ್ತದೆ. ಪ್ರಾರಂಭಕ್ಕೆ ಮೊದಲು ಎರಡು ನಿಮಿಷ ಥೆರಪಿಸ್ಟ್ ಜೊತೆ ಮಾತು.",
      gift: "ಗಿಫ್ಟ್ ವೌಚರ್‌ಗಳು ಗಿಫ್ಟ್ ಪುಟದಲ್ಲಿವೆ: ಮೊತ್ತ ಆಯ್ಕೆ ಮಾಡಿ, ಸಂದೇಶ ಬರೆಯಿರಿ, ಕೋಡ್ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಸಿಗುತ್ತದೆ.",
      care: "ಗರ್ಭಿಣಿ, ಗಾಯ, ಇತ್ತೀಚಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಥವಾ ಔಷಧ ಇದ್ದರೆ ಮೊದಲು ಸ್ಪಾಗೆ ಫೋನ್ ಮಾಡಿ ಮತ್ತು ಥೆರಪಿಸ್ಟ್‌ಗೆ ಹೇಳಿ. ಈ ಸೈಟ್ ವೈದ್ಯಕೀಯ ಸಲಹೆ ನೀಡುವುದಿಲ್ಲ.",
      fallback: "ಮಸಾಜ್, ಸಮಯ, ವಿಳಾಸ, ಬುಕಿಂಗ್ ಮತ್ತು ಗಿಫ್ಟ್ ವೌಚರ್ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಬೇರೆ ವಿಷಯಕ್ಕೆ +91 99022 28669 ಗೆ ಕರೆ ಮಾಡಿ."
    }
  }
};

/* Aromas: choosing one changes the page's accent and nudges the suggestion. */
CONFIG.aromas = [
  { id: "lemongrass", name: "Lemongrass", note: "Bright and clean", ink: "#4a6b3d", soft: "#eef3e3", accent: "#6b8f3d", leans: "thai-dry" },
  { id: "sandalwood", name: "Sandalwood", note: "Warm and woody", ink: "#6b4a2f", soft: "#f4ece2", accent: "#a06a3c", leans: "balinese" },
  { id: "lavender", name: "Lavender", note: "Soft and quiet", ink: "#4b4566", soft: "#efecf5", accent: "#7a6f9c", leans: "swedish" },
  { id: "eucalyptus", name: "Eucalyptus", note: "Cool and clear", ink: "#2f5a55", soft: "#e8f1ef", accent: "#3f7f76", leans: "deep-tissue" }
];

/* Stamp card and referral. */
CONFIG.loyalty = {
  needed: 5,
  reward: "The sixth visit is free in this example.",
  line: "An example loyalty card: five visits, the sixth free. A sample of what the spa could run, not a current offer."
};

/* The two messages the front desk schedules after a booking. */
CONFIG.followUpLoop = [
  { when: "The day before", head: "Reminder on WhatsApp", text: "A gentle reminder of your {treatment} tomorrow at {slot} at The Magic Hand, Nagavara. Reply here if you need to move it." },
  { when: "The evening after", head: "Review ask", text: "Thank you for coming today. If the hour helped, a short review helps the Nagavara branch get found. Reply with one line and we will add it." }
];

/* What actually happens in each treatment, step by step.
   Drawn from what the spa publishes about each treatment; steps the published
   text does not cover are left out rather than invented. */
CONFIG.walkthroughs = {
  swedish: [
    { art: "lying", line: "You lie face down and tell the therapist where the day has settled." },
    { art: "hands", line: "Long, flowing strokes with the flat of the hand, at an even pace." },
    { art: "hands", line: "Kneading on the tight areas, still at the same easy pace." },
    { art: "cup", line: "A quiet finish, water, and a few minutes before you get up." }
  ],
  aroma: [
    { art: "oil", line: "You choose the aroma. The oil carries it through the whole session." },
    { art: "lying", line: "You lie down. The room stays quiet and the lights stay low." },
    { art: "hands", line: "Slow strokes with the warm oil, from the shoulders down." },
    { art: "cup", line: "It ends slowly, with water and time to come back." }
  ],
  "deep-tissue": [
    { art: "talk", line: "Two minutes first: where it is tight, and how firm you want it." },
    { art: "lying", line: "You lie face down on the table." },
    { art: "thumbs", line: "Firm, slow pressure with thumbs and forearms on the tight band." },
    { art: "hands", line: "The therapist checks in. Say if you want it lighter, any time." },
    { art: "cup", line: "Water at the end, and a slow sit-up." }
  ],
  "thai-dry": [
    { art: "clothes", line: "You keep your clothes on. Loose clothing is provided." },
    { art: "lying", line: "No oil at all. The work is done over the clothing." },
    { art: "stretch", line: "Rhythmic compressions, then stretches of the arms and legs." },
    { art: "sitting", line: "Part of it is done seated, with slow yoga-like movement." },
    { art: "cup", line: "It ends with water. You can go straight back out." }
  ],
  balinese: [
    { art: "oil", line: "Warm oil, with an aroma you choose." },
    { art: "lying", line: "You lie down for a long, even session." },
    { art: "hands", line: "Slow strokes first, then gentle stretches." },
    { art: "thumbs", line: "Acupressure on the shoulders and the back." },
    { art: "cup", line: "A quiet finish, with water." }
  ],
  foot: [
    { art: "sitting", line: "You stay seated. Only the feet and calves are worked." },
    { art: "feet", line: "The therapist works the soles and the sides of the feet." },
    { art: "thumbs", line: "Thumbs on the reflex points of the sole." },
    { art: "cup", line: "It ends with water, and you walk out lighter." }
  ]
};
