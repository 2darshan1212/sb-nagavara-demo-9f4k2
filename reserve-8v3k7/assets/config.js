/* 11:11 Reserve, HRBR Layout, Kalyan Nagar. A demo front page for a cafe and
   patisserie whose Google listing points at eleven11reserve.in, a domain that
   does not load.

   What is real here: the name, the address, the phone number, the opening
   hours, the Google rating, the Zomato "for two" figure, every dish name and
   price in the menu, and the fact that the listed website is dead.

   What is an example: every whole-cake size and price, the advance, the
   collection slots, the table slots (including which ones are taken), the
   "fresh today" board, and every sample order on the front desk. Those are
   labelled as examples on the page. */

var CONFIG = {
  brand: {
    name: "11:11 Reserve",
    full: "11:11 Reserve - Café & Pâtisserie",
    short: "11:11",
    tagline: "Cafe and patisserie, HRBR Layout",
    addressLine1: "10M-231, 10th Main, 100 Feet Road",
    addressLine2: "HRBR Layout 1st Block, Kalyan Nagar",
    addressLine3: "Bengaluru 560043",
    area: "HRBR Layout, Kalyan Nagar",
    phone: "86601 27415",
    phoneRaw: "918660127415",
    listedSite: "eleven11reserve.in",
    hours: "11am to 11pm, every day",
    kitchenNote: "The Zomato listing shows the kitchen taking orders until 10:45pm.",
    rating: "4.6",
    ratingSource: "Google",
    reviews: "1,000+",
    zomatoTwo: "₹2,000",
    zomatoNote: "Zomato, average cost for two, before taxes",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=11%3A11%20Reserve%2C%2010M-231%2C%2010th%20Main%2C%20100%20Feet%20Road%2C%20HRBR%20Layout%201st%20Block%2C%20Kalyan%20Nagar%2C%20Bengaluru%20560043"
  },

  note: {
    example: "Example",
    prices: "Cake sizes, cake prices, the advance and the time slots on this site are examples. The cafe sets the real ones.",
    menu: "Dish names and prices are from the cafe's Zomato menu, read on 24 December 2026. Prices can change; the counter has the final word.",
    board: "The fresh-today board is an example of what the cafe could update each morning. Nothing on it is today's real bake.",
    desk: "Sample orders and bookings are marked. Anything you send from this phone is real and sits beside them.",
    site: "A demo built for 11:11 Reserve. No page here is indexed, and the link is not listed anywhere."
  },

  /* The real menu, grouped. Prices as Zomato shows them. */
  menu: [
    {
      id: "coffee",
      name: "Coffee and cold",
      items: [
        { name: "South Indian Filter Coffee", price: "₹200", note: "Brewed strong, served with frothy milk" },
        { name: "Café Bombon", price: "₹280", note: "Espresso and condensed milk" },
        { name: "Spanish Latte", price: "₹340", note: "Espresso, milk, a little condensed milk" },
        { name: "Rose Latte", price: "₹360", note: "Espresso, milk, a hint of rose" },
        { name: "Coconut Cold Brew", price: "₹380", note: "Slow-steeped coffee, creamy coconut" },
        { name: "Ocean Vanilla Iced Latte", price: "₹380", note: "Blue spirulina, vanilla, espresso" },
        { name: "Purple Haze", price: "₹380", note: "Coconut water under ube cold foam" },
        { name: "Japanese Matcha Latte", price: "₹420", note: "Matcha stirred into steamed milk" }
      ]
    },
    {
      id: "sweet",
      name: "From the pastry counter",
      items: [
        { name: "Gourmet Cookies", price: "₹200", note: "S'mores, Nutella or the day's bake" },
        { name: "Classic Pastry Slices", price: "₹280", note: "Egg-free, layered" },
        { name: "Korean Bun", price: "₹280", note: "Sweet cream cheese, baked golden" },
        { name: "Baked Cheesecake", price: "₹350", note: "Slow-baked, three flavours" },
        { name: "Cheesecake", price: "₹350", note: "Blueberry or the fruit of the week" },
        { name: "Tiramisu", price: "₹420", note: "Sponge, mascarpone, coffee" },
        { name: "Tres Leches", price: "₹420", note: "Sponge soaked in three milks" },
        { name: "Snuggle Bear", price: "₹420", note: "Chocolate shell, cream centre" }
      ]
    },
    {
      id: "kitchen",
      name: "From the kitchen",
      items: [
        { name: "French Fries", price: "₹300", note: "Classic or peri-peri" },
        { name: "Stuffed Garlic Bread", price: "₹340", note: "Cheese, jalapeño, caramelised onion crust" },
        { name: "Avocado Sourdough Toast", price: "₹440", note: "Chilli oil, microgreens" },
        { name: "Pasta Alfredo", price: "₹420", note: "Penne or spaghetti, cream and butter" },
        { name: "Spaghetti Aglio-e-olio", price: "₹460", note: "Garlic, olive oil, chilli flakes" },
        { name: "Margherita", price: "₹440", note: "Mozzarella, basil, house tomato sauce" }
      ]
    }
  ],

  /* Cakes for pre-order. The four cake names come from the cafe's own dessert
     menu. Whole-cake sizes, prices and lead times are examples: a patisserie
     this size almost certainly takes cake orders, but nobody has published a
     rate card, so these are placeholders for the owner to replace. */
  cakes: [
    {
      id: "cheesecake",
      name: "Baked Cheesecake",
      art: "slice",
      line: "Slow-baked, creamy, a little tang at the end.",
      flavours: ["Blueberry", "Classic vanilla", "Pistachio"],
      sizes: [
        { label: "500 g", serves: "4 to 6", price: 1200 },
        { label: "1 kg", serves: "8 to 10", price: 2000 },
        { label: "1.5 kg", serves: "12 to 15", price: 2800 }
      ]
    },
    {
      id: "tiramisu",
      name: "Tiramisu",
      art: "glass",
      line: "Sponge, mascarpone, coffee. Best eaten cold.",
      flavours: ["Classic", "Extra coffee"],
      sizes: [
        { label: "500 g", serves: "4 to 6", price: 1300 },
        { label: "1 kg", serves: "8 to 10", price: 2200 },
        { label: "1.5 kg", serves: "12 to 15", price: 3000 }
      ]
    },
    {
      id: "tresleches",
      name: "Tres Leches",
      art: "loaf",
      line: "Sponge soaked in three milks. Soft all the way through.",
      flavours: ["Classic", "Strawberry"],
      sizes: [
        { label: "500 g", serves: "4 to 6", price: 1300 },
        { label: "1 kg", serves: "8 to 10", price: 2200 },
        { label: "1.5 kg", serves: "12 to 15", price: 3000 }
      ]
    },
    {
      id: "snuggle",
      name: "Snuggle Bear",
      art: "cake",
      line: "Chocolate shell, cream centre. The one for a birthday table.",
      flavours: ["Milk chocolate", "Dark chocolate"],
      sizes: [
        { label: "500 g", serves: "4 to 6", price: 1400 },
        { label: "1 kg", serves: "8 to 10", price: 2400 },
        { label: "1.5 kg", serves: "12 to 15", price: 3200 }
      ]
    }
  ],

  cakeSlots: ["11:00 am", "12:00 pm", "1:00 pm", "2:00 pm", "4:00 pm", "5:00 pm", "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm"],
  cakeLead: "Two days' notice is the example here. A cake with a name on it is rarely a same-day thing.",
  advancePct: 50,
  messageMax: 30,

  /* Table slots. Which ones are taken is an example. */
  tableSlots: [
    { time: "11:30 am", taken: false },
    { time: "12:30 pm", taken: false },
    { time: "1:30 pm", taken: true },
    { time: "3:00 pm", taken: false },
    { time: "4:30 pm", taken: false },
    { time: "6:00 pm", taken: false },
    { time: "6:30 pm", taken: true },
    { time: "7:00 pm", taken: false },
    { time: "7:30 pm", taken: true },
    { time: "8:00 pm", taken: false },
    { time: "8:30 pm", taken: false },
    { time: "9:30 pm", taken: true },
    { time: "10:00 pm", taken: false }
  ],
  parties: [1, 2, 3, 4, 5, 6, 7, 8],
  maxParty: 8,

  /* The fresh-today board. Names are real menu items; the statuses and bake
     times are examples of what the cafe would set each morning. */
  board: [
    { id: "b1", name: "Baked Cheesecake", note: "Blueberry, classic, pistachio", out: "8:30 am", status: "on" },
    { id: "b2", name: "Tiramisu", note: "Set overnight, cut this morning", out: "9:00 am", status: "few" },
    { id: "b3", name: "Tres Leches", note: "Soaked overnight", out: "9:00 am", status: "on" },
    { id: "b4", name: "Korean Bun", note: "Cream cheese centre", out: "10:15 am", status: "on" },
    { id: "b5", name: "Classic Pastry Slices", note: "Egg-free, three layers", out: "10:15 am", status: "few" },
    { id: "b6", name: "Gourmet Cookies", note: "S'mores and Nutella", out: "11:00 am", status: "out" },
    { id: "b7", name: "Brookie", note: "Brownie under a cookie top", out: "11:00 am", status: "on" }
  ],

  deskSamples: {
    cakes: [
      { name: "Nithya R", phone: "9845x xxxxx", cake: "Baked Cheesecake", detail: "1 kg, blueberry", message: "Happy birthday Amma", when: "Today, 5:00 pm", advance: "₹1,000 example advance" },
      { name: "Karan M", phone: "9901x xxxxx", cake: "Tiramisu", detail: "500 g, classic", message: "For the team", when: "Today, 7:00 pm", advance: "Call back requested" },
      { name: "Sneha P", phone: "9740x xxxxx", cake: "Tres Leches", detail: "1.5 kg, strawberry", message: "Congratulations!", when: "Tomorrow, 12:00 pm", advance: "₹1,500 example advance" }
    ],
    tables: [
      { name: "Aravind", party: 2, when: "Today, 7:00 pm", code: "R-4K7Q", note: "Window if free" },
      { name: "Divya", party: 4, when: "Today, 8:00 pm", code: "R-9M2P", note: "Birthday, one candle" },
      { name: "Rohit", party: 3, when: "Today, 8:30 pm", code: "R-2T6V", note: "" },
      { name: "Meera", party: 6, when: "Today, 10:00 pm", code: "R-8J5L", note: "After dinner" }
    ]
  },

  /* Answers the assistant gives with no key at all. Written in each language
     so nothing has to be translated on the fly. */
  facts: {
    en: {
      greeting: "Ask me about the menu, a cake, a table, the timings or where we are. English, हिंदी or ಕನ್ನಡ.",
      hours: "We are open 11am to 11pm, every day. The Zomato listing shows the kitchen taking orders until 10:45pm.",
      where: "10M-231, 10th Main, 100 Feet Road, HRBR Layout 1st Block, Kalyan Nagar, Bengaluru 560043. It is the stretch of 100 Feet Road just past the HRBR 1st Block junction.",
      phone: "The cafe's number is 86601 27415. You can also send a WhatsApp to the same number from any page here.",
      menu: "Coffee from ₹200: filter coffee, café bombon, Spanish latte, rose latte, coconut cold brew, Ocean Vanilla iced latte, Purple Haze, Japanese matcha. From the pastry counter: cookies ₹200, pastry slices ₹280, Korean bun ₹280, baked cheesecake ₹350, tiramisu ₹420, tres leches ₹420. From the kitchen: fries ₹300, garlic bread ₹340, pasta from ₹420, pizza from ₹440.",
      sweet: "The pastry counter does cookies at ₹200, pastry slices and Korean bun at ₹280, baked cheesecake and cheesecake at ₹350, tiramisu, tres leches and the Snuggle Bear at ₹420.",
      coffee: "Coffee starts at ₹200 for filter coffee. The house specials, like the Ocean Vanilla iced latte, Purple Haze and the pistachio cheesecake latte, are ₹380 to ₹420.",
      best: "Guests write about the baked cheesecake, the tiramisu, the Ocean Vanilla latte and the Purple Haze, which is coconut water under ube foam.",
      cake: "You can pre-order a cake on this site: pick the cake, the size, what to write on it, and a collection day and time. Sizes and prices here are examples. Two days' notice is the example too, so the kitchen can plan.",
      book: "A table is three taps: the day, the time and how many of you. A few slots show as taken so you can see how it works. It ends with a WhatsApp message to the cafe with a reference code.",
      today: "The fresh-today board lists what came out of the oven and what is left. It is an example board on this site; the cafe would set it each morning.",
      letter: "Guests write about the letter shelf: you write a letter to your future self, pick the date, and the cafe posts it to you when that day comes.",
      parking: "Zomato lists free parking. Guests often say the street outside is tight in the evening, so come a little early.",
      site: "The website on the Google listing, eleven11reserve.in, does not load right now. That is what this page is for: it is a demo of the front page that link could open.",
      veg: "Zomato lists a large vegetarian selection, and the cafe is marked vegetarian friendly. For a specific dish, ask at the counter.",
      fallback: "I can help with the menu, cakes, tables, timings and where we are. For anything else, call 86601 27415."
    },
    hi: {
      greeting: "मेन्यू, केक, टेबल, समय या पते के बारे में पूछिए। English, हिंदी या ಕನ್ನಡ।",
      hours: "हम रोज़ 11am से 11pm तक खुले हैं। ज़ोमैटो पर रसोई 10:45pm तक ऑर्डर लेती दिखती है।",
      where: "10M-231, 10th Main, 100 Feet Road, HRBR Layout 1st Block, कल्याण नगर, बेंगलुरु 560043।",
      phone: "कैफ़े का नंबर 86601 27415 है। इसी नंबर पर व्हाट्सऐप भी कर सकते हैं।",
      menu: "कॉफ़ी ₹200 से: फ़िल्टर कॉफ़ी, कैफ़े बोम्बन, स्पेनिश लैटे, रोज़ लैटे, कोकोनट कोल्ड ब्रू, ओशन वनीला आइस्ड लैटे, परपल हेज़, जापानी माचा। पेस्ट्री: कुकीज़ ₹200, पेस्ट्री स्लाइस ₹280, कोरियन बन ₹280, बेक्ड चीज़केक ₹350, तिरामिसू ₹420, ट्रेस लेचेस ₹420। किचन: फ्राइज़ ₹300, गार्लिक ब्रेड ₹340, पास्ता ₹420 से, पिज़्ज़ा ₹440 से।",
      sweet: "पेस्ट्री काउंटर: कुकीज़ ₹200, पेस्ट्री स्लाइस और कोरियन बन ₹280, बेक्ड चीज़केक ₹350, तिरामिसू और ट्रेस लेचेस ₹420।",
      coffee: "कॉफ़ी ₹200 से शुरू होती है। हाउस स्पेशल जैसे ओशन वनीला लैटे और परपल हेज़ ₹380 से ₹420 तक हैं।",
      best: "मेहमान बेक्ड चीज़केक, तिरामिसू, ओशन वनीला लैटे और परपल हेज़ की तारीफ़ करते हैं।",
      cake: "इस साइट पर केक प्री-ऑर्डर हो सकता है: केक, साइज़, उस पर लिखने वाली बात, और लेने का दिन और समय चुनिए। साइज़ और कीमतें यहाँ उदाहरण हैं।",
      book: "टेबल तीन टैप में: दिन, समय और कितने लोग। कुछ स्लॉट भरे दिखाए गए हैं। अंत में कैफ़े को व्हाट्सऐप संदेश जाता है, एक रेफ़रेंस कोड के साथ।",
      today: "फ़्रेश-टुडे बोर्ड दिखाता है आज क्या बना और क्या बचा है। यह इस साइट पर उदाहरण है।",
      letter: "मेहमान 'लेटर शेल्फ़' का ज़िक्र करते हैं: अपने भविष्य के नाम एक चिट्ठी लिखिए, तारीख चुनिए, और उस दिन कैफ़े उसे डाक से भेज देता है।",
      parking: "ज़ोमैटो पर मुफ़्त पार्किंग लिखी है। शाम को बाहर की सड़क तंग होती है, थोड़ा पहले आइए।",
      site: "Google लिस्टिंग पर दी वेबसाइट eleven11reserve.in अभी नहीं खुलती। यह पेज उसी लिंक के लिए एक डेमो है।",
      veg: "ज़ोमैटो पर बड़ा वेजिटेरियन चुनाव दिखता है। किसी खास डिश के लिए काउंटर पर पूछिए।",
      fallback: "मैं मेन्यू, केक, टेबल, समय और पते में मदद कर सकता हूँ। बाकी के लिए 86601 27415 पर फ़ोन कीजिए।"
    },
    kn: {
      greeting: "ಮೆನು, ಕೇಕ್, ಟೇಬಲ್, ಸಮಯ ಅಥವಾ ವಿಳಾಸದ ಬಗ್ಗೆ ಕೇಳಿ. English, हिंदी ಅಥವಾ ಕನ್ನಡ.",
      hours: "ನಾವು ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 11ರಿಂದ ರಾತ್ರಿ 11ರವರೆಗೆ ತೆರೆದಿರುತ್ತೇವೆ. ಜೊಮಾಟೊದಲ್ಲಿ ಅಡುಗೆಮನೆ 10:45pm ವರೆಗೆ ಆರ್ಡರ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.",
      where: "10M-231, 10th Main, 100 Feet Road, HRBR Layout 1st Block, ಕಲ್ಯಾಣ ನಗರ, ಬೆಂಗಳೂರು 560043.",
      phone: "ಕೆಫೆಯ ನಂಬರ್ 86601 27415. ಅದೇ ನಂಬರ್‌ಗೆ ವಾಟ್ಸಾಪ್ ಕೂಡ ಮಾಡಬಹುದು.",
      menu: "ಕಾಫಿ ₹200ರಿಂದ: ಫಿಲ್ಟರ್ ಕಾಫಿ, ಕೆಫೆ ಬೊಂಬನ್, ಸ್ಪ್ಯಾನಿಷ್ ಲಾಟೆ, ರೋಸ್ ಲಾಟೆ, ಕೊಕೊನಟ್ ಕೋಲ್ಡ್ ಬ್ರೂ, ಓಶನ್ ವನಿಲಾ ಐಸ್ಡ್ ಲಾಟೆ, ಪರ್ಪಲ್ ಹೇಜ್, ಜಪಾನೀಸ್ ಮಾಚಾ. ಪೇಸ್ಟ್ರಿ: ಕುಕೀಸ್ ₹200, ಪೇಸ್ಟ್ರಿ ಸ್ಲೈಸ್ ₹280, ಕೊರಿಯನ್ ಬನ್ ₹280, ಬೇಕ್ಡ್ ಚೀಸ್‌ಕೇಕ್ ₹350, ತಿರಾಮಿಸು ₹420, ಟ್ರೆಸ್ ಲೆಚೆಸ್ ₹420. ಕಿಚನ್: ಫ್ರೈಸ್ ₹300, ಗಾರ್ಲಿಕ್ ಬ್ರೆಡ್ ₹340, ಪಾಸ್ತಾ ₹420ರಿಂದ, ಪಿಜ್ಜಾ ₹440ರಿಂದ.",
      sweet: "ಪೇಸ್ಟ್ರಿ ಕೌಂಟರ್: ಕುಕೀಸ್ ₹200, ಪೇಸ್ಟ್ರಿ ಸ್ಲೈಸ್ ಮತ್ತು ಕೊರಿಯನ್ ಬನ್ ₹280, ಬೇಕ್ಡ್ ಚೀಸ್‌ಕೇಕ್ ₹350, ತಿರಾಮಿಸು ಮತ್ತು ಟ್ರೆಸ್ ಲೆಚೆಸ್ ₹420.",
      coffee: "ಕಾಫಿ ₹200ರಿಂದ ಶುರು. ಓಶನ್ ವನಿಲಾ ಲಾಟೆ, ಪರ್ಪಲ್ ಹೇಜ್‌ನಂತಹ ಸ್ಪೆಷಲ್ ₹380ರಿಂದ ₹420.",
      best: "ಅತಿಥಿಗಳು ಬೇಕ್ಡ್ ಚೀಸ್‌ಕೇಕ್, ತಿರಾಮಿಸು, ಓಶನ್ ವನಿಲಾ ಲಾಟೆ ಮತ್ತು ಪರ್ಪಲ್ ಹೇಜ್ ಬಗ್ಗೆ ಬರೆಯುತ್ತಾರೆ.",
      cake: "ಈ ಸೈಟ್‌ನಲ್ಲಿ ಕೇಕ್ ಮುಂಗಡ ಆರ್ಡರ್ ಮಾಡಬಹುದು: ಕೇಕ್, ಸೈಜ್, ಅದರ ಮೇಲೆ ಬರೆಯುವ ಮಾತು, ಮತ್ತು ತೆಗೆದುಕೊಳ್ಳುವ ದಿನ ಮತ್ತು ಸಮಯ ಆಯ್ಕೆ ಮಾಡಿ. ಸೈಜ್ ಮತ್ತು ಬೆಲೆ ಇಲ್ಲಿ ಉದಾಹರಣೆ.",
      book: "ಟೇಬಲ್ ಮೂರು ಟ್ಯಾಪ್‌ನಲ್ಲಿ: ದಿನ, ಸಮಯ, ಎಷ್ಟು ಜನ. ಕೆಲವು ಸ್ಲಾಟ್ ತುಂಬಿದಂತೆ ತೋರಿಸಲಾಗಿದೆ. ಕೊನೆಗೆ ಕೆಫೆಗೆ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಹೋಗುತ್ತದೆ, ರೆಫರೆನ್ಸ್ ಕೋಡ್ ಜೊತೆ.",
      today: "ಫ್ರೆಶ್-ಟುಡೇ ಬೋರ್ಡ್ ಇಂದು ಏನು ಬೇಯಿಸಿದೆ ಮತ್ತು ಏನು ಉಳಿದಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ. ಇದು ಈ ಸೈಟ್‌ನಲ್ಲಿ ಉದಾಹರಣೆ.",
      letter: "ಅತಿಥಿಗಳು 'ಲೆಟರ್ ಶೆಲ್ಫ್' ಬಗ್ಗೆ ಹೇಳುತ್ತಾರೆ: ನಿಮ್ಮ ಭವಿಷ್ಯಕ್ಕೆ ಪತ್ರ ಬರೆದು ದಿನ ಆಯ್ಕೆ ಮಾಡಿ, ಆ ದಿನ ಕೆಫೆ ಅದನ್ನು ಅಂಚೆ ಮೂಲಕ ಕಳುಹಿಸುತ್ತದೆ.",
      parking: "ಜೊಮಾಟೊದಲ್ಲಿ ಉಚಿತ ಪಾರ್ಕಿಂಗ್ ಇದೆ ಎಂದಿದೆ. ಸಂಜೆ ಹೊರಗಿನ ರಸ್ತೆ ಸ್ವಲ್ಪ ಇಕ್ಕಟ್ಟು, ಬೇಗ ಬನ್ನಿ.",
      site: "Google ಲಿಸ್ಟಿಂಗ್‌ನಲ್ಲಿರುವ eleven11reserve.in ಸೈಟ್ ಈಗ ತೆರೆಯುತ್ತಿಲ್ಲ. ಈ ಪುಟ ಅದೇ ಲಿಂಕ್‌ಗೆ ಒಂದು ಡೆಮೊ.",
      veg: "ಜೊಮಾಟೊದಲ್ಲಿ ದೊಡ್ಡ ಸಸ್ಯಾಹಾರಿ ಆಯ್ಕೆ ಇದೆ. ನಿರ್ದಿಷ್ಟ ಡಿಶ್‌ಗೆ ಕೌಂಟರ್‌ನಲ್ಲಿ ಕೇಳಿ.",
      fallback: "ಮೆನು, ಕೇಕ್, ಟೇಬಲ್, ಸಮಯ ಮತ್ತು ವಿಳಾಸದ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಬೇರೆ ವಿಷಯಕ್ಕೆ 86601 27415 ಗೆ ಕರೆ ಮಾಡಿ."
    }
  }
};

