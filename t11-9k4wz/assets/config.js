/* The Eleven Cakes & More, HRBR Layout 1st Block, Kalyan Nagar.
   Everything the shop may change lives in this file.

   What is the shop's own, checked on 24 December 2026:
   - the address, the phone number and the 10 am to 10 pm hours (Zomato listing)
   - the 28 cakes and the four price bands (the shop's Zomato menu)
   - the ratings: 4.7 on Google, 4.7 from 356 ratings on Swiggy,
     4.2 delivery rating from 65 ratings on Zomato

   What is an example and is marked as one on every page:
   - the 1 kg and 1.5 kg prices, the eggless charge, the delivery charge,
     the notice period, the advance, and every order on the front desk. */
var CONFIG = {
  shop: {
    slug: "eleven",
    name: "The Eleven Cakes & More",
    short: "The Eleven",
    address: "9M-311, 9th Main Road, HRBR Layout 1st Block, Kalyan Nagar, Bengaluru 560043",
    area: "HRBR Layout 1st Block, Kalyan Nagar",
    phone1: "89517 13322",
    phone1raw: "918951713322",
    hoursLine: "10:00 am to 10:00 pm, all seven days",
    opensHour: 10,
    closesHour: 22,
    reviews: [
      { source: "Google", score: "4.7" },
      { source: "Swiggy", score: "4.7", note: "356 ratings" },
      { source: "Zomato delivery", score: "4.2", note: "65 ratings" }
    ],
    costForTwo: "₹500 for two on Zomato",
    /* The shop's UPI ID is not public, so it is left empty. Put it here and the
       advance button starts opening the shop's own UPI app. */
    upiId: "",
    /* Cake orders come in on the phone. No website, no online ordering. */
    orderNote: "Cake orders come in on the phone, and the phone is answered between 10 am and 10 pm."
  },

  disclaimer: "Prices, sizes, the eggless charge, the delivery charge, the notice period and the advance on this site are examples. The shop confirms the real amount on the phone before the cake goes into the oven.",

  /* The four bands on the shop's Zomato menu, with the 500 g price. */
  tiers: [
    { id: "universal", name: "Universal Cakes", note: "The everyday list, seven of them." },
    { id: "classic", name: "Classic Cakes", note: "A step up: truffle, strawberry, Swiss chocolate, coffee." },
    { id: "premium", name: "Premium Cakes", note: "Belgian chocolate, mango, tiramisu, berry." },
    { id: "exotic", name: "Premium Exotic Cakes", note: "The decorated ones: KitKat, Oreo, red velvet, Death by Chocolate." }
  ],

  /* All 28 cakes and their 500 g prices, exactly as the shop lists them on
     Zomato. The flavour line only says what the name says. */
  cakes: [
    { id: "blackcurrant", name: "Blackcurrant Cake", tier: "universal", price: 518, line: "Blackcurrant through the cream" },
    { id: "butterscotch", name: "Butterscotch Cake", tier: "universal", price: 518, line: "Butterscotch, the old favourite" },
    { id: "black-forest", name: "Black Forest Cake", tier: "universal", price: 518, line: "Cherry and cream" },
    { id: "choco-vanilla", name: "Choco Vanilla Cake", tier: "universal", price: 518, line: "Chocolate and vanilla together" },
    { id: "pink-guava", name: "Pink Guava Cake", tier: "universal", price: 518, line: "Pink guava" },
    { id: "pineapple", name: "Pineapple Cake", tier: "universal", price: 518, line: "Pineapple" },
    { id: "white-forest", name: "White Forest Cake", tier: "universal", price: 518, line: "White chocolate and cherry" },
    { id: "blueberry", name: "Blueberry Cake", tier: "classic", price: 583, line: "Blueberry" },
    { id: "choco-fantasy", name: "Choco Fantasy Cake", tier: "classic", price: 583, line: "All chocolate" },
    { id: "chocolate-globe", name: "Chocolate Globe Cake", tier: "classic", price: 583, line: "A chocolate globe on top" },
    { id: "chocolate-truffle", name: "Chocolate Truffle Cake", tier: "classic", price: 583, line: "Truffle, dense and dark" },
    { id: "strawberry", name: "Strawberry Cake", tier: "classic", price: 583, line: "Strawberry" },
    { id: "swiss-chocolate", name: "Swiss Chocolate Cake", tier: "classic", price: 583, line: "Swiss chocolate" },
    { id: "coffee", name: "Coffee Cake", tier: "classic", price: 583, line: "Coffee" },
    { id: "belgian", name: "Belgian Chocolate Cake", tier: "premium", price: 768, line: "Belgian chocolate" },
    { id: "berry-verry", name: "Berry Verry Cake", tier: "premium", price: 768, line: "Mixed berries" },
    { id: "choco-strawberry", name: "Choco Strawberry Cake", tier: "premium", price: 768, line: "Chocolate and strawberry" },
    { id: "choco-chips", name: "Choco Chips Cake", tier: "premium", price: 768, line: "Chocolate chips through the sponge" },
    { id: "coffee-walnut", name: "Coffee Walnut Cake", tier: "premium", price: 768, line: "Coffee and walnut" },
    { id: "mango", name: "Mango Cake", tier: "premium", price: 768, line: "Mango" },
    { id: "mango-blueberry", name: "Mango and Blueberry Cake", tier: "premium", price: 768, line: "Mango and blueberry" },
    { id: "tiramisu", name: "Tiramisu Cake", tier: "premium", price: 768, line: "Tiramisu" },
    { id: "death-by-chocolate", name: "Death by Chocolate Cake", tier: "exotic", price: 768, line: "Chocolate on chocolate" },
    { id: "kitkat", name: "KitKat Cake", tier: "exotic", price: 768, line: "KitKat on top" },
    { id: "oreo", name: "Oreo Cake", tier: "exotic", price: 768, line: "Oreo through the cream" },
    { id: "red-chocolate", name: "Red Chocolate Cake", tier: "exotic", price: 768, line: "Red chocolate" },
    { id: "roasted-almond", name: "Roasted Almond Cake", tier: "exotic", price: 768, line: "Roasted almond" },
    { id: "red-velvet", name: "Red Velvet Cheese Cream Cake", tier: "exotic", price: 768, line: "Red velvet with cream cheese" }
  ],

  /* The rest of the Zomato menu, by count. The cakes are the business; this is
     here so a customer who asks about a burger is not sent away. */
  alsoOnMenu: [
    { name: "Burgers and sandwiches", count: 11, price: "₹179 to ₹209 on Zomato" },
    { name: "Quick bites", count: 8, price: "₹154 to ₹167 on Zomato" },
    { name: "Waffles", count: 4, price: "on the Zomato menu" },
    { name: "Donuts", count: 1, price: "on the Zomato menu" },
    { name: "Brownies", count: 2, price: "on the Zomato menu" }
  ],

  /* 500 g is the size the shop lists. The other two are examples: the
     multiplier is a guess at how the shop would price a bigger cake. */
  sizes: [
    { id: "500", label: "500 g", mult: 1, real: true, note: "The size the shop lists on Zomato" },
    { id: "1000", label: "1 kg", mult: 1.9, real: false, note: "Example price" },
    { id: "1500", label: "1.5 kg", mult: 2.7, real: false, note: "Example price" }
  ],

  egg: { egglessAdd: 50, note: "The eggless charge is an example" },

  message: { limit: 25, note: "The limit and the writing are examples; the shop confirms what it can fit on the cake" },

  delivery: { charge: 60, radiusKm: 5, note: "The delivery charge and the radius are examples" },

  advance: { pct: 50, note: "A 50% advance is an example of how the shop could hold a date" },

  lead: { days: 2, note: "Two days' notice is an example; the shop confirms the date on the phone" },

  /* Pickup and delivery slots, every half hour through the shop's day. */
  slotFrom: 10,
  slotTo: 21.5,

  /* The 3D cake's colours, one pair per cake: the icing and the sponge.
     These are a reading of each cake's name, not colours the shop publishes. */
  cake3d: {
    palette: {
      "blackcurrant":     { icing: "#8d4b6d", sponge: "#6d3550" },
      "butterscotch":     { icing: "#e8c08a", sponge: "#d9a05b" },
      "black-forest":     { icing: "#fdf3ea", sponge: "#4a2b1c" },
      "choco-vanilla":    { icing: "#fdf3ea", sponge: "#5a3524" },
      "pink-guava":       { icing: "#f5a9a2", sponge: "#f7cfc0" },
      "pineapple":        { icing: "#f8dd8a", sponge: "#f6d79a" },
      "white-forest":     { icing: "#fffdf8", sponge: "#f2e2c8" },
      "blueberry":        { icing: "#7c5a86", sponge: "#e6d7ea" },
      "choco-fantasy":    { icing: "#5a3524", sponge: "#4a2b1c" },
      "chocolate-globe":  { icing: "#4a2b1c", sponge: "#4a2b1c" },
      "chocolate-truffle":{ icing: "#3f241a", sponge: "#4a2b1c" },
      "strawberry":       { icing: "#f2b8bd", sponge: "#f7d9c9" },
      "swiss-chocolate":  { icing: "#6b4331", sponge: "#5a3524" },
      "coffee":           { icing: "#c9a883", sponge: "#b98b5e" },
      "belgian":          { icing: "#4a2b1c", sponge: "#3f241a" },
      "berry-verry":      { icing: "#8d4b6d", sponge: "#e6d7ea" },
      "choco-strawberry": { icing: "#f2b8bd", sponge: "#5a3524" },
      "choco-chips":      { icing: "#6b4331", sponge: "#f0d9b5" },
      "coffee-walnut":    { icing: "#c9a883", sponge: "#b98b5e" },
      "mango":            { icing: "#f8dd8a", sponge: "#f6d79a" },
      "mango-blueberry":  { icing: "#f8dd8a", sponge: "#e6d7ea" },
      "tiramisu":         { icing: "#e8d3b0", sponge: "#c9a883" },
      "death-by-chocolate":{ icing: "#3a2117", sponge: "#3f241a" },
      "kitkat":           { icing: "#5a3524", sponge: "#4a2b1c" },
      "oreo":             { icing: "#4a2b1c", sponge: "#e8ded2" },
      "red-chocolate":    { icing: "#a8353f", sponge: "#8e2b34" },
      "roasted-almond":   { icing: "#e5cfa8", sponge: "#d9bf93" },
      "red-velvet":       { icing: "#f6ece2", sponge: "#8e2b34" }
    }
  },

  deskSample: [
    { id: "sample-1", sample: true, name: "Rekha (example)", phone: "", cake: "Black Forest Cake", size: "1 kg", egg: "With egg", message: "Happy Birthday Asha", when: "today", time: "6:00 pm", mode: "Pickup", total: 1094, advance: 547, status: "Confirmed" },
    { id: "sample-2", sample: true, name: "Imran (example)", phone: "", cake: "Belgian Chocolate Cake", size: "500 g", egg: "Eggless", message: "For Ammi", when: "today", time: "8:30 pm", mode: "Delivery", total: 878, advance: 439, status: "New" },
    { id: "sample-3", sample: true, name: "Sneha (example)", phone: "", cake: "KitKat Cake", size: "1.5 kg", egg: "With egg", message: "Congratulations", when: "tomorrow", time: "12:00 pm", mode: "Pickup", total: 2204, advance: 1102, status: "Confirmed" }
  ],

  followUpLoop: [
    { when: "The morning of", head: "WhatsApp to the customer", text: "Your {cake} is going in this morning for {time} today. The name on it reads \"{message}\". Reply here if anything is wrong." },
    { when: "An hour before", head: "Ready message", text: "Your cake is boxed and ready. Balance {balance} at the counter. The shop is open till 10 pm." },
    { when: "The next week", head: "Birthday file", text: "One line saved with the date: what they ordered, for whom, and the number. Next year the shop calls first." }
  ],

  facts: {
    en: {
      greeting: "Ask me about a cake, the price, the eggless option, the date or the advance.",
      cakes: "The shop lists 28 cakes. Universal Cakes at ₹518 for 500 g: Blackcurrant, Butterscotch, Black Forest, Choco Vanilla, Pink Guava, Pineapple, White Forest. Classic at ₹583: Blueberry, Choco Fantasy, Chocolate Globe, Chocolate Truffle, Strawberry, Swiss Chocolate, Coffee. Premium at ₹768: Belgian Chocolate, Berry Verry, Choco Strawberry, Choco Chips, Coffee Walnut, Mango, Mango and Blueberry, Tiramisu. Premium Exotic at ₹768: Death by Chocolate, KitKat, Oreo, Red Chocolate, Roasted Almond, Red Velvet Cheese Cream.",
      count: "28 cakes, in four bands: 7 Universal at ₹518, 7 Classic at ₹583, 8 Premium and 6 Premium Exotic at ₹768. Those are the shop's 500 g prices from its Zomato menu.",
      cheapest: "The cheapest cakes are the seven Universal ones at ₹518 for 500 g: Blackcurrant, Butterscotch, Black Forest, Choco Vanilla, Pink Guava, Pineapple and White Forest.",
      eggless: "You pick with egg or eggless in the cake builder. The eggless charge on this site is an example; the shop confirms it on the phone.",
      message: "Yes, a message goes on the cake. Type it in the builder and it goes into the WhatsApp message with the order. This site allows 25 characters as an example; the shop confirms what fits.",
      photo: "You can pick a reference photo in the builder and see it on the card. A website cannot post the photo into WhatsApp by itself, so the order message says the photo follows in the chat. On a phone, the share button sends the photo with the message.",
      advance: "This site shows a 50% advance as an example, and the balance at pickup or delivery. The shop collects the advance on UPI or at the counter.",
      date: "Cakes are ordered for a day and a time, not for now. Pick the date and the slot in the builder. Two days' notice is an example on this site; the shop confirms the date on the phone.",
      hours: "The shop is open 10 am to 10 pm, all seven days. Cake orders are taken on the phone in those hours.",
      where: "9M-311, 9th Main Road, HRBR Layout 1st Block, Kalyan Nagar, Bengaluru 560043.",
      phone: "The shop's number is 89517 13322.",
      night: "The shop closes at 10 pm and the phone is not answered after that. This page takes the order at any hour and hands it to the shop in the morning.",
      ratings: "4.7 on Google, 4.7 from 356 ratings on Swiggy, and a 4.2 delivery rating from 65 ratings on Zomato.",
      other: "The menu also has 11 burgers and sandwiches, 8 quick bites, 4 waffles, 1 donut and 2 brownies. This page is built around the cakes.",
      fallback: "I can help with the cakes, the prices, the eggless option, the date and the advance. For anything else, call 89517 13322 between 10 am and 10 pm."
    },
    hi: {
      greeting: "केक, कीमत, एगलेस, तारीख या एडवांस के बारे में पूछें।",
      cakes: "दुकान पर 28 केक हैं। यूनिवर्सल ₹518 (500 ग्राम): ब्लैककरंट, बटरस्कॉच, ब्लैक फॉरेस्ट, चोको वनीला, पिंक ग्वावा, पाइनएप्पल, व्हाइट फॉरेस्ट। क्लासिक ₹583: ब्लूबेरी, चोको फैंटेसी, चॉकलेट ग्लोब, चॉकलेट ट्रफल, स्ट्रॉबेरी, स्विस चॉकलेट, कॉफी। प्रीमियम ₹768: बेल्जियन चॉकलेट, बेरी वेरी, चोको स्ट्रॉबेरी, चोको चिप्स, कॉफी वॉलनट, मैंगो, मैंगो एंड ब्लूबेरी, तिरामिसू। प्रीमियम एग्ज़ॉटिक ₹768: डेथ बाय चॉकलेट, किटकैट, ओरियो, रेड चॉकलेट, रोस्टेड आलमंड, रेड वेलवेट चीज़ क्रीम।",
      count: "28 केक, चार बैंड में: 7 यूनिवर्सल ₹518, 7 क्लासिक ₹583, 8 प्रीमियम और 6 प्रीमियम एग्ज़ॉटिक ₹768। ये दुकान के 500 ग्राम के दाम हैं, ज़ोमैटो मेन्यू से।",
      cheapest: "सबसे सस्ते सात यूनिवर्सल केक हैं, ₹518 में 500 ग्राम: ब्लैककरंट, बटरस्कॉच, ब्लैक फॉरेस्ट, चोको वनीला, पिंक ग्वावा, पाइनएप्पल और व्हाइट फॉरेस्ट।",
      eggless: "बिल्डर में विद एग या एगलेस चुन सकते हैं। एगलेस का चार्ज इस साइट पर उदाहरण है; दुकान फोन पर पक्का करती है।",
      message: "हाँ, केक पर संदेश लिखा जाता है। बिल्डर में लिखें और वह व्हाट्सएप संदेश के साथ चला जाएगा। यहाँ 25 अक्षर उदाहरण हैं।",
      photo: "बिल्डर में रेफरेंस फोटो चुन सकते हैं और कार्ड पर देख सकते हैं। वेबसाइट खुद फोटो व्हाट्सएप में नहीं भेज सकती, इसलिए संदेश में लिखा जाता है कि फोटो चैट में भेजी जाएगी।",
      advance: "यह साइट 50% एडवांस उदाहरण के तौर पर दिखाती है, और बाकी रकम पिकअप या डिलीवरी पर। दुकान UPI या काउंटर पर एडवांस लेती है।",
      date: "केक आज के लिए नहीं, तारीख और समय के लिए ऑर्डर होता है। बिल्डर में तारीख और स्लॉट चुनें। दो दिन का नोटिस यहाँ उदाहरण है।",
      hours: "दुकान सातों दिन सुबह 10 से रात 10 बजे तक खुली है। केक का ऑर्डर इन घंटों में फोन पर लिया जाता है।",
      where: "9M-311, 9th मेन रोड, एचआरबीआर लेआउट 1st ब्लॉक, कल्याण नगर, बेंगलुरु 560043।",
      phone: "दुकान का नंबर 89517 13322 है।",
      night: "दुकान रात 10 बजे बंद हो जाती है और उसके बाद फोन नहीं उठता। यह पेज किसी भी समय ऑर्डर लेता है और सुबह दुकान को दे देता है।",
      ratings: "गूगल पर 4.7, स्विगी पर 356 रेटिंग में 4.7, और ज़ोमैटो पर 65 रेटिंग में 4.2 डिलीवरी रेटिंग।",
      other: "मेन्यू में 11 बर्गर और सैंडविच, 8 क्विक बाइट्स, 4 वफल, 1 डोनट और 2 ब्राउनी भी हैं। यह पेज केक के आसपास बना है।",
      fallback: "मैं केक, कीमत, एगलेस, तारीख और एडवांस में मदद कर सकता हूँ। बाकी के लिए सुबह 10 से रात 10 बजे तक 89517 13322 पर फोन करें।"
    },
    kn: {
      greeting: "ಕೇಕ್, ಬೆಲೆ, ಎಗ್‌ಲೆಸ್, ದಿನಾಂಕ ಅಥವಾ ಮುಂಗಡ ಬಗ್ಗೆ ಕೇಳಿ.",
      cakes: "ಅಂಗಡಿಯಲ್ಲಿ 28 ಕೇಕ್‌ಗಳಿವೆ. ಯುನಿವರ್ಸಲ್ ₹518 (500 ಗ್ರಾಂ): ಬ್ಲಾಕ್‌ಕರೆಂಟ್, ಬಟರ್‌ಸ್ಕಾಚ್, ಬ್ಲಾಕ್ ಫಾರೆಸ್ಟ್, ಚೋಕೋ ವೆನಿಲಾ, ಪಿಂಕ್ ಗ್ವಾವಾ, ಪೈನ್‌ಆಪಲ್, ವೈಟ್ ಫಾರೆಸ್ಟ್. ಕ್ಲಾಸಿಕ್ ₹583: ಬ್ಲೂಬೆರಿ, ಚೋಕೋ ಫ್ಯಾಂಟಸಿ, ಚಾಕೊಲೇಟ್ ಗ್ಲೋಬ್, ಚಾಕೊಲೇಟ್ ಟ್ರಫಲ್, ಸ್ಟ್ರಾಬೆರಿ, ಸ್ವಿಸ್ ಚಾಕೊಲೇಟ್, ಕಾಫಿ. ಪ್ರೀಮಿಯಂ ₹768: ಬೆಲ್ಜಿಯನ್ ಚಾಕೊಲೇಟ್, ಬೆರಿ ವೆರಿ, ಚೋಕೋ ಸ್ಟ್ರಾಬೆರಿ, ಚೋಕೋ ಚಿಪ್ಸ್, ಕಾಫಿ ವಾಲ್‌ನಟ್, ಮ್ಯಾಂಗೋ, ಮ್ಯಾಂಗೋ ಮತ್ತು ಬ್ಲೂಬೆರಿ, ತಿರಾಮಿಸು. ಪ್ರೀಮಿಯಂ ಎಗ್ಸಾಟಿಕ್ ₹768: ಡೆತ್ ಬೈ ಚಾಕೊಲೇಟ್, ಕಿಟ್‌ಕ್ಯಾಟ್, ಓರಿಯೊ, ರೆಡ್ ಚಾಕೊಲೇಟ್, ರೋಸ್ಟೆಡ್ ಆಲ್ಮಂಡ್, ರೆಡ್ ವೆಲ್ವೆಟ್ ಚೀಸ್ ಕ್ರೀಮ್.",
      count: "28 ಕೇಕ್, ನಾಲ್ಕು ಬ್ಯಾಂಡ್‌ನಲ್ಲಿ: 7 ಯುನಿವರ್ಸಲ್ ₹518, 7 ಕ್ಲಾಸಿಕ್ ₹583, 8 ಪ್ರೀಮಿಯಂ ಮತ್ತು 6 ಪ್ರೀಮಿಯಂ ಎಗ್ಸಾಟಿಕ್ ₹768. ಇವು ಅಂಗಡಿಯ 500 ಗ್ರಾಂ ಬೆಲೆ, ಜೊಮಾಟೊ ಮೆನುವಿನಿಂದ.",
      cheapest: "ಅಗ್ಗದ ಕೇಕ್‌ಗಳು ಏಳು ಯುನಿವರ್ಸಲ್ ಕೇಕ್, 500 ಗ್ರಾಂಗೆ ₹518: ಬ್ಲಾಕ್‌ಕರೆಂಟ್, ಬಟರ್‌ಸ್ಕಾಚ್, ಬ್ಲಾಕ್ ಫಾರೆಸ್ಟ್, ಚೋಕೋ ವೆನಿಲಾ, ಪಿಂಕ್ ಗ್ವಾವಾ, ಪೈನ್‌ಆಪಲ್ ಮತ್ತು ವೈಟ್ ಫಾರೆಸ್ಟ್.",
      eggless: "ಬಿಲ್ಡರ್‌ನಲ್ಲಿ ಮೊಟ್ಟೆ ಅಥವಾ ಎಗ್‌ಲೆಸ್ ಆಯ್ಕೆ ಮಾಡಿ. ಎಗ್‌ಲೆಸ್ ಶುಲ್ಕ ಈ ಸೈಟ್‌ನಲ್ಲಿ ಉದಾಹರಣೆ; ಅಂಗಡಿ ಫೋನ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸುತ್ತದೆ.",
      message: "ಹೌದು, ಕೇಕ್ ಮೇಲೆ ಸಂದೇಶ ಬರೆಯಬಹುದು. ಬಿಲ್ಡರ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ, ಅದು ವಾಟ್ಸಾಪ್ ಸಂದೇಶದೊಂದಿಗೆ ಹೋಗುತ್ತದೆ. ಇಲ್ಲಿ 25 ಅಕ್ಷರ ಉದಾಹರಣೆ.",
      photo: "ಬಿಲ್ಡರ್‌ನಲ್ಲಿ ರೆಫರೆನ್ಸ್ ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ ಕಾರ್ಡ್‌ನಲ್ಲಿ ನೋಡಬಹುದು. ವೆಬ್‌ಸೈಟ್ ಫೋಟೋವನ್ನು ವಾಟ್ಸಾಪ್‌ಗೆ ತಾನೇ ಕಳುಹಿಸಲಾರದು, ಆದ್ದರಿಂದ ಫೋಟೋ ಚಾಟ್‌ನಲ್ಲಿ ಬರುತ್ತದೆ ಎಂದು ಸಂದೇಶದಲ್ಲಿ ಬರೆಯುತ್ತದೆ.",
      advance: "ಈ ಸೈಟ್ 50% ಮುಂಗಡ ಉದಾಹರಣೆಯಾಗಿ ತೋರಿಸುತ್ತದೆ, ಬಾಕಿ ಹಣ ಪಿಕಪ್ ಅಥವಾ ಡೆಲಿವರಿಯಲ್ಲಿ. ಅಂಗಡಿ UPI ಅಥವಾ ಕೌಂಟರ್‌ನಲ್ಲಿ ಮುಂಗಡ ಪಡೆಯುತ್ತದೆ.",
      date: "ಕೇಕ್ ಈಗಲ್ಲ, ದಿನಾಂಕ ಮತ್ತು ಸಮಯಕ್ಕೆ ಆರ್ಡರ್ ಆಗುತ್ತದೆ. ಬಿಲ್ಡರ್‌ನಲ್ಲಿ ದಿನಾಂಕ ಮತ್ತು ಸ್ಲಾಟ್ ಆಯ್ಕೆ ಮಾಡಿ. ಎರಡು ದಿನ ಮುಂಚೆ ಉದಾಹರಣೆ.",
      hours: "ಅಂಗಡಿ ಎಲ್ಲಾ ಏಳು ದಿನ ಬೆಳಗ್ಗೆ 10 ರಿಂದ ರಾತ್ರಿ 10 ರವರೆಗೆ ತೆರೆದಿರುತ್ತದೆ. ಕೇಕ್ ಆರ್ಡರ್ ಆ ಸಮಯದಲ್ಲಿ ಫೋನ್‌ನಲ್ಲಿ.",
      where: "9M-311, 9ನೇ ಮೇನ್ ರೋಡ್, ಎಚ್‌ಆರ್‌ಬಿಆರ್ ಲೇಔಟ್ 1ನೇ ಬ್ಲಾಕ್, ಕಲ್ಯಾಣ ನಗರ, ಬೆಂಗಳೂರು 560043.",
      phone: "ಅಂಗಡಿಯ ನಂಬರ್ 89517 13322.",
      night: "ಅಂಗಡಿ ರಾತ್ರಿ 10ಕ್ಕೆ ಮುಚ್ಚುತ್ತದೆ, ಆಮೇಲೆ ಫೋನ್ ಎತ್ತುವುದಿಲ್ಲ. ಈ ಪುಟ ಯಾವಾಗ ಬೇಕಾದರೂ ಆರ್ಡರ್ ತೆಗೆದುಕೊಂಡು ಬೆಳಗ್ಗೆ ಅಂಗಡಿಗೆ ಕೊಡುತ್ತದೆ.",
      ratings: "ಗೂಗಲ್‌ನಲ್ಲಿ 4.7, ಸ್ವಿಗ್ಗಿಯಲ್ಲಿ 356 ರೇಟಿಂಗ್‌ಗಳಿಗೆ 4.7, ಜೊಮಾಟೊದಲ್ಲಿ 65 ರೇಟಿಂಗ್‌ಗಳಿಗೆ 4.2 ಡೆಲಿವರಿ ರೇಟಿಂಗ್.",
      other: "ಮೆನುವಿನಲ್ಲಿ 11 ಬರ್ಗರ್ ಮತ್ತು ಸ್ಯಾಂಡ್‌ವಿಚ್, 8 ಕ್ವಿಕ್ ಬೈಟ್ಸ್, 4 ವ್ಯಾಫಲ್, 1 ಡೋನಟ್ ಮತ್ತು 2 ಬ್ರೌನಿ ಕೂಡ ಇದೆ. ಈ ಪುಟ ಕೇಕ್ ಸುತ್ತ ಕಟ್ಟಿದೆ.",
      fallback: "ಕೇಕ್, ಬೆಲೆ, ಎಗ್‌ಲೆಸ್, ದಿನಾಂಕ ಮತ್ತು ಮುಂಗಡ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಬೇರೆ ವಿಷಯಕ್ಕೆ ಬೆಳಗ್ಗೆ 10 ರಿಂದ ರಾತ್ರಿ 10 ರವರೆಗೆ 89517 13322 ಗೆ ಕರೆ ಮಾಡಿ."
    }
  }
};
