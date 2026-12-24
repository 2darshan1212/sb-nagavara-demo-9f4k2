/* Little Baghdad, Kammanahalli. One file holds everything the restaurant
   may want to change: address, phone, hours, menu, prices, delivery areas
   and the assistant's answers. Every page reads this file.

   Where the facts come from:
   - Address, phone, hours, the two Zomato rating figures and the "Rs 1,000
     for two" line are from Little Baghdad's Zomato pages, read on 24 Dec 2026.
   - Dish names and prices are the restaurant's own listing on Zomato's order
     page, read the same day. They are delivery-menu prices and may differ
     from the printed card at the table.
   - Google's 4.5 is the score shown on the Google listing.
   - Delivery times, delivery charges and the GST line are examples. Nothing
     here measures the restaurant's real delivery radius. */

var CONFIG = {
  shop: {
    name: "Little Baghdad",
    kicker: "Arabian kitchen",
    area: "Kammanahalli",
    address: "44, Kullappa Circle Main Road, Kammanahalli, Bengaluru 560084",
    addressShort: "Kullappa Circle, Kammanahalli",
    phone: "+91 82173 63698",
    phoneRaw: "918217363698",
    hours: "12:30 pm to 12 midnight, every day",
    mapsQuery: "Little Baghdad, Kullappa Circle Main Road, Kammanahalli, Bengaluru",
    cuisines: "Shawarma, Arabian, grill, mandi, desserts"
  },

  /* The two numbers the whole pitch rests on. Read from Zomato, 24 Dec 2026. */
  ratings: {
    delivery: { score: "4.5", count: "11,200", short: "11.2K", label: "delivery ratings on Zomato" },
    dining: { score: "3.9", count: "98", short: "98", label: "dine-in ratings on Zomato" },
    google: { score: "4.5", label: "on Google" },
    costForTwo: "\u20b91,000",
    commissionPct: 30,
    commissionLine: "Zomato's commission is usually quoted around 30% of the order value. The exact rate sits in the restaurant's own contract."
  },

  disclaimer: "Prices, delivery times and delivery charges on this site are examples built from the restaurant's public listing. Little Baghdad confirms the real price and time when the order reaches them.",

  /* Delivery areas. Times are examples, not measured. */
  areas: [
    { id: "kammanahalli", name: "Kammanahalli", eta: "20 to 30 min" },
    { id: "kullappa", name: "Kullappa Circle side", eta: "15 to 25 min" },
    { id: "kalyan", name: "Kalyan Nagar", eta: "25 to 35 min" },
    { id: "hrbr", name: "HRBR Layout", eta: "25 to 35 min" },
    { id: "banaswadi", name: "Banaswadi", eta: "25 to 40 min" },
    { id: "hennur", name: "Hennur", eta: "30 to 45 min" },
    { id: "nagawara", name: "Nagawara", eta: "30 to 45 min" },
    { id: "rtnagar", name: "RT Nagar", eta: "30 to 45 min" }
  ],

  categories: [
    { id: "shawarma", name: "Shawarma" },
    { id: "grill", name: "Grill and tandoor" },
    { id: "mandi", name: "Mandi" },
    { id: "main", name: "Main course" },
    { id: "rolls", name: "Arabian rolls and pita" },
    { id: "salads", name: "Salads and dips" },
    { id: "bread", name: "Bread and sides" },
    { id: "drinks", name: "Drinks" }
  ],

  /* c = category, p = price in rupees, f = how many people one plate feeds.
     Names and prices: Little Baghdad's Zomato order page, 24 Dec 2026. */
  menu: [
    { i: "sh-roll", n: "Chicken Shawarma Roll", p: 159, c: "shawarma", f: 1, note: "The plain one. Chicken and mayo in a roll.", pop: 1 },
    { i: "sh-jumbo", n: "Chicken Shawarma Jumbo Roll", p: 229, c: "shawarma", f: 1, note: "The same roll, bigger." },
    { i: "sh-hummus", n: "Chicken Shawarma Hummus Roll", p: 179, c: "shawarma", f: 1, note: "Roll with a thick line of hummus inside." },
    { i: "sh-hummus-jumbo", n: "Chicken Shawarma Hummus Jumbo Roll", p: 249, c: "shawarma", f: 1 },
    { i: "sh-red", n: "Chicken Shawarma Red Hummus Roll", p: 199, c: "shawarma", f: 1, note: "The hummus version with their red hummus.", spicy: 1 },
    { i: "sh-samoon", n: "Samoon Shawarma", p: 239, c: "shawarma", f: 1, note: "Shawarma in Iraqi samoon bread instead of a thin roll." },
    { i: "sh-plate", n: "Chicken Shawarma Plate", p: 349, c: "shawarma", f: 2, note: "Chopped shawarma on a plate, eat it your way.", pop: 1 },
    { i: "sh-hummus-plate", n: "Hummus Shawarma Plate", p: 279, c: "shawarma", f: 2, note: "Shawarma on a bed of hummus with two mini kuboos." },
    { i: "sh-red-plate", n: "Red Hummus Shawarma Plate", p: 289, c: "shawarma", f: 2, spicy: 1 },
    { i: "sh-maria", n: "Chicken Shawarma Maria Meal", p: 299, c: "shawarma", f: 1, note: "Cheese-heavy shawarma meal with the pickles." },
    { i: "sh-arabita", n: "Chicken Shawarma Arabita Meal", p: 279, c: "shawarma", f: 1, note: "Six pieces, with the add-ons and pickles." },
    { i: "sh-family", n: "Family Shawarma Meal", p: 539, c: "shawarma", f: 4, note: "Twelve pieces. The one to order when the whole house is eating.", pop: 1 },
    { i: "sh-rositto", n: "Chicken Shawarma Rositto", p: 379, c: "shawarma", f: 1, note: "Mandi rice with shredded shawarma on top." },

    { i: "gr-alfaham", n: "Alfaham Chicken (Baghdadi)", p: 329, c: "grill", f: 2, note: "Their Baghdadi barbecue chicken. The dish the reviews keep naming.", pop: 1 },
    { i: "gr-red-alfaham", n: "Red Alfaham", p: 329, c: "grill", f: 2, note: "The same chicken in a red, hotter marinade.", spicy: 1 },
    { i: "gr-sheesh", n: "Chicken Sheesh Kebab, boneless", p: 409, c: "grill", f: 2, pop: 1 },
    { i: "gr-tawook", n: "Chicken Sheesh Tawook, boneless", p: 409, c: "grill", f: 2 },
    { i: "gr-tikka", n: "Chicken Tikka, boneless", p: 409, c: "grill", f: 2, spicy: 1 },
    { i: "gr-wings", n: "Chicken Wings", p: 389, c: "grill", f: 2 },
    { i: "gr-spicy-wings", n: "Spicy Indian Wings", p: 399, c: "grill", f: 2, spicy: 1 },
    { i: "gr-moroccon", n: "Moroccon Chilli Chicken", p: 329, c: "grill", f: 2, note: "Creamy and cheesy, with a chilli bite.", spicy: 1 },
    { i: "gr-mutton-sheesh", n: "Mutton Sheesh Kebab, boneless", p: 539, c: "grill", f: 2 },
    { i: "gr-ribs", n: "Mutton Ribs", p: 679, c: "grill", f: 2, note: "Slow cooked over the fire." },
    { i: "gr-iskendar", n: "Iskendar Kebab Mutton", p: 675, c: "grill", f: 2 },
    { i: "gr-chicken-platter", n: "Chicken Meat Platter", p: 619, c: "grill", f: 3, note: "Sheesh kebab, tawook and wings on one plate." },
    { i: "gr-chicken-meat", n: "Chicken-meat Platter", p: 969, c: "grill", f: 4, note: "Kebab, tawook, alfaham, red alfaham and wings." },
    { i: "gr-mixed", n: "Mixed Meat Platter", p: 1099, c: "grill", f: 5, note: "Everything on the grill, chicken and mutton both.", pop: 1 },

    { i: "md-chicken", n: "Mandi Chicken", p: 399, c: "mandi", f: 1, note: "Mandi rice with a slow cooked chicken piece, and the sides.", pop: 1 },
    { i: "md-alfaham", n: "Alfaham Mandi Chicken", p: 409, c: "mandi", f: 1, note: "Mandi rice with their Baghdadi alfaham.", pop: 1 },
    { i: "md-red", n: "Red Alfaham Mandi", p: 419, c: "mandi", f: 1, spicy: 1 },
    { i: "md-mutton", n: "Mandi Mutton", p: 519, c: "mandi", f: 1, note: "Mandi rice with a slow cooked mutton piece." },
    { i: "md-sheesh", n: "Mandi with Chicken Sheesh Kebab", p: 489, c: "mandi", f: 1 },
    { i: "md-mutton-sheesh", n: "Mandi with Mutton Sheesh Kebab", p: 599, c: "mandi", f: 1 },
    { i: "md-mixed-sheesh", n: "Mandi with Mixed Sheesh Kebab", p: 499, c: "mandi", f: 1, note: "One chicken and one mutton kebab." },
    { i: "md-moroccon", n: "Mandi Moroccon Chilli", p: 419, c: "mandi", f: 1, spicy: 1 },
    { i: "md-sultan", n: "Sultan Baghdad", p: 1379, c: "mandi", f: 5, note: "The large one. For a table, not a person." },
    { i: "md-chicken-sultan", n: "Chicken Sultan Baghdad", p: 1239, c: "mandi", f: 4 },

    { i: "mc-kozi", n: "Kozi Chicken", p: 389, c: "main", f: 1, note: "Quarter chicken with half mandi rice." },
    { i: "mc-kozi-mutton", n: "Kozi Mutton", p: 549, c: "main", f: 1 },
    { i: "mc-muqluba", n: "Muqluba Chicken", p: 389, c: "main", f: 1, note: "Rice and chicken cooked together, turned out of the pot." },
    { i: "mc-muqluba-mutton", n: "Muqluba Mutton", p: 549, c: "main", f: 1 },
    { i: "mc-tashrib", n: "Tashrib Chicken", p: 379, c: "main", f: 1, note: "Kuboos soaked in chicken broth with a chicken piece." },
    { i: "mc-tashrib-mutton", n: "Tashrib Mutton", p: 509, c: "main", f: 1 },
    { i: "mc-dalemia", n: "Dalemia Chicken", p: 409, c: "main", f: 1, note: "Kuboos and basmati rice under a chicken broth." },
    { i: "mc-dalemia-mutton", n: "Dalemia Mutton", p: 549, c: "main", f: 1 },

    { i: "rl-sheesh", n: "Chicken Sheesh Kebab Roll", p: 249, c: "rolls", f: 1 },
    { i: "rl-tawook", n: "Chicken Sheesh Tawook Roll", p: 249, c: "rolls", f: 1 },
    { i: "rl-tikka", n: "Chicken Sheesh Tikka Roll", p: 249, c: "rolls", f: 1, spicy: 1 },
    { i: "rl-mutton", n: "Mutton Sheesh Kebab Roll", p: 319, c: "rolls", f: 1 },
    { i: "pt-sheesh", n: "Chicken Sheesh Kebab Sandwich", p: 249, c: "rolls", f: 1, note: "The kebab in pita bread instead of a roll." },
    { i: "pt-tawook", n: "Chicken Sheesh Tawook Sandwich", p: 249, c: "rolls", f: 1 },
    { i: "pt-tikka", n: "Chicken Sheesh Tikka Sandwich", p: 249, c: "rolls", f: 1, spicy: 1 },
    { i: "pt-mutton", n: "Mutton Sheesh Kebab Sandwich", p: 319, c: "rolls", f: 1 },

    { i: "sl-hummus", n: "Hummus", p: 199, c: "salads", f: 2, veg: 1, note: "Iraqi style, with tahini, garlic and lemon." },
    { i: "sl-muttabal", n: "Muttabal", p: 199, c: "salads", f: 2, veg: 1, note: "Charred eggplant, tahini, garlic." },
    { i: "sl-fatoo", n: "Fatoo", p: 279, c: "salads", f: 2, veg: 1, note: "Greens, tomato, cucumber, their dressing." },
    { i: "sl-bazenjani", n: "Bazenjani", p: 139, c: "salads", f: 1, veg: 1, note: "Grilled eggplant with mixed vegetables." },
    { i: "sl-jajek", n: "Jajek", p: 109, c: "salads", f: 1, veg: 1, note: "Curd, Iraqi mint, cucumber. Cooling." },
    { i: "sl-shawarma", n: "Chicken Shawarma Salad", p: 409, c: "salads", f: 1 },
    { i: "sl-kebab", n: "Chicken Sheesh Kebab Salad", p: 409, c: "salads", f: 1 },
    { i: "sl-mutton", n: "Mutton Sheesh Kebab Salad", p: 539, c: "salads", f: 1 },

    { i: "br-khuboos", n: "Khuboos", p: 45, c: "bread", f: 1, veg: 1, note: "Iraqi bread, the one that comes with the grill." },
    { i: "br-mini", n: "Mini Kuboos", p: 25, c: "bread", f: 1, veg: 1 },
    { i: "br-samoon", n: "Pita Bread, Samoon", p: 45, c: "bread", f: 1, veg: 1 },
    { i: "br-rumali", n: "Rumali Roti", p: 35, c: "bread", f: 1, veg: 1 },
    { i: "br-torshi", n: "Torshi, pickled vegetables", p: 139, c: "bread", f: 2, veg: 1 },
    { i: "br-mini-torshi", n: "Mini Torshi", p: 35, c: "bread", f: 1, veg: 1 },
    { i: "br-white-dip", n: "White Garlic Dip", p: 29, c: "bread", f: 1, veg: 1 },
    { i: "br-orange-dip", n: "Orange Garlic Dip", p: 29, c: "bread", f: 1, veg: 1 },
    { i: "br-mandi-chicken", n: "Mandi Chicken Piece", p: 209, c: "bread", f: 1, note: "Just the slow cooked piece, no rice." },
    { i: "br-mandi-mutton", n: "Mandi Mutton Piece", p: 349, c: "bread", f: 1 },

    { i: "dr-laban", n: "Laban", p: 139, c: "drinks", f: 1, veg: 1, note: "Iraqi buttermilk with mint, not sweet." },
    { i: "dr-mint-lemon", n: "Mint Lemon Juice", p: 109, c: "drinks", f: 1, veg: 1 },
    { i: "dr-litchee", n: "Litchee Cooler", p: 129, c: "drinks", f: 1, veg: 1 },
    { i: "dr-pulp-grape", n: "Pulp Grape", p: 129, c: "drinks", f: 1, veg: 1 },
    { i: "dr-mango-kiwi", n: "Mango Kiwi", p: 109, c: "drinks", f: 1, veg: 1 },
    { i: "dr-watermelon", n: "Watermelon", p: 109, c: "drinks", f: 1, veg: 1 },
    { i: "dr-pulpy-mango", n: "Pulpy Mango", p: 99, c: "drinks", f: 1, veg: 1 },
    { i: "dr-pulpy-guava", n: "Pulpy Guava", p: 99, c: "drinks", f: 1, veg: 1 }
  ],

  /* Platter builder: how a headcount turns into a plate count. */
  platter: {
    sizes: [2, 4, 6, 8, 10],
    line: "Pick what goes on the table. The platter fills as you add, and the price adds up under it.",
    rule: "A mandi or a plate of shawarma feeds one. A grill plate feeds two. Bread, dips and drinks go on the table without counting towards the headcount.",
    presets: {
      2: ["md-chicken", "sh-roll", "sl-hummus", "br-khuboos"],
      4: ["md-alfaham", "gr-sheesh", "sh-roll", "sl-hummus", "br-khuboos", "dr-laban"],
      6: ["md-alfaham", "md-mutton", "gr-sheesh", "sh-plate", "sl-hummus", "sl-fatoo", "br-khuboos", "dr-laban"],
      10: ["md-alfaham", "md-mutton", "gr-mixed", "md-sheesh", "sh-plate", "sl-hummus", "sl-fatoo", "sl-muttabal", "br-khuboos", "br-torshi", "dr-laban"],
      8: ["md-alfaham", "md-mutton", "gr-mixed", "sh-roll", "sl-hummus", "sl-fatoo", "br-khuboos", "dr-laban"]
    }
  },

  /* Orders the kitchen screen shows when there is nothing real in it yet. */
  sampleOrders: [
    { id: "LB-1041", name: "Rakesh", phone: "98450 00000", area: "Kalyan Nagar", at: "8:12 pm", status: "cooking", total: 956, items: [{ n: "Alfaham Mandi Chicken", q: 1, p: 409 }, { n: "Chicken Shawarma Roll", q: 2, p: 159 }, { n: "Laban", q: 1, p: 139 }, { n: "Khuboos", q: 2, p: 45 }] },
    { id: "LB-1042", name: "Fathima", phone: "99001 00000", area: "Kammanahalli", at: "8:20 pm", status: "new", total: 1149, items: [{ n: "Mixed Meat Platter", q: 1, p: 1099 }, { n: "Mini Kuboos", q: 2, p: 25 }] }
  ],

  /* Assistant answers, in three languages, from this file only. */
  facts: {
    en: {
      greeting: "Ask me the menu, a price, the timings, delivery or how to order.",
      timings: "Little Baghdad is open 12:30 pm to 12 midnight, every day.",
      where: "44, Kullappa Circle Main Road, Kammanahalli, Bengaluru 560084. It is on the Kullappa Circle side, easy to find.",
      phone: "The number is +91 82173 63698. Call them for anything this page cannot answer.",
      delivery: "They deliver around Kammanahalli, Kalyan Nagar, HRBR Layout, Banaswadi, Hennur, Nagawara and RT Nagar. The times on this page are examples; the kitchen confirms the real time on WhatsApp.",
      order: "Pick what you want on the menu page, then send the order. It opens WhatsApp with the order already written, with an order number, so the kitchen sees it and calls you back if something is missing.",
      money: "Almost every order here comes through an app that takes a cut of about 30%. Ordering on this page sends the message straight to the restaurant, so the full amount stays with them.",
      platter: "The family platter page builds a table for 2 to 10 people: pick the dishes, watch it fill, and the price adds up as you go.",
      repeat: "If you have ordered on this phone before, the home page has a Repeat last order button that puts the same thing back in the cart.",
      popular: "The ones people order most: Alfaham Chicken, Mandi Chicken, Chicken Shawarma Plate, Mixed Meat Platter and the Family Shawarma Meal.",
      veg: "The vegetarian side of the menu is hummus, muttabal, fatoo, bazenjani, jajek, the breads and the drinks. The grill is chicken and mutton.",
      spicy: "The red alfaham, red hummus, tikka, Moroccon chilli and the spicy wings are the hot ones. Say mild when you order and the kitchen will go easy.",
      fallback: "I can help with the menu, prices, timings, the address, delivery areas and ordering. For anything else, call +91 82173 63698."
    },
    hi: {
      greeting: "मेन्यू, दाम, समय, डिलीवरी या ऑर्डर के बारे में पूछिए।",
      timings: "लिटिल बगदाद रोज़ दोपहर 12:30 से रात 12 बजे तक खुला है।",
      where: "44, कुल्लप्पा सर्कल मेन रोड, कम्मनहल्ली, बेंगलुरु 560084।",
      phone: "नंबर +91 82173 63698 है। जो इस पेज से नहीं पता चले, उसके लिए वहाँ फोन करें।",
      delivery: "डिलीवरी कम्मनहल्ली, कल्याण नगर, HRBR लेआउट, बनसवाड़ी, हेन्नूर, नगवारा और आरटी नगर के आसपास होती है। इस पेज पर लिखा समय उदाहरण है, असली समय रसोई व्हाट्सऐप पर बताएगी।",
      order: "मेन्यू पेज पर सामान चुनिए और ऑर्डर भेजिए। व्हाट्सऐप खुलेगा जिसमें ऑर्डर नंबर के साथ पूरा ऑर्डर लिखा होगा।",
      money: "यहाँ लगभग हर ऑर्डर ऐप से आता है जो करीब 30% काट लेता है। इस पेज से ऑर्डर सीधे रेस्टोरेंट को जाता है, पूरा पैसा उनका रहता है।",
      platter: "फैमिली प्लेटर पेज 2 से 10 लोगों की थाली बनाता है: चुनिए, थाली भरती दिखेगी, दाम साथ में जुड़ते जाएँगे।",
      repeat: "अगर इस फोन से पहले ऑर्डर किया है, तो होम पेज पर Repeat last order बटन वही ऑर्डर फिर से कार्ट में डाल देगा।",
      popular: "सबसे ज़्यादा ऑर्डर: अलफहम चिकन, मंडी चिकन, चिकन शवरमा प्लेट, मिक्स्ड मीट प्लेटर और फैमिली शवरमा मील।",
      veg: "वेज में हम्मस, मुत्तबल, फटू, बाज़ेंजानी, जाजेक, ब्रेड और ड्रिंक्स हैं। ग्रिल चिकन और मटन की है।",
      spicy: "रेड अलफहम, रेड हम्मस, टिक्का, मोरक्कन चिली और स्पाइसी विंग्स तीखे हैं। ऑर्डर में mild लिखिए तो कम तीखा आएगा।",
      fallback: "मैं मेन्यू, दाम, समय, पता, डिलीवरी और ऑर्डर में मदद कर सकता हूँ। बाकी के लिए +91 82173 63698 पर फोन करें।"
    },
    kn: {
      greeting: "ಮೆನು, ಬೆಲೆ, ಸಮಯ, ಡೆಲಿವರಿ ಅಥವಾ ಆರ್ಡರ್ ಬಗ್ಗೆ ಕೇಳಿ.",
      timings: "ಲಿಟಲ್ ಬಾಗ್ದಾದ್ ಪ್ರತಿದಿನ ಮಧ್ಯಾಹ್ನ 12:30 ರಿಂದ ರಾತ್ರಿ 12 ರವರೆಗೆ ತೆರೆದಿರುತ್ತದೆ.",
      where: "44, ಕುಲ್ಲಪ್ಪ ಸರ್ಕಲ್ ಮುಖ್ಯ ರಸ್ತೆ, ಕಮ್ಮನಹಳ್ಳಿ, ಬೆಂಗಳೂರು 560084.",
      phone: "ನಂಬರ್ +91 82173 63698. ಈ ಪುಟದಲ್ಲಿ ಇಲ್ಲದ ವಿಷಯಕ್ಕೆ ಅಲ್ಲಿಗೆ ಕರೆ ಮಾಡಿ.",
      delivery: "ಕಮ್ಮನಹಳ್ಳಿ, ಕಲ್ಯಾಣ ನಗರ, HRBR ಲೇಔಟ್, ಬನಶ್ವಾಡಿ, ಹೆನ್ನೂರು, ನಗವಾರ ಮತ್ತು ಆರ್‌ಟಿ ನಗರದ ಸುತ್ತ ಡೆಲಿವರಿ ಇದೆ. ಈ ಪುಟದ ಸಮಯ ಉದಾಹರಣೆ, ನಿಜವಾದ ಸಮಯವನ್ನು ಅಡುಗೆಮನೆ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹೇಳುತ್ತದೆ.",
      order: "ಮೆನು ಪುಟದಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿ ಆರ್ಡರ್ ಕಳುಹಿಸಿ. ಆರ್ಡರ್ ನಂಬರ್ ಸಹಿತ ಪೂರ್ತಿ ಆರ್ಡರ್ ಬರೆದ ವಾಟ್ಸಾಪ್ ತೆರೆಯುತ್ತದೆ.",
      money: "ಇಲ್ಲಿ ಬಹುತೇಕ ಎಲ್ಲಾ ಆರ್ಡರ್ ಸುಮಾರು 30% ಕಡಿತ ಮಾಡುವ ಆಪ್ ಮೂಲಕ ಬರುತ್ತದೆ. ಈ ಪುಟದಿಂದ ಆರ್ಡರ್ ನೇರವಾಗಿ ರೆಸ್ಟೋರೆಂಟ್‌ಗೆ ಹೋಗುತ್ತದೆ, ಪೂರ್ತಿ ಹಣ ಅವರದೇ.",
      platter: "ಫ್ಯಾಮಿಲಿ ಪ್ಲಾಟರ್ ಪುಟ 2 ರಿಂದ 10 ಜನರ ಥಾಲಿ ಮಾಡುತ್ತದೆ: ಆಯ್ಕೆ ಮಾಡಿ, ಥಾಲಿ ತುಂಬುವುದನ್ನು ನೋಡಿ, ಬೆಲೆ ಜೊತೆಗೆ ಸೇರುತ್ತದೆ.",
      repeat: "ಈ ಫೋನ್‌ನಿಂದ ಹಿಂದೆ ಆರ್ಡರ್ ಮಾಡಿದ್ದರೆ, ಹೋಮ್ ಪುಟದ Repeat last order ಬಟನ್ ಅದೇ ಆರ್ಡರ್ ಮತ್ತೆ ಕಾರ್ಟ್‌ಗೆ ಹಾಕುತ್ತದೆ.",
      popular: "ಹೆಚ್ಚು ಆರ್ಡರ್ ಆಗುವವು: ಅಲ್ಫಹಮ್ ಚಿಕನ್, ಮಂಡಿ ಚಿಕನ್, ಚಿಕನ್ ಶವರ್ಮಾ ಪ್ಲೇಟ್, ಮಿಕ್ಸ್‌ಡ್ ಮೀಟ್ ಪ್ಲಾಟರ್ ಮತ್ತು ಫ್ಯಾಮಿಲಿ ಶವರ್ಮಾ ಮೀಲ್.",
      veg: "ಸಸ್ಯಾಹಾರದಲ್ಲಿ ಹಮ್ಮಸ್, ಮುತ್ತಬಲ್, ಫಟೂ, ಬಾಜೆಂಜಾನಿ, ಜಾಜೆಕ್, ಬ್ರೆಡ್ ಮತ್ತು ಪಾನೀಯಗಳಿವೆ. ಗ್ರಿಲ್ ಚಿಕನ್ ಮತ್ತು ಮಟನ್.",
      spicy: "ರೆಡ್ ಅಲ್ಫಹಮ್, ರೆಡ್ ಹಮ್ಮಸ್, ಟಿಕ್ಕಾ, ಮೊರೊಕ್ಕನ್ ಚಿಲ್ಲಿ ಮತ್ತು ಸ್ಪೈಸಿ ವಿಂಗ್ಸ್ ಖಾರ. ಆರ್ಡರ್‌ನಲ್ಲಿ mild ಬರೆಯಿರಿ, ಕಡಿಮೆ ಖಾರ ಮಾಡುತ್ತಾರೆ.",
      fallback: "ಮೆನು, ಬೆಲೆ, ಸಮಯ, ವಿಳಾಸ, ಡೆಲಿವರಿ ಮತ್ತು ಆರ್ಡರ್ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಬೇರೆ ವಿಷಯಕ್ಕೆ +91 82173 63698 ಗೆ ಕರೆ ಮಾಡಿ."
    }
  }
};
