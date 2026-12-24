/* Suki Thai Spa & Salon. One place for everything the studio may change. */
var CONFIG = {
  spa: {
    slug: "suki",
    name: "Suki Thai Spa & Salon",
    branch: "Nagawara",
    address: "",
    area: "Nagawara, Bengaluru 560045",
    phone1: "+91 99641 27779",
    phone1raw: "919964127779",
    phone2: "",
    phone2raw: "",
    email: "",
    brandSite: "sukithaispa.in",
    hours: "Open daily, 10:00 am to 9:00 pm",
    contactNote: "The numbers here are the ones the studio publishes on sukithaispa.in. The Nagawara branch's own number and street address still need confirming with the studio."
  },

  disclaimer: "Every price, duration and time slot on this site is an example. The studio confirms the real price and timing when you book.",

  heroTitle: "A massage, or the salon? Start there.",
  heroLede: "One studio in Nagawara with a Thai massage room and a salon chair. Tell us which side you came for, and we will point you to one service and take the booking on WhatsApp.",

  /* Services the studio publishes on sukithaispa.in. Prices shown as examples. */
  treatments: [
    { id: "thai-stretch", side: "massage", name: "Thai stretching massage", time: "60 min", price: "\u20b92,000", oil: "No oil. Loose clothing", best: "You want to be moved and stretched rather than oiled, and you are happy in loose clothes." },
    { id: "swedish", side: "massage", name: "Swedish relax massage", time: "60 min", price: "\u20b92,000", oil: "Warm oil, long strokes", best: "A first massage, or a body that wants to be settled rather than worked on." },
    { id: "aroma", side: "massage", name: "Aromatherapy massage", time: "60 min", price: "\u20b92,000", oil: "Warm oil with a chosen aroma", best: "The head and shoulders are carrying the week and you want the room to do some of the work." },
    { id: "deep-tissue", side: "massage", name: "Deep tissue massage", time: "60 min", price: "\u20b92,500", oil: "Oil, slow and firm", best: "A tight band across the shoulders or lower back that has been there for weeks." },
    { id: "couples", side: "massage", name: "Couples massage", time: "60 min", price: "\u20b94,000", oil: "Warm oil, two beds in one room", best: "Two of you, same room, same hour. An anniversary or a quiet Sunday." },
    { id: "hot-oil", side: "massage", name: "Hot oil massage", time: "60 min", price: "\u20b92,500", oil: "Warm oil, steady pressure", best: "You like the oil warm and the pressure even, with no surprises." },
    { id: "four-hands", side: "massage", name: "Four hands massage", time: "60 min", price: "\u20b94,000", oil: "Warm oil, two therapists", best: "You want an hour that feels longer than an hour." },
    { id: "lomi", side: "massage", name: "Lomi lomi massage", time: "60 min", price: "\u20b92,500", oil: "Warm oil, forearm strokes", best: "Long, flowing strokes and a slow room." },

    { id: "haircut", side: "salon", name: "Haircut and finish", time: "45 min", price: "\u20b9499", oil: "Dry cut, wash and blow dry", best: "A trim or a shape, finished before you leave the chair." },
    { id: "hair-spa", side: "salon", name: "Hair spa", time: "60 min", price: "\u20b91,199", oil: "Mask, steam and rinse", best: "Hair that feels dry or heavy and wants an hour of care." },
    { id: "cut-and-spa", side: "salon", name: "Haircut with hair spa", time: "75 min", price: "\u20b91,199", oil: "Cut, mask, steam, finish", best: "Both in one sitting: the shape and the conditioning." },
    { id: "facial", side: "salon", name: "Facial", time: "60 min", price: "\u20b91,200", oil: "Cleanse, massage, mask", best: "A quiet hour for the face before an occasion." },
    { id: "detan", side: "salon", name: "De-tan", time: "30 min", price: "\u20b9800", oil: "Pack and rinse", best: "Time in the sun has left the skin uneven." },
    { id: "threading", side: "salon", name: "Threading", time: "20 min", price: "\u20b9150", oil: "Thread only, no product", best: "A quick tidy of the brows or the upper lip." },
    { id: "manipedi", side: "salon", name: "Manicure and pedicure", time: "75 min", price: "\u20b91,599", oil: "Soak, shape, massage, polish", best: "Hands and feet together, with colour if you want it." },
    { id: "waxing", side: "salon", name: "Waxing", time: "30 min", price: "\u20b9700", oil: "Warm wax, soothing gel after", best: "Arms, legs or underarms, done quickly." },
    { id: "colour", side: "salon", name: "Hair colour", time: "90 min", price: "\u20b92,500", oil: "Colour, wash and finish", best: "A root touch-up or all-over colour." },
    { id: "head-massage", side: "salon", name: "Head massage", time: "30 min", price: "\u20b9600", oil: "Warm oil on the scalp", best: "The hour is short and the head is heavy." }
  ],

  quiz: {
    sides: [
      { id: "massage", label: "A massage", note: "Thai, Swedish, deep tissue, couples" },
      { id: "salon", label: "The salon", note: "Hair, facial, threading, nails" }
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
      { id: "hair", label: "Hair" },
      { id: "face", label: "Face" },
      { id: "nails", label: "Nails" },
      { id: "hair-removal", label: "Hair removal" }
    ],
    salonTimes: [
      { id: "short", label: "Under 30 minutes" },
      { id: "hour", label: "About an hour" },
      { id: "long", label: "I have time" }
    ],
    lastVisit: [
      { id: "recent", label: "This month" },
      { id: "quarter", label: "One to three months ago" },
      { id: "long", label: "More than three months ago" },
      { id: "never", label: "Never had one" }
    ]
  },

  slots: [
    { time: "10:00 am", taken: false },
    { time: "11:30 am", taken: true },
    { time: "1:00 pm", taken: false },
    { time: "3:00 pm", taken: true },
    { time: "4:30 pm", taken: false },
    { time: "6:00 pm", taken: false },
    { time: "7:30 pm", taken: true }
  ],

  voucherAmounts: ["\u20b91,000", "\u20b92,000", "\u20b93,000", "\u20b95,000"],

  firstVisit: {
    steps: [
      { head: "You arrive", text: "Tell the desk your name. If you booked here, the request is already with them. Tea or water while you fill one short form." },
      { head: "You are shown where to change", text: "A room and a locker for your things. For the Thai stretching massage you keep your clothes on and are given loose ones. For the oil massages you are draped with a towel." },
      { head: "You talk first", text: "Two minutes with the therapist: where it hurts, how firm you want it, and anything they should avoid. Say it here, not halfway through." },
      { head: "The service", text: "Massage in the treatment room, or the salon chair for hair, face and nails. Speak up at any point if you want something different." },
      { head: "After", text: "Water, a few minutes to sit, and the desk takes payment. No rush." }
    ],
    wear: "Anything comfortable. You get a towel and a locker, and loose clothing for the Thai stretching massage. For the salon, come as you are.",
    oil: "Swedish, aroma, deep tissue, hot oil, lomi lomi, couples and four hands use warm oil. The Thai stretching massage uses no oil, so you can go back out after it.",
    early: "Come ten minutes early. A first visit takes about fifteen minutes more than the service itself, for the form and the room.",
    care: "If you are pregnant, have an injury, have had surgery recently, or are on medication, call the studio first and tell the therapist when you arrive. The therapist decides what is suitable. This site does not give medical advice."
  },

  deskSample: [
    { time: "11:30 am", name: "Booked", treatment: "Deep tissue", note: "Taken" },
    { time: "3:00 pm", name: "Booked", treatment: "Hair spa", note: "Taken" },
    { time: "7:30 pm", name: "Booked", treatment: "Couples massage", note: "Taken" }
  ],

  facts: {
    en: {
      greeting: "Ask me about the massage menu, the salon, timings, or booking a slot.",
      treatments: "The massage side does Thai stretching, Swedish, aromatherapy, deep tissue, hot oil, couples, four hands and lomi lomi. The salon does haircuts, hair spa, facials, de-tan, threading, manicure and pedicure, waxing and hair colour.",
      timings: "The studio is open daily from 10:00 am to 9:00 pm. Those timings are an example on this site, so call before you come.",
      where: "The studio is in Nagawara, Bengaluru 560045. The street address and the branch's own number still need confirming with the studio.",
      phone: "The number published on the studio's site is +91 99641 27779.",
      book: "Book on the booking page in three steps: pick the service, pick a day and a slot, then your name and phone. It opens WhatsApp with the details filled in.",
      first: "Come ten minutes early. You get a room, a locker and loose clothing for the Thai stretching massage. You talk to the therapist for two minutes before it starts.",
      gift: "Gift vouchers are on the gift page: pick an amount, write a message, and it gives you a code and a WhatsApp message to send.",
      care: "If you are pregnant, injured, recovering from surgery or on medication, call the studio first and tell the therapist when you arrive. The therapist decides what is suitable.",
      fallback: "I can help with the massage menu, the salon, timings, booking and gift vouchers. For anything else, call +91 99641 27779."
    },
    hi: {
      greeting: "मसाज, सैलून, समय या बुकिंग के बारे में पूछें।",
      treatments: "मसाज साइड में थाई स्ट्रेचिंग, स्वीडिश, अरोमा, डीप टिश्यू, हॉट ऑयल, कपल्स, फोर हैंड्स और लोमी लोमी है। सैलून में हेयरकट, हेयर स्पा, फेशियल, डी-टैन, थ्रेडिंग, मैनीक्योर-पेडीक्योर, वैक्सिंग और हेयर कलर है।",
      timings: "स्टूडियो रोज़ सुबह 10 से रात 9 बजे तक खुला है। यह समय इस साइट पर उदाहरण है, आने से पहले फोन करें।",
      where: "स्टूडियो नगवारा, बेंगलुरु 560045 में है। पता और ब्रांच का अपना नंबर स्टूडियो से पुष्टि करना बाकी है।",
      phone: "स्टूडियो की साइट पर छपा नंबर +91 99641 27779 है।",
      book: "बुकिंग पेज पर तीन कदम: सेवा चुनें, दिन और समय चुनें, फिर नाम और फोन। व्हाट्सऐप खुल जाएगा।",
      first: "दस मिनट पहले आएँ। कमरा, लॉकर और थाई स्ट्रेचिंग के लिए ढीले कपड़े मिलते हैं। शुरू होने से पहले दो मिनट थेरेपिस्ट से बात होती है।",
      gift: "गिफ्ट वाउचर गिफ्ट पेज पर हैं: रकम चुनें, संदेश लिखें, कोड और व्हाट्सऐप संदेश मिल जाएगा।",
      care: "गर्भावस्था, चोट, हाल का ऑपरेशन या दवा हो तो पहले स्टूडियो को फोन करें और थेरेपिस्ट को बताएँ। यह साइट मेडिकल सलाह नहीं देती।",
      fallback: "मैं मसाज, सैलून, समय, बुकिंग और गिफ्ट वाउचर में मदद कर सकता हूँ। बाकी के लिए +91 99641 27779 पर फोन करें।"
    },
    kn: {
      greeting: "ಮಸಾಜ್, ಸೆಲೂನ್, ಸಮಯ ಅಥವಾ ಬುಕಿಂಗ್ ಬಗ್ಗೆ ಕೇಳಿ.",
      treatments: "ಮಸಾಜ್ ಭಾಗದಲ್ಲಿ ಥಾಯ್ ಸ್ಟ್ರೆಚಿಂಗ್, ಸ್ವೀಡಿಷ್, ಅರೋಮಾ, ಡೀಪ್ ಟಿಶ್ಯೂ, ಹಾಟ್ ಆಯಿಲ್, ಕಪಲ್ಸ್, ಫೋರ್ ಹ್ಯಾಂಡ್ಸ್ ಮತ್ತು ಲೋಮಿ ಲೋಮಿ ಇದೆ. ಸೆಲೂನ್ನಲ್ಲಿ ಕೇಶ ಕತ್ತರಿಸುವಿಕೆ, ಹೇರ್ ಸ್ಪಾ, ಫೇಶಿಯಲ್, ಡಿ-ಟ್ಯಾನ್, ಥ್ರೆಡಿಂಗ್, ಮ್ಯಾನಿಕ್ಯೂರ್-ಪೆಡಿಕ್ಯೂರ್, ವ್ಯಾಕ್ಸಿಂಗ್ ಮತ್ತು ಹೇರ್ ಕಲರ್ ಇದೆ.",
      timings: "ಸ್ಟುಡಿಯೋ ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 10 ರಿಂದ ರಾತ್ರಿ 9 ರವರೆಗೆ ತೆರೆದಿರುತ್ತದೆ. ಈ ಸಮಯ ಉದಾಹರಣೆ, ಬರುವ ಮೊದಲು ಫೋನ್ ಮಾಡಿ.",
      where: "ಸ್ಟುಡಿಯೋ ನಗವಾರ, ಬೆಂಗಳೂರು 560045 ನಲ್ಲಿ ಇದೆ. ವಿಳಾಸ ಮತ್ತು ಶಾಖೆಯ ಸ್ವಂತ ನಂಬರ್ ಇನ್ನೂ ದೃಢೀಕರಿಸಬೇಕು.",
      phone: "ಸ್ಟುಡಿಯೋದ ಸೈಟ್‌ನಲ್ಲಿ ಇರುವ ನಂಬರ್ +91 99641 27779.",
      book: "ಬುಕಿಂಗ್ ಪುಟದಲ್ಲಿ ಮೂರು ಹಂತ: ಸೇವೆ ಆಯ್ಕೆ, ದಿನ ಮತ್ತು ಸಮಯ, ನಂತರ ಹೆಸರು ಮತ್ತು ಫೋನ್.",
      first: "ಹತ್ತು ನಿಮಿಷ ಮೊದಲೇ ಬನ್ನಿ. ಕೊಠಡಿ, ಲಾಕರ್ ಮತ್ತು ಥಾಯ್ ಸ್ಟ್ರೆಚಿಂಗ್‌ಗೆ ಸಡಿಲ ಬಟ್ಟೆ ಸಿಗುತ್ತದೆ.",
      gift: "ಗಿಫ್ಟ್ ವೌಚರ್‌ಗಳು ಗಿಫ್ಟ್ ಪುಟದಲ್ಲಿವೆ: ಮೊತ್ತ ಆಯ್ಕೆ ಮಾಡಿ, ಸಂದೇಶ ಬರೆಯಿರಿ, ಕೋಡ್ ಸಿಗುತ್ತದೆ.",
      care: "ಗರ್ಭಿಣಿ, ಗಾಯ, ಇತ್ತೀಚಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಥವಾ ಔಷಧ ಇದ್ದರೆ ಮೊದಲು ಸ್ಟುಡಿಯೋಗೆ ಫೋನ್ ಮಾಡಿ.",
      fallback: "ಮಸಾಜ್, ಸೆಲೂನ್, ಸಮಯ, ಬುಕಿಂಗ್ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಬೇರೆ ವಿಷಯಕ್ಕೆ +91 99641 27779 ಗೆ ಕರೆ ಮಾಡಿ."
    }
  }
};

