/* Adorn & Admire Salon & Wellness, Kalyan Nagar.
   Everything the salon may want to change lives in this file.
   Facts below (name, address, phone, hours, rating) are taken from the
   salon's own sites and its Google listing. Prices, durations, stylist
   rotas and time slots are examples, and every page says so. */

var CONFIG = {
  salon: {
    name: "Adorn & Admire",
    full: "Adorn & Admire Salon & Wellness",
    initials: "A&A",
    area: "Kalyan Nagar, Bengaluru",
    address1: "1st Floor, No. 420, V P Plaza",
    address2: "CMR Main Road, HRBR Layout 2nd Block",
    address3: "Kalyan Nagar, Bengaluru 560043",
    phone: "+91 96637 88314",
    phoneRaw: "919663788314",
    phone2: "+91 91104 23554",
    phone2Raw: "919110423554",
    email: "adornadmire.kalyannagar@gmail.com",
    hours: "Every day, 10:30 am to 9 pm",
    opens: 10.5,
    closes: 21,
    site: "adornadmire.in",
    oldSite: "adornandadmire.com",
    rating: "4.9",
    reviews: "3,000+",
    brands: ["L'Oréal Professionnel", "Matrix", "Botoliss", "&done"],
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Adorn+%26+Admire+Salon+%26+Wellness+V+P+Plaza+CMR+Main+Road+HRBR+Layout+Kalyan+Nagar+Bengaluru+560043"
  },

  /* One line the whole site repeats, so nobody reads an example as a price. */
  exampleNote: "Prices, durations, stylists and time slots on this site are examples. The salon confirms the real price and slot on WhatsApp.",
  exampleTag: "example",

  hero: {
    eyebrow: "Kalyan Nagar \u00b7 CMR Main Road",
    title: "The Book button that actually books.",
    lede: "Pick a service, see the price and the time it takes, choose a stylist and a slot. The booking goes to the salon on WhatsApp with a reference, even at eleven at night.",
    primary: "Book an appointment",
    secondary: "See the price list"
  },

  /* Service menu. patch:true means the service needs a patch test first. */
  services: [
    {
      id: "hair",
      label: "Hair",
      line: "Cuts, blow dry, spa and smoothening on L'Or\u00e9al Professionnel and Matrix.",
      items: [
        { id: "cut-women", name: "Haircut and blow dry", desc: "Wash, cut and finish, with the stylist's read on what your hair will hold.", mins: 45, price: "\u20b9900" },
        { id: "cut-men", name: "Men's haircut", desc: "Cut and finish, clipper or scissor, on the same floor.", mins: 30, price: "\u20b9450" },
        { id: "blowdry", name: "Blow dry and styling", desc: "For a function, a shoot or a Monday that needs help.", mins: 40, price: "\u20b9700" },
        { id: "hairspa", name: "Hair spa", desc: "A wash, a mask and a scalp massage. Forty minutes of quiet.", mins: 60, price: "\u20b91,400" },
        { id: "keratin", name: "Keratin smoothening", desc: "For frizz that comes back every wash. Long sitting, plan the day.", mins: 150, price: "\u20b95,500", patch: true },
        { id: "botox", name: "Hair botox", desc: "A softer smoothening for dry, coloured hair.", mins: 120, price: "\u20b94,500", patch: true },
        { id: "beard", name: "Beard shaping", desc: "Line, length and a hot towel.", mins: 20, price: "\u20b9300" }
      ]
    },
    {
      id: "colour",
      label: "Colour",
      line: "Root touch-up to balayage, matched to your skin tone before anything is mixed.",
      items: [
        { id: "root", name: "Root touch-up", desc: "Grey coverage on the roots only.", mins: 60, price: "\u20b91,200", patch: true },
        { id: "global", name: "Global colour", desc: "One shade, all over, with a strand test first.", mins: 120, price: "\u20b93,800", patch: true },
        { id: "balayage", name: "Balayage or highlights", desc: "Hand-painted, so the grow-out is soft. The long appointment.", mins: 180, price: "\u20b96,500", patch: true },
        { id: "grey", name: "Grey blending for men", desc: "Takes the edge off grey without a flat block of colour.", mins: 45, price: "\u20b9900", patch: true }
      ]
    },
    {
      id: "skin",
      label: "Skin",
      line: "Facials and clean-ups picked around your skin on the day, not a fixed package.",
      items: [
        { id: "cleanup", name: "Clean-up", desc: "A quick reset: cleanse, steam, extraction, mask.", mins: 45, price: "\u20b9900" },
        { id: "fruit", name: "Fruit facial", desc: "The everyday facial, for dull skin and a busy week.", mins: 60, price: "\u20b91,500" },
        { id: "bright", name: "Brightening facial", desc: "Longer, with a massage and a mask matched to your skin.", mins: 75, price: "\u20b92,200" },
        { id: "detan", name: "De-tan, face and neck", desc: "For the week you spent outside.", mins: 30, price: "\u20b9700" },
        { id: "menfacial", name: "Men's facial", desc: "Cleanse, steam and a mask, built for shaved skin.", mins: 45, price: "\u20b91,200" }
      ]
    },
    {
      id: "nails",
      label: "Nails",
      line: "Manicure, pedicure, extensions and hand-painted art.",
      items: [
        { id: "mani", name: "Manicure", desc: "Shape, cuticle, massage, polish.", mins: 45, price: "\u20b9700" },
        { id: "pedi", name: "Pedicure", desc: "Soak, file, scrub and polish. The one people book on a Friday.", mins: 60, price: "\u20b9900" },
        { id: "gel", name: "Gel polish", desc: "Two to three weeks without a chip.", mins: 45, price: "\u20b91,100" },
        { id: "ext", name: "Acrylic or gel extensions", desc: "Length and shape, built on the nail.", mins: 90, price: "from \u20b9999", published: true },
        { id: "art", name: "Nail art, per nail", desc: "Hand-painted, from a picture you bring.", mins: 20, price: "\u20b9250" }
      ]
    },
    {
      id: "bridal",
      label: "Bridal",
      line: "Makeup and hair for the wedding, the engagement and the party before it.",
      items: [
        { id: "bridal-makeup", name: "Bridal makeup, HD", desc: "Trial, skin prep, makeup and lashes. Booked with hair.", mins: 180, price: "\u20b918,000" },
        { id: "bridal-hair", name: "Bridal hair styling", desc: "The setting that survives a long day, pinned to the veil.", mins: 90, price: "\u20b95,000" },
        { id: "engagement", name: "Engagement makeup", desc: "Lighter than bridal, still photographed all evening.", mins: 120, price: "\u20b99,000" },
        { id: "party", name: "Party makeup", desc: "For the sangeet, the reception or someone else's wedding.", mins: 60, price: "\u20b93,500" },
        { id: "prebridal", name: "Pre-bridal package", desc: "Three sittings across the month: skin, hair and nails.", mins: 180, price: "\u20b912,000" }
      ]
    }
  ],

  /* Stylists. Names are the ones clients name in the reviews published on
     adornadmire.in; the rota itself is an example. */
  stylists: [
    { id: "any", name: "First available", role: "The desk gives you whoever is free" },
    { id: "junaid", name: "Junaid", role: "Colour and balayage" },
    { id: "javed", name: "Javed", role: "Cuts and styling" },
    { id: "ajay", name: "Ajay", role: "Nails and nail art" }
  ],

  /* Slot start times. The salon opens 10:30 am and closes 9 pm. */
  slotTimes: [
    { t: "10:30 am", h: 10.5 },
    { t: "11:30 am", h: 11.5 },
    { t: "12:30 pm", h: 12.5 },
    { t: "2:00 pm", h: 14 },
    { t: "3:00 pm", h: 15 },
    { t: "4:00 pm", h: 16 },
    { t: "5:00 pm", h: 17 },
    { t: "6:00 pm", h: 18 },
    { t: "7:00 pm", h: 19 },
    { t: "8:00 pm", h: 20 }
  ],

  /* Sample bookings the front desk page shows, so the owner sees the shape
     of a day. All labelled sample. */
  deskSample: [
    { time: "11:30 am", client: "Sample \u00b7 walk-in", service: "Global colour", stylist: "junaid", mins: 120 },
    { time: "12:30 pm", client: "Sample \u00b7 booked", service: "Gel polish", stylist: "ajay", mins: 45 },
    { time: "3:00 pm", client: "Sample \u00b7 booked", service: "Haircut and blow dry", stylist: "javed", mins: 45 },
    { time: "4:00 pm", client: "Sample \u00b7 booked", service: "Balayage or highlights", stylist: "junaid", mins: 180 },
    { time: "6:00 pm", client: "Sample \u00b7 walk-in", service: "Men's haircut", stylist: "javed", mins: 30 },
    { time: "7:00 pm", client: "Sample \u00b7 booked", service: "Pedicure", stylist: "ajay", mins: 60 }
  ],

  /* Assistant answers, in the three languages the salon's street speaks. */
  facts: {
    en: {
      greeting: "Namaskara. This is Adorn & Admire on CMR Main Road, Kalyan Nagar. Ask me about a service, a price, the timing, or how to book.",
      timings: "We are open every day of the week, 10:30 in the morning to 9 at night. Colour, keratin, extensions and bridal work need a longer slot, so book those ahead.",
      where: "First floor of V P Plaza, No. 420, CMR Main Road, HRBR Layout 2nd Block, Kalyan Nagar, Bengaluru 560043. Above Subway, easy from Kammanahalli, Banaswadi and Indiranagar.",
      phone: "The salon's number is +91 96637 88314. There is a second line, +91 91104 23554.",
      book: "Open the Book page: pick a service, a stylist, a day and a time. The request goes to the salon on WhatsApp with a reference, and the desk confirms it.",
      price: "Prices on this site are examples, because the salon does not publish a price list. The desk confirms the real price on WhatsApp before your appointment.",
      first: "The first-visit page covers what happens when you walk in, what to bring and which services need a patch test two days earlier.",
      bridal: "Bridal and event work has its own page: the date, how many people, and the services you need. The salon replies with a plan and a quote.",
      patch: "Colour, keratin, smoothening and hair botox need a patch test at the salon 48 hours before the appointment. It takes a few minutes and it is free.",
      stylists: "You can pick a stylist when you book, or choose first available. Names on this site are the stylists clients mention in reviews on the salon's own site; the desk confirms who is on the floor.",
      walkin: "Walk-ins are welcome. For colour, keratin, extensions and bridal work, book ahead: those need a long slot and a specific stylist.",
      brands: "The salon works with L'Or\u00e9al Professionnel, Matrix, Botoliss and &done, all salon-grade.",
      fallback: "I do not have that answer here. Call the salon on +91 96637 88314, or open the Book page and the desk will reply on WhatsApp."
    },
    hi: {
      greeting: "\u0928\u092e\u0938\u094d\u0915\u093e\u0930. \u092f\u0939 \u0915\u0932\u094d\u092f\u093e\u0923 \u0928\u0917\u0930, CMR \u092e\u0947\u0928 \u0930\u094b\u0921 \u092a\u0930 Adorn & Admire \u0939\u0948. \u0938\u0947\u0935\u093e, \u0915\u0940\u092e\u0924, \u0938\u092e\u092f \u092f\u093e \u092c\u0941\u0915\u093f\u0902\u0917 \u092a\u0942\u091b\u093f\u090f.",
      timings: "\u0939\u092e \u0939\u092b\u094d\u0924\u0947 \u0915\u0947 \u0938\u093e\u0924\u094b\u0902 \u0926\u093f\u0928 \u0916\u0941\u0932\u0947 \u0930\u0939\u0924\u0947 \u0939\u0948\u0902, \u0938\u0941\u092c\u0939 10:30 \u0938\u0947 \u0930\u093e\u0924 9 \u092c\u091c\u0947 \u0924\u0915. \u0915\u0932\u0930, \u0915\u0947\u0930\u093e\u091f\u093f\u0928, \u0928\u0947\u0932 \u090f\u0915\u094d\u0938\u091f\u0947\u0902\u0936\u0928 \u0914\u0930 \u092c\u094d\u0930\u093e\u0907\u0921\u0932 \u0915\u0947 \u0932\u093f\u090f \u0932\u0902\u092c\u093e \u0938\u094d\u0932\u0949\u091f \u091a\u093e\u0939\u093f\u090f, \u0907\u0938\u0932\u093f\u090f \u092a\u0939\u0932\u0947 \u092c\u0941\u0915 \u0915\u0930\u0947\u0902.",
      where: "\u0935\u0940 \u092a\u0940 \u092a\u094d\u0932\u093e\u091c\u093e, \u0928\u0902\u092c\u0930 420 \u0915\u0940 \u092a\u0939\u0932\u0940 \u092e\u0902\u091c\u093f\u0932, CMR \u092e\u0947\u0928 \u0930\u094b\u0921, HRBR \u0932\u0947\u0909\u091f \u0926\u0942\u0938\u0930\u093e \u092c\u094d\u0932\u0949\u0915, \u0915\u0932\u094d\u092f\u093e\u0923 \u0928\u0917\u0930, \u092c\u0947\u0902\u0917\u0932\u0941\u0930\u0941 560043. \u0938\u092c\u0935\u0947 \u0915\u0947 \u090a\u092a\u0930.",
      phone: "\u0938\u0948\u0932\u0942\u0928 \u0915\u093e \u0928\u0902\u092c\u0930 +91 96637 88314 \u0939\u0948. \u0926\u0942\u0938\u0930\u093e \u0928\u0902\u092c\u0930 +91 91104 23554.",
      book: "\u092c\u0941\u0915 \u092a\u0947\u091c \u0916\u094b\u0932\u093f\u090f: \u0938\u0947\u0935\u093e, \u0938\u094d\u091f\u093e\u0907\u0932\u093f\u0938\u094d\u091f, \u0926\u093f\u0928 \u0914\u0930 \u0938\u092e\u092f \u091a\u0941\u0928\u093f\u090f. \u0930\u093f\u0915\u094d\u0935\u0947\u0938\u094d\u091f WhatsApp \u092a\u0930 \u0930\u0947\u092b\u0930\u0947\u0902\u0938 \u0915\u0947 \u0938\u093e\u0925 \u0938\u0948\u0932\u0942\u0928 \u0915\u094b \u091c\u093e\u0924\u0940 \u0939\u0948.",
      price: "\u0907\u0938 \u0938\u093e\u0907\u091f \u092a\u0930 \u0915\u0940\u092e\u0924\u0947\u0902 \u0928\u092e\u0942\u0928\u093e \u0939\u0948\u0902, \u0915\u094d\u092f\u094b\u0902\u0915\u093f \u0938\u0948\u0932\u0942\u0928 \u0905\u092a\u0928\u0940 \u0930\u0947\u091f \u0932\u093f\u0938\u094d\u091f \u0928\u0939\u0940\u0902 \u091b\u093e\u092a\u0924\u093e. \u0938\u0939\u0940 \u0915\u0940\u092e\u0924 WhatsApp \u092a\u0930 \u092c\u0924\u093e\u0908 \u091c\u093e\u0924\u0940 \u0939\u0948.",
      first: "\u092a\u0939\u0932\u0940 \u092c\u093e\u0930 \u0906\u0928\u0947 \u0935\u093e\u0932\u0947 \u092a\u0947\u091c \u092a\u0930 \u0932\u093f\u0916\u093e \u0939\u0948 \u0915\u093f \u0905\u0902\u0926\u0930 \u0906\u0915\u0930 \u0915\u094d\u092f\u093e \u0939\u094b\u0924\u093e \u0939\u0948, \u0915\u094d\u092f\u093e \u0932\u093e\u0928\u093e \u0939\u0948, \u0914\u0930 \u0915\u093f\u0928 \u0938\u0947\u0935\u093e\u0913\u0902 \u0915\u0947 \u0932\u093f\u090f \u092a\u0948\u091f\u094d\u0938 \u091f\u0947\u0938\u094d\u091f \u091a\u093e\u0939\u093f\u090f.",
      bridal: "\u092c\u094d\u0930\u093e\u0907\u0921\u0932 \u0914\u0930 \u092b\u0902\u0915\u094d\u0936\u0928 \u0915\u0947 \u0932\u093f\u090f \u0905\u0932\u0917 \u092a\u0947\u091c \u0939\u0948: \u0924\u093e\u0930\u0940\u0916, \u0915\u093f\u0924\u0928\u0947 \u0932\u094b\u0917, \u0914\u0930 \u0915\u094c\u0928 \u0938\u0940 \u0938\u0947\u0935\u093e\u090f\u0902. \u0938\u0948\u0932\u0942\u0928 \u092a\u094d\u0932\u093e\u0928 \u0914\u0930 \u0915\u0940\u092e\u0924 \u092d\u0947\u091c\u0924\u093e \u0939\u0948.",
      patch: "\u0915\u0932\u0930, \u0915\u0947\u0930\u093e\u091f\u093f\u0928, \u0938\u094d\u092e\u0942\u0926\u0928\u093f\u0902\u0917 \u0914\u0930 \u0939\u0947\u092f\u0930 \u092c\u094b\u091f\u0949\u0915\u094d\u0938 \u0938\u0947 \u092a\u0939\u0932\u0947 \u0938\u0948\u0932\u0942\u0928 \u092e\u0947\u0902 \u092a\u0948\u091f\u094d\u0938 \u091f\u0947\u0938\u094d\u091f \u0915\u0930\u0935\u093e\u0928\u093e \u0939\u094b\u0924\u093e \u0939\u0948, \u0905\u092a\u0949\u0907\u0902\u091f\u092e\u0947\u0902\u091f \u0938\u0947 48 \u0918\u0902\u091f\u0947 \u092a\u0939\u0932\u0947. \u092f\u0939 \u0915\u0941\u091b \u092e\u093f\u0928\u091f \u0932\u0947\u0924\u093e \u0939\u0948.",
      stylists: "\u092c\u0941\u0915\u093f\u0902\u0917 \u092e\u0947\u0902 \u0938\u094d\u091f\u093e\u0907\u0932\u093f\u0938\u094d\u091f \u091a\u0941\u0928 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902, \u092f\u093e \u092a\u0939\u0932\u093e \u0916\u093e\u0932\u0940 \u0938\u094d\u091f\u093e\u0907\u0932\u093f\u0938\u094d\u091f \u0930\u0916 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902. \u0928\u093e\u092e \u0938\u0948\u0932\u0942\u0928 \u0915\u0940 \u0938\u093e\u0907\u091f \u092a\u0930 \u091b\u092a\u0940 \u0938\u092e\u0940\u0915\u094d\u0937\u093e\u0913\u0902 \u0938\u0947 \u0939\u0948\u0902.",
      walkin: "\u092c\u093f\u0928\u093e \u0905\u092a\u0949\u0907\u0902\u091f\u092e\u0947\u0902\u091f \u092d\u0940 \u0906 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902. \u0915\u0932\u0930, \u0915\u0947\u0930\u093e\u091f\u093f\u0928, \u090f\u0915\u094d\u0938\u091f\u0947\u0902\u0936\u0928 \u0914\u0930 \u092c\u094d\u0930\u093e\u0907\u0921\u0932 \u0915\u0947 \u0932\u093f\u090f \u092a\u0939\u0932\u0947 \u092c\u0941\u0915 \u0915\u0930\u0947\u0902.",
      brands: "\u0938\u0948\u0932\u0942\u0928 L'Or\u00e9al Professionnel, Matrix, Botoliss \u0914\u0930 &done \u0915\u0947 \u092a\u094d\u0930\u094b\u0921\u0915\u094d\u091f \u0907\u0938\u094d\u0924\u0947\u092e\u093e\u0932 \u0915\u0930\u0924\u093e \u0939\u0948.",
      fallback: "\u0907\u0938 \u0938\u0935\u093e\u0932 \u0915\u093e \u091c\u0935\u093e\u092c \u092e\u0947\u0930\u0947 \u092a\u093e\u0938 \u0928\u0939\u0940\u0902 \u0939\u0948. \u0938\u0948\u0932\u0942\u0928 \u092a\u0930 \u0915\u0949\u0932 \u0915\u0930\u0947\u0902 +91 96637 88314, \u092f\u093e \u092c\u0941\u0915 \u092a\u0947\u091c \u0916\u094b\u0932\u0947\u0902."
    },
    kn: {
      greeting: "\u0ca8\u0cae\u0cb8\u0ccd\u0c95\u0cbe\u0cb0. \u0c87\u0ca6\u0cc1 \u0c95\u0cb2\u0ccd\u0caf\u0cbe\u0ca3\u0ccd \u0ca8\u0c97\u0cb0\u0ca6, CMR \u0cae\u0cc7\u0ca8\u0ccd \u0cb0\u0ccb\u0ca1\u0ccd\u200c\u0ca8\u0cb2\u0ccd\u0cb2\u0cbf\u0cb0\u0cc1\u0cb5 Adorn & Admire. \u0cb8\u0cc7\u0cb5\u0cc6, \u0cac\u0cc6\u0cb2\u0cc6, \u0cb8\u0cae\u0caf \u0c85\u0ca5\u0cb5\u0cbe \u0cac\u0cc1\u0c95\u0cbf\u0c82\u0c97\u0ccd \u0cac\u0c97\u0ccd\u0c97\u0cc6 \u0c95\u0cc7\u0cb3\u0cbf.",
      timings: "\u0ca8\u0cbe\u0cb5\u0cc1 \u0cb5\u0cbe\u0cb0\u0ca6 \u0c8e\u0cb2\u0ccd\u0cb2\u0cbe \u0c8f\u0cb3\u0cc1 \u0ca6\u0cbf\u0ca8 \u0ca4\u0cc6\u0cb0\u0cc6\u0ca6\u0cbf\u0cb0\u0cc1\u0ca4\u0ccd\u0ca4\u0cc7\u0cb5\u0cc6, \u0cac\u0cc6\u0cb3\u0cbf\u0c97\u0ccd\u0c97\u0cc6 10:30 \u0cb0\u0cbf\u0c82\u0ca6 \u0cb0\u0cbe\u0ca4\u0ccd\u0cb0\u0cbf 9 \u0c97\u0c82\u0c9f\u0cc6\u0cb5\u0cb0\u0cc6\u0c97\u0cc6. \u0cac\u0ca3\u0ccd\u0ca3, \u0c95\u0cc6\u0cb0\u0cbe\u0c9f\u0cbf\u0ca8\u0ccd, \u0ca8\u0cc7\u0cb2\u0ccd \u0c8e\u0c95\u0ccd\u0cb8\u0ccd\u0c9f\u0cc6\u0ca8\u0ccd\u0cb6\u0ca8\u0ccd \u0cae\u0ca4\u0ccd\u0ca4\u0cc1 \u0cae\u0ca6\u0cc1\u0cb5\u0cc6 \u0c95\u0cc6\u0cb2\u0cb8\u0c95\u0ccd\u0c95\u0cc6 \u0ca6\u0cca\u0ca1\u0ccd\u0ca1 \u0cb8\u0cb2\u0ccd\u0caf\u0cc2 \u0cac\u0cc7\u0c95\u0cc1, \u0cb9\u0cbe\u0c97\u0cc6 \u0cae\u0cca\u0ca6\u0cb2\u0cc7 \u0cac\u0cc1\u0c95\u0ccd \u0cae\u0cbe\u0ca1\u0cbf.",
      where: "\u0cb5\u0cbf \u0caa\u0cbf \u0caa\u0ccd\u0cb2\u0cbe\u0c9c\u0cbe, \u0ca8\u0c82\u0cac\u0cb0\u0ccd 420 \u0cb0 \u0cae\u0cca\u0ca6\u0cb2\u0ca8\u0cc7 \u0cae\u0cb9\u0ca1\u0cbf, CMR \u0cae\u0cc7\u0ca8\u0ccd \u0cb0\u0ccb\u0ca1\u0ccd, HRBR \u0cb2\u0cc7\u0cb8\u0ccd\u0cb5\u0cc6\u0c9f\u0ccd \u0c8e\u0cb0\u0ca1\u0ca8\u0cc7 \u0cac\u0ccd\u0cb2\u0cbe\u0c95\u0ccd, \u0c95\u0cb2\u0ccd\u0caf\u0cbe\u0ca3\u0ccd \u0ca8\u0c97\u0cb0, \u0cac\u0cc6\u0c82\u0c97\u0cb3\u0cc2\u0cb0\u0cc1 560043.",
      phone: "\u0cb8\u0cb2\u0cc2\u0ca8\u0ccd \u0ca8\u0c82\u0cac\u0cb0\u0ccd +91 96637 88314. \u0c8e\u0cb0\u0ca1\u0ca8\u0cc7 \u0ca8\u0c82\u0cac\u0cb0\u0ccd +91 91104 23554.",
      book: "\u0cac\u0cc1\u0c95\u0ccd \u0caa\u0cc1\u0c9f \u0ca4\u0cc6\u0cb0\u0cc6\u0caf\u0cbf\u0cb0\u0cbf: \u0cb8\u0cc7\u0cb5\u0cc6, \u0cb8\u0ccd\u0c9f\u0cc8\u0cb2\u0cbf\u0cb8\u0ccd\u0c9f\u0ccd, \u0ca6\u0cbf\u0ca8 \u0cae\u0ca4\u0ccd\u0ca4\u0cc1 \u0cb8\u0cae\u0caf \u0c86\u0caf\u0ccd\u0c95\u0cc6 \u0cae\u0cbe\u0ca1\u0cbf. \u0cae\u0cc2\u0cb2\u0cc6 \u0cb8\u0c82\u0c96\u0cc6\u0caf \u0c9c\u0cca\u0ca4\u0cc6 \u0cb5\u0cbe\u0c9f\u0ccd\u0cb8\u0ccd\u0c85\u0caa\u0ccd \u0cae\u0cc2\u0cb2\u0c95 \u0cb8\u0cb2\u0cc2\u0ca8\u0ccd\u200c\u0c97\u0cc6 \u0cb9\u0ccb\u0c97\u0cc1\u0ca4\u0ccd\u0ca4\u0ca6\u0cc6.",
      price: "\u0c88 \u0cb8\u0cc8\u0c9f\u0ccd\u200c\u0ca8\u0cb2\u0ccd\u0cb2\u0cbf \u0cac\u0cc6\u0cb2\u0cc6\u0c97\u0cb3\u0cc1 \u0c89\u0ca6\u0cbe\u0cb9\u0cb0\u0ca3\u0cc6 \u0cae\u0cbe\u0ca4\u0ccd\u0cb0. \u0cb8\u0cb2\u0cc2\u0ca8\u0ccd \u0ca8\u0cbf\u0c9c \u0cac\u0cc6\u0cb2\u0cc6\u0caf\u0ca8\u0ccd\u0ca8\u0cc1 \u0cb5\u0cbe\u0c9f\u0ccd\u0cb8\u0ccd\u0c85\u0caa\u0ccd \u0ca8\u0cb2\u0ccd\u0cb2\u0cbf \u0ca4\u0cbf\u0cb3\u0cbf\u0baa\u0c9f\u0ccd\u0c9f\u0cbf\u0cb8\u0cc1\u0ca4\u0ccd\u0ca4\u0ca6\u0cc6.",
      first: "\u0cae\u0cca\u0ca6\u0cb2 \u0cad\u0cc7\u0c9f\u0cbf\u0caf \u0caa\u0cc1\u0c9f\u0ca6\u0cb2\u0ccd\u0cb2\u0cbf \u0c92\u0cb3\u0c97\u0cc6 \u0cac\u0ca8\u0ccd\u0ca6\u0cbe\u0c97 \u0c8f\u0ca8\u0cc1 \u0ca8\u0ca1\u0cc6\u0caf\u0cc1\u0ca4\u0ccd\u0ca4\u0ca6\u0cc6, \u0c8f\u0ca8\u0cc1 \u0ca4\u0c82\u0ca6\u0cc1\u0c95\u0cca\u0cb3\u0ccd\u0cb3\u0cac\u0cc7\u0c95\u0cc1 \u0c8e\u0c82\u0cac\u0cc1\u0ca6\u0ca8\u0ccd\u0ca8\u0cc2 \u0c87\u0ca6\u0cc6.",
      bridal: "\u0cae\u0ca6\u0cc1\u0cb5\u0cc6 \u0cae\u0ca4\u0ccd\u0ca4\u0cc1 \u0c95\u0cbe\u0cb0\u0ccd\u0caf\u0c95\u0ccd\u0cb0\u0cae\u0c97\u0cb3\u0cbf\u0c97\u0cc6 \u0caa\u0ccd\u0cb0\u0ca4\u0ccd\u0caf\u0cc7\u0c95 \u0caa\u0cc1\u0c9f \u0c87\u0ca6\u0cc6: \u0ca6\u0cbf\u0ca8\u0cbe\u0c82\u0c95, \u0c8e\u0cb7\u0ccd\u0c9f\u0cc1 \u0c9c\u0ca8, \u0caf\u0cbe\u0cb5 \u0cb8\u0cc7\u0cb5\u0cc6\u0c97\u0cb3\u0cc1. \u0cb8\u0cb2\u0cc2\u0ca8\u0ccd \u0caf\u0ccb\u0c9c\u0ca8\u0cc6 \u0cae\u0ca4\u0ccd\u0ca4\u0cc1 \u0cac\u0cc6\u0cb2\u0cc6 \u0c95\u0cb3\u0cc1\u0cb9\u0cbf\u0cb8\u0cc1\u0ca4\u0ccd\u0ca4\u0ca6\u0cc6.",
      patch: "\u0cac\u0ca3\u0ccd\u0ca3, \u0c95\u0cc6\u0cb0\u0cbe\u0c9f\u0cbf\u0ca8\u0ccd, \u0cb8\u0ccd\u0cae\u0cc2\u0ca4\u0ca8\u0cbf\u0c82\u0c97\u0ccd \u0cae\u0ca4\u0ccd\u0ca4\u0cc1 \u0cb9\u0cc6\u0caf\u0cb0\u0ccd \u0cac\u0ccb\u0c9f\u0cbe\u0c95\u0ccd\u0cb8\u0ccd \u0cae\u0cca\u0ca6\u0cb2\u0cc7 \u0cb8\u0cb2\u0cc2\u0ca8\u0ccd\u200c\u0ca8\u0cb2\u0ccd\u0cb2\u0cbf \u0caa\u0ccd\u0caf\u0cbe\u0c9a\u0ccd \u0c9f\u0cc6\u0cb8\u0ccd\u0c9f\u0ccd \u0cae\u0cbe\u0ca1\u0cac\u0cc7\u0c95\u0cc1, \u0c85\u0caa\u0cbe\u0caf\u0cbf\u0c82\u0c9f\u0ccd\u0cae\u0cc6\u0c82\u0c9f\u0ccd\u0c97\u0cc6 48 \u0c97\u0c82\u0c9f\u0cc6 \u0cae\u0cca\u0ca6\u0cb2\u0cc6.",
      stylists: "\u0cac\u0cc1\u0c95\u0cbf\u0c82\u0c97\u0ccd\u200c\u0ca8\u0cb2\u0ccd\u0cb2\u0cbf \u0cb8\u0ccd\u0c9f\u0cc8\u0cb2\u0cbf\u0cb8\u0ccd\u0c9f\u0ccd \u0c86\u0caf\u0ccd\u0c95\u0cc6 \u0cae\u0cbe\u0ca1\u0cac\u0cb9\u0cc1\u0ca6\u0cc1, \u0c85\u0ca5\u0cb5\u0cbe \u0cae\u0cca\u0ca6\u0cb2 \u0cb2\u0cad\u0ccd\u0caf\u0cb0\u0cc1 \u0c8e\u0c82\u0cac \u0c86\u0caf\u0ccd\u0c95\u0cc6 \u0cae\u0cbe\u0ca1\u0cac\u0cb9\u0cc1\u0ca6\u0cc1.",
      walkin: "\u0cac\u0cc1\u0c95\u0cbf\u0c82\u0c97\u0ccd \u0c87\u0cb2\u0ccd\u0cb2\u0ca6\u0cc6\u0caf\u0cc2 \u0cac\u0cb0\u0cac\u0cb9\u0cc1\u0ca6\u0cc1. \u0cac\u0ca3\u0ccd\u0ca3, \u0c95\u0cc6\u0cb0\u0cbe\u0c9f\u0cbf\u0ca8\u0ccd, \u0c8e\u0c95\u0ccd\u0cb8\u0ccd\u0c9f\u0cc6\u0ca8\u0ccd\u0cb6\u0ca8\u0ccd \u0cae\u0ca4\u0ccd\u0ca4\u0cc1 \u0cae\u0ca6\u0cc1\u0cb5\u0cc6 \u0c95\u0cc6\u0cb2\u0cb8\u0c95\u0ccd\u0c95\u0cc6 \u0cae\u0cca\u0ca6\u0cb2\u0cc7 \u0cac\u0cc1\u0c95\u0ccd \u0cae\u0cbe\u0ca1\u0cbf.",
      brands: "\u0cb8\u0cb2\u0cc2\u0ca8\u0ccd L'Or\u00e9al Professionnel, Matrix, Botoliss \u0cae\u0ca4\u0ccd\u0ca4\u0cc1 &done \u0c89\u0ca4\u0ccd\u0caa\u0ca8\u0ccd\u0ca8\u0c97\u0cb3\u0ca8\u0ccd\u0ca8\u0cc1 \u0cac\u0cb3\u0cb8\u0cc1\u0ca4\u0ccd\u0ca4\u0ca6\u0cc6.",
      fallback: "\u0c88 \u0caa\u0ccd\u0cb0\u0cb6\u0ccd\u0ca8\u0cc6\u0c97\u0cc6 \u0c89\u0ca4\u0ccd\u0ca4\u0cb0 \u0ca8\u0ca8\u0ccd\u0ca8 \u0cac\u0cb3\u0cbf \u0c87\u0cb2\u0ccd\u0cb2. \u0cb8\u0cb2\u0cc2\u0ca8\u0ccd\u200c\u0c97\u0cc6 \u0c95\u0cb0\u0cc6 \u0cae\u0cbe\u0ca1\u0cbf +91 96637 88314."
    }
  },

  assistant: {
    endpoint: "https://api.groq.com/openai/v1/chat/completions",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "openai/gpt-oss-20b"]
  }
};
