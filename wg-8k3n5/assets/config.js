/* White Garden - Vegetarian Artisan Kitchen, HRBR Layout 2nd Block.
   Verified from the restaurant's own listings: address, phone, hours, price
   for two and the ratings named below. The restaurant has no website, and its
   Zomato menu is published only as page images, so the DISHES AND PRICES IN
   THIS FILE ARE AN EXAMPLE MENU. Every price on the page is labelled as an
   example. Nothing here claims a dish the restaurant serves. */
var CONFIG = {
  shop: {
    slug: "whitegarden",
    name: "White Garden",
    sub: "Vegetarian Artisan Kitchen",
    address: "425, 2nd Block, 7th Main, 80 Feet Road, HRBR Layout 2nd Block, Kalyan Nagar, Bengaluru 560043",
    area: "HRBR Layout 2nd Block, Kalyan Nagar",
    phone1: "96868 27272",
    phone1raw: "919686827272",
    mapsNote: "Above the KIA showroom side of 80 Feet Road, HRBR Layout 2nd Block.",
    hoursLunch: "12 noon to 4 pm",
    hoursDinner: "7 pm to 11 pm",
    priceForTwo: "\u20b91,600 for two",
    ratings: "4.5 on Zomato from 3,000+ dining ratings, 4.6 on Dineout from about 6,000",
    contactNote: "Address, phone, hours and the price for two are the ones White Garden publishes on its listings. The dish names and prices on this page are an example menu."
  },

  pitch: {
    commission: "Zomato takes about 30 percent of this order. This way you keep it.",
    line: "Direct ordering, no commission, and a kitchen screen that shows the order before the phone rings."
  },

  disclaimer: "This is an example menu. Every dish name and price here is a placeholder until White Garden sends its own, and the restaurant confirms the real price when it accepts the order.",

  heroTitle: "Your kitchen, your orders, your 30 percent.",
  heroLede: "White Garden has 3,000 dining ratings, a full house at 8 pm, and no website. Every delivery order walks through an app that keeps about 30 percent. This is the same kitchen taking its own orders: a menu, a cart, a token, and a kitchen screen.",

  /* The menu. Example dishes and example prices - see the note at the top. */
  menu: [
    { id: "paneer-tikka", spicy: true, light: true, filling: false, cat: "small", name: "Paneer tikka", price: 380, note: "Charred cottage cheese, capsicum, onion, mint chutney", veg: true, art: "skewer", tags: ["tandoor"] },
    { id: "dahi-kebab", spicy: false, light: true, filling: false, cat: "small", name: "Dahi ke kebab", price: 350, note: "Hung curd, cashew, a crisp edge", veg: true, art: "kebab", tags: [] },
    { id: "corn-kebab", spicy: true, light: false, filling: false, cat: "small", name: "Corn and cheese kebab", price: 360, note: "Sweetcorn, cheese, green chilli", veg: true, art: "kebab", tags: [] },
    { id: "tandoori-broccoli", spicy: false, light: true, filling: false, cat: "small", name: "Tandoori broccoli", price: 390, note: "Yoghurt and ajwain marinade, charred", veg: true, art: "skewer", tags: ["tandoor"] },

    { id: "dal-makhani", spicy: false, light: false, filling: true, cat: "curry", name: "Dal makhani", price: 340, note: "Black lentils, slow cooked, finished with butter", veg: true, art: "bowl", tags: ["signature"] },
    { id: "paneer-butter", spicy: false, light: false, filling: true, cat: "curry", name: "Paneer butter masala", price: 390, note: "Tomato, cashew, a little sweetness", veg: true, art: "bowl", tags: [] },
    { id: "kadhai-paneer", spicy: true, light: false, filling: true, cat: "curry", name: "Kadhai paneer", price: 380, note: "Bell pepper, onion, crushed coriander seed", veg: true, art: "bowl", tags: [] },
    { id: "malai-kofta", spicy: false, light: false, filling: true, cat: "curry", name: "Malai kofta", price: 400, note: "Paneer and potato dumplings in a pale gravy", veg: true, art: "bowl", tags: [] },
    { id: "palak-paneer", spicy: false, light: false, filling: true, cat: "curry", name: "Palak paneer", price: 370, note: "Spinach ground fresh, garlic tempered", veg: true, art: "bowl", tags: [] },

    { id: "veg-biryani", spicy: true, light: false, filling: true, cat: "rice", name: "Vegetable dum biryani", price: 380, note: "Sealed and slow cooked, with raita", veg: true, art: "pot", tags: ["signature"] },
    { id: "jeera-rice", spicy: false, light: true, filling: true, cat: "rice", name: "Jeera rice", price: 220, note: "Basmati, cumin, ghee", veg: true, art: "bowl", tags: [] },
    { id: "curd-rice", spicy: false, light: true, filling: true, cat: "rice", name: "Curd rice", price: 240, note: "Cool, tempered with mustard and curry leaf", veg: true, art: "bowl", tags: [] },

    { id: "butter-naan", spicy: false, light: true, filling: true, cat: "bread", name: "Butter naan", price: 80, note: "Tandoor, brushed with butter", veg: true, art: "bread", tags: ["tandoor"] },
    { id: "laccha", spicy: false, light: false, filling: true, cat: "bread", name: "Laccha paratha", price: 90, note: "Layered, flaky, whole wheat", veg: true, art: "bread", tags: ["tandoor"] },
    { id: "missi-roti", spicy: false, light: true, filling: true, cat: "bread", name: "Missi roti", price: 90, note: "Gram flour, ajwain, onion", veg: true, art: "bread", tags: ["tandoor"] },

    { id: "alfredo", spicy: false, light: false, filling: true, cat: "italian", name: "Alfredo pasta", price: 420, note: "Cream, parmesan, cracked pepper", veg: true, art: "pasta", tags: [] },
    { id: "arrabbiata", spicy: true, light: true, filling: true, cat: "italian", name: "Arrabbiata pasta", price: 400, note: "Tomato, garlic, chilli", veg: true, art: "pasta", tags: [] },
    { id: "margherita", spicy: false, light: false, filling: true, cat: "italian", name: "Margherita pizza", price: 380, note: "Thin base, tomato, basil, mozzarella", veg: true, art: "pizza", tags: [] },

    { id: "gulab-jamun", spicy: false, light: false, filling: false, cat: "sweet", name: "Gulab jamun", price: 180, note: "Two, warm, with rose syrup", veg: true, art: "sweet", tags: [] },
    { id: "rasmalai", spicy: false, light: true, filling: false, cat: "sweet", name: "Rasmalai", price: 200, note: "Chilled, saffron milk", veg: true, art: "sweet", tags: [] },
    { id: "tiramisu", spicy: false, light: false, filling: false, cat: "sweet", name: "Tiramisu", price: 280, note: "Coffee, mascarpone, cocoa", veg: true, art: "sweet", tags: [] },

    { id: "chaas", spicy: false, light: true, filling: false, cat: "drink", name: "Masala chaas", price: 120, note: "Buttermilk, cumin, curry leaf", veg: true, art: "glass", tags: [] },
    { id: "lime", spicy: false, light: true, filling: false, cat: "drink", name: "Fresh lime soda", price: 110, note: "Sweet or salted", veg: true, art: "glass", tags: [] },
    { id: "filter-coffee", spicy: false, light: true, filling: false, cat: "drink", name: "Filter coffee", price: 120, note: "Chicory blend, hot", veg: true, art: "cup", tags: [] }
  ],

  categories: [
    { id: "small", label: "Small plates" },
    { id: "curry", label: "Curries" },
    { id: "rice", label: "Rice and biryani" },
    { id: "bread", label: "Breads" },
    { id: "italian", label: "From the Italian side" },
    { id: "sweet", label: "Sweets" },
    { id: "drink", label: "Drinks" }
  ],

  /* Build your own thali: one from each row. Prices are examples. */
  thali: {
    title: "Build your thali",
    lede: "Five things on one plate: a dal, a sabzi, a bread, a rice and a sweet. The plate fills as you choose, and the price adds up.",
    base: 0,
    rows: [
      {
        id: "dal", label: "Dal", pick: 1, options: [
          { id: "dal-tadka", name: "Dal tadka", price: 90 },
          { id: "dal-makhani", name: "Dal makhani", price: 120 },
          { id: "dal-palak", name: "Dal palak", price: 100 }
        ]
      },
      {
        id: "sabzi", label: "Sabzi", pick: 1, options: [
          { id: "aloo-gobi", name: "Aloo gobi", price: 110 },
          { id: "bhindi", name: "Bhindi masala", price: 120 },
          { id: "paneer-sabzi", name: "Paneer butter masala", price: 160 }
        ]
      },
      {
        id: "bread", label: "Bread", pick: 1, options: [
          { id: "roti", name: "Tandoori roti", price: 30 },
          { id: "naan", name: "Butter naan", price: 50 },
          { id: "laccha", name: "Laccha paratha", price: 60 }
        ]
      },
      {
        id: "rice", label: "Rice", pick: 1, options: [
          { id: "jeera", name: "Jeera rice", price: 80 },
          { id: "steamed", name: "Steamed rice", price: 60 },
          { id: "pulao", name: "Peas pulao", price: 90 }
        ]
      },
      {
        id: "sweet", label: "Sweet", pick: 1, options: [
          { id: "jamun", name: "Gulab jamun", price: 60 },
          { id: "rasmalai", name: "Rasmalai", price: 80 },
          { id: "none", name: "No sweet", price: 0 }
        ]
      }
    ],
    extras: [
      { id: "papad", name: "Papad and pickle", price: 40 },
      { id: "chaas", name: "Masala chaas", price: 60 },
      { id: "salad", name: "Kachumber salad", price: 50 }
    ]
  },


  /* What a guest can change on a dish. Free ones travel to the kitchen as a note. */
  addons: [
    { id: "extra-paneer", label: "Extra paneer", price: 80 },
    { id: "extra-gravy", label: "Extra gravy", price: 40 },
    { id: "extra-chutney", label: "Extra chutney", price: 20 },
    { id: "less-oil", label: "Less oil", price: 0, note: "cooked lighter" },
    { id: "jain-dish", label: "Make it Jain", price: 0, note: "no root, no onion, no garlic" },
    { id: "extra-spicy", label: "Extra spicy", price: 0, note: "more chilli" }
  ],

  /* What travels to the kitchen with every order. */
  options: {
    diet: [
      { id: "regular", label: "Regular" },
      { id: "jain", label: "Jain", note: "No root vegetables, no onion, no garlic" },
      { id: "no-onion-garlic", label: "No onion, no garlic", note: "Everything else as it comes" }
    ],
    spice: [
      { id: "mild", label: "Mild" },
      { id: "medium", label: "Medium" },
      { id: "hot", label: "Hot" }
    ]
  },

  /* Table booking and pre-order. Slots are examples. */
  table: {
    slots: [
      { time: "12:30 pm", full: false }, { time: "1:00 pm", full: true },
      { time: "1:30 pm", full: false }, { time: "2:00 pm", full: false },
      { time: "7:30 pm", full: false }, { time: "8:00 pm", full: true },
      { time: "8:30 pm", full: true }, { time: "9:00 pm", full: false },
      { time: "9:30 pm", full: false }, { time: "10:00 pm", full: false }
    ],
    sizes: [2, 3, 4, 5, 6, 8, 10],
    note: "A table and the food together: the kitchen starts it so it is on the table when you sit."
  },

  /* Bulk and party orders. */
  bulk: {
    lede: "Tell us the headcount and the kind of menu. The price shows at once, and the enquiry goes to the kitchen on WhatsApp.",
    tiers: [
      { id: "simple", label: "Simple", per: 320, items: "Dal, one sabzi, rice, roti, salad" },
      { id: "full", label: "Full", per: 460, items: "Two sabzis, dal, rice, two breads, sweet, chaas" },
      { id: "celebration", label: "Celebration", per: 620, items: "Two starters, two sabzis, dal, biryani, two breads, two sweets, chaas" }
    ],
    minHeads: 20,
    maxHeads: 400,
    note: "Prices are per head, examples, and the restaurant confirms the final quote."
  },

  tokenPrefix: "WG",

  facts: {
    en: {
      greeting: "Ask me about the menu, the thali, table booking, bulk orders or delivery.",
      menu: "The menu here is an example menu. The restaurant has no website yet, so the dishes and prices on this page are placeholders until White Garden sends its own.",
      hours: "White Garden serves lunch from 12 noon to 4 pm and dinner from 7 pm to 11 pm, every day.",
      where: "It is at 425, 2nd Block, 7th Main, 80 Feet Road, HRBR Layout 2nd Block, Kalyan Nagar, Bengaluru 560043.",
      phone: "The restaurant's published number is 96868 27272.",
      order: "Add dishes to the cart on the menu page, choose Jain, no onion garlic or a spice level, then send it. You get a token number and the kitchen sees the order at once.",
      thali: "The thali page lets you pick a dal, a sabzi, a bread, a rice and a sweet. The plate fills as you go and the price adds up.",
      table: "On the table page you pick a day, a time and how many of you, and you can add the food now so it is ready when you sit.",
      bulk: "For parties, the bulk page gives a price for the headcount straight away and sends the enquiry to the kitchen.",
      diet: "Jain means no root vegetables, no onion and no garlic. No onion no garlic keeps everything else. Both travel to the kitchen with the order.",
      pay: "Payment is at the restaurant or on delivery; this page only sends the order.",
      fallback: "I can help with the menu, the thali, tables, bulk orders and delivery. For anything else, call 96868 27272."
    },
    hi: {
      greeting: "मेन्यू, थाली, टेबल बुकिंग, बल्क ऑर्डर या डिलीवरी के बारे में पूछें।",
      menu: "यह मेन्यू एक उदाहरण है। रेस्टोरेंट की अपनी वेबसाइट नहीं है, इसलिए यहाँ के व्यंजन और कीमतें नमूने हैं।",
      hours: "व्हाइट गार्डन में लंच दोपहर 12 से 4 बजे और डिनर शाम 7 से रात 11 बजे तक, रोज़।",
      where: "पता: 425, 2nd ब्लॉक, 7th मेन, 80 फीट रोड, एचआरबीआर लेआउट 2nd ब्लॉक, कल्याण नगर, बेंगलुरु 560043।",
      phone: "रेस्टोरेंट का प्रकाशित नंबर 96868 27272 है।",
      order: "मेन्यू पेज पर कार्ट में डिश डालें, जैन या प्याज़-लहसुन रहित और तीखापन चुनें, फिर भेजें। टोकन नंबर मिलता है और किचन को तुरंत दिखता है।",
      thali: "थाली पेज पर दाल, सब्ज़ी, रोटी, चावल और मिठाई चुनें। प्लेट भरती जाती है और कीमत जुड़ती जाती है।",
      table: "टेबल पेज पर दिन, समय और लोगों की संख्या चुनें, और खाना अभी जोड़ सकते हैं।",
      bulk: "पार्टी के लिए बल्क पेज तुरंत कीमत देता है और पूछताछ किचन तक भेजता है।",
      diet: "जैन में कंद, प्याज़ और लहसुन नहीं। दोनों ऑर्डर के साथ किचन तक जाते हैं।",
      pay: "भुगतान रेस्टोरेंट में या डिलीवरी पर; यह पेज सिर्फ़ ऑर्डर भेजता है।",
      fallback: "मैं मेन्यू, थाली, टेबल, बल्क ऑर्डर और डिलीवरी में मदद कर सकता हूँ। बाकी के लिए 96868 27272 पर फोन करें।"
    },
    kn: {
      greeting: "ಮೆನು, ಥಾಲಿ, ಟೇಬಲ್ ಬುಕಿಂಗ್, ಬಲ್ಕ್ ಆರ್ಡರ್ ಅಥವಾ ಡೆಲಿವರಿ ಬಗ್ಗೆ ಕೇಳಿ.",
      menu: "ಇದು ಮಾದರಿ ಮೆನು. ರೆಸ್ಟೋರೆಂಟ್‌ಗೆ ಸ್ವಂತ ವೆಬ್‌ಸೈಟ್ ಇಲ್ಲ, ಹಾಗಾಗಿ ಇಲ್ಲಿನ ವಿವರಣೆ ಮತ್ತು ಬೆಲೆಗಳು ಮಾದರಿ.",
      hours: "ವೈಟ್ ಗಾರ್ಡನ್‌ನಲ್ಲಿ ಊಟ ಮಧ್ಯಾಹ್ನ 12 ರಿಂದ 4 ರವರೆಗೆ, ರಾತ್ರಿ ಊಟ 7 ರಿಂದ 11 ರವರೆಗೆ, ಪ್ರತಿದಿನ.",
      where: "ವಿಳಾಸ: 425, 2ನೇ ಬ್ಲಾಕ್, 7ನೇ ಮೇನ್, 80 ಫೀಟ್ ರೋಡ್, ಎಚ್‌ಆರ್‌ಬಿಆರ್ ಲೇಔಟ್ 2ನೇ ಬ್ಲಾಕ್, ಕಲ್ಯಾಣ ನಗರ, ಬೆಂಗಳೂರು 560043.",
      phone: "ರೆಸ್ಟೋರೆಂಟ್‌ನ ಪ್ರಕಟಿತ ನಂಬರ್ 96868 27272.",
      order: "ಮೆನು ಪುಟದಲ್ಲಿ ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ, ಜೈನ್ ಅಥವಾ ಈರುಳ್ಳಿ-ಬೆಳ್ಳುಳ್ಳಿ ರಹಿತ ಮತ್ತು ಖಾರದ ಮಟ್ಟ ಆಯ್ಕೆ ಮಾಡಿ, ನಂತರ ಕಳುಹಿಸಿ. ಟೋಕನ್ ಸಂಖ್ಯೆ ಸಿಗುತ್ತದೆ.",
      thali: "ಥಾಲಿ ಪುಟದಲ್ಲಿ ದಾಲ್, ಪಲ್ಯ, ರೊಟ್ಟಿ, ಅನ್ನ ಮತ್ತು ಸಿಹಿ ಆಯ್ಕೆ ಮಾಡಿ. ತಟ್ಟೆ ತುಂಬುತ್ತದೆ, ಬೆಲೆ ಸೇರುತ್ತದೆ.",
      table: "ಟೇಬಲ್ ಪುಟದಲ್ಲಿ ದಿನ, ಸಮಯ ಮತ್ತು ಜನರ ಸಂಖ್ಯೆ ಆಯ್ಕೆ ಮಾಡಿ, ಊಟವನ್ನು ಈಗಲೇ ಸೇರಿಸಬಹುದು.",
      bulk: "ಪಾರ್ಟಿಗಳಿಗೆ ಬಲ್ಕ್ ಪುಟ ತಕ್ಷಣ ಬೆಲೆ ಕೊಡುತ್ತದೆ ಮತ್ತು ವಿಚಾರಣೆಯನ್ನು ಅಡುಗೆಮನೆಗೆ ಕಳುಹಿಸುತ್ತದೆ.",
      diet: "ಜೈನ್ ಎಂದರೆ ಗೆಡ್ಡೆ ತರಕಾರಿ, ಈರುಳ್ಳಿ, ಬೆಳ್ಳುಳ್ಳಿ ಇಲ್ಲ. ಎರಡೂ ಆರ್ಡರ್ ಜೊತೆ ಅಡುಗೆಮನೆಗೆ ಹೋಗುತ್ತದೆ.",
      pay: "ಪಾವತಿ ರೆಸ್ಟೋರೆಂಟ್‌ನಲ್ಲಿ ಅಥವಾ ಡೆಲಿವರಿಯಲ್ಲಿ; ಈ ಪುಟ ಕೇವಲ ಆರ್ಡರ್ ಕಳುಹಿಸುತ್ತದೆ.",
      fallback: "ಮೆನು, ಥಾಲಿ, ಟೇಬಲ್, ಬಲ್ಕ್ ಆರ್ಡರ್ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಬೇರೆ ವಿಷಯಕ್ಕೆ 96868 27272 ಗೆ ಕರೆ ಮಾಡಿ."
    }
  }
};