/* Aromas: choosing one changes the page's accent and nudges the suggestion. */
CONFIG.aromas = [
  { id: "lemongrass", name: "Lemongrass", note: "Bright and clean", ink: "#5b6b2f", soft: "#f0f2df", accent: "#6f7d33", leans: "thai-stretch" },
  { id: "sandalwood", name: "Sandalwood", note: "Warm and woody", ink: "#7a4a2a", soft: "#f6ebe1", accent: "#9c5f34", leans: "aroma" },
  { id: "lavender", name: "Lavender", note: "Soft and quiet", ink: "#5a4a63", soft: "#f2ecf2", accent: "#7a6285", leans: "swedish" },
  { id: "eucalyptus", name: "Eucalyptus", note: "Cool and clear", ink: "#2f5a52", soft: "#e9f1ee", accent: "#3d7468", leans: "deep-tissue" }
];

CONFIG.loyalty = {
  needed: 5,
  reward: "The sixth visit is free in this example.",
  line: "An example loyalty card: five visits, the sixth free. A sample of what the studio could run, not a current offer."
};

CONFIG.followUpLoop = [
  { when: "The day before", head: "Reminder on WhatsApp", text: "A gentle reminder of your {treatment} tomorrow at {slot} at Suki Thai Spa & Salon, Nagawara. Reply here if you need to move it." },
  { when: "The evening after", head: "Review ask", text: "Thank you for coming today. If the hour helped, a short review helps the Nagawara studio get found. Reply with one line and we will add it." }
];

/* What happens in each service, step by step. Taken from what the studio
   publishes about a treatment; where its own text says nothing, the step stays
   general and claims nothing. */
CONFIG.walkthroughs = {
  "thai-stretch": [
    { art: "shirt", line: "You keep your clothes on. Loose clothing is provided if you came in something fitted." },
    { art: "mat", line: "It is done on a mat on the floor, not on an oiled table." },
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
  aroma: [
    { art: "oil", line: "You choose the aroma. The oil carries it through the whole session." },
    { art: "lying", line: "You lie down. The room stays quiet and the lights stay low." },
    { art: "hand", line: "Slow strokes with the warm oil, shoulders down to the feet." },
    { art: "cup", line: "It ends slowly, with water and time to come back." }
  ],
  "deep-tissue": [
    { art: "talk", line: "Two minutes first: where it is tight, and how firm you want it." },
    { art: "lying", line: "You lie face down on the table." },
    { art: "forearm", line: "Firm, slow pressure with thumbs and forearms on the tight band." },
    { art: "hand", line: "The therapist checks in. Say if you want it lighter, any time." },
    { art: "cup", line: "Water at the end, and a slow sit-up." }
  ],
  couples: [
    { art: "seated", line: "You and one other person, booked into the same room at the same hour." },
    { art: "lying", line: "Two beds side by side, each with its own therapist." },
    { art: "oil", line: "The same treatment on both sides, warm oil, the same pace." },
    { art: "cup", line: "It ends together, with water, and no rush to leave." }
  ],
  "hot-oil": [
    { art: "oil", line: "The oil is warmed before it touches you." },
    { art: "lying", line: "You lie down and the room stays quiet." },
    { art: "forearm", line: "Steady pressure, slower than a Swedish massage." },
    { art: "cup", line: "A towel, water, and a few minutes before you dress." }
  ],
  facial: [
    { art: "mirror", line: "You sit back and the therapist looks at your skin and asks what you want from it." },
    { art: "hand", line: "A cleanse, then a gentle exfoliation." },
    { art: "mask", line: "A mask goes on and stays on for its time." },
    { art: "towel", line: "It is taken off with a warm towel and a light moisturiser goes on." }
  ],
  "hair-spa": [
    { art: "talk", line: "You and the stylist agree what the hair needs before anything is wet." },
    { art: "comb", line: "The hair is washed and combed through in sections." },
    { art: "bottle", line: "The mask goes on, section by section." },
    { art: "cup", line: "Steam, then a rinse and a rough dry." }
  ],
  "cut-and-spa": [
    { art: "talk", line: "A short conversation about length and shape before the scissors come out." },
    { art: "scissors", line: "The cut, dry or after a wash, depending on what you asked for." },
    { art: "bottle", line: "Then the hair spa: mask on, steam, rinse." },
    { art: "dryer", line: "A blow dry to finish, so you leave with it done." }
  ],
  haircut: [
    { art: "talk", line: "You agree the length and the shape first." },
    { art: "scissors", line: "The cut, in sections, checking as it goes." },
    { art: "dryer", line: "A wash if you want one, then a blow dry." },
    { art: "mirror", line: "A last look in the mirror before you leave the chair." }
  ],
  manipedi: [
    { art: "towel", line: "Hands or feet soak first, in warm water." },
    { art: "scissors", line: "Nails are shaped and the cuticles tidied." },
    { art: "hand", line: "A short massage with cream, then a warm towel." },
    { art: "bottle", line: "Polish if you want colour, and a few minutes to dry." }
  ],
  waxing: [
    { art: "talk", line: "You say which area, and the therapist tells you how long it takes." },
    { art: "strip", line: "Warm wax goes on in strips, in one direction." },
    { art: "hand", line: "The strips come off, and the area is pressed." },
    { art: "cup", line: "A soothing gel, and you are out." }
  ],
  threading: [
    { art: "talk", line: "You show the shape you want, or bring a photo." },
    { art: "spool", line: "A cotton thread, twisted and rolled along the skin." },
    { art: "hand", line: "The therapist tidies the line and checks both sides." },
    { art: "mirror", line: "A look in the mirror, and a soothing gel if the skin is warm." }
  ]
};
