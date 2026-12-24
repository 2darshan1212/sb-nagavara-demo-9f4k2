/* S.B Coaching Centre - one place for everything the owner may change.
   Every page reads this file. Edit a value here and the whole site follows. */

var CONFIG = {
  centre: {
    initials: "SB",
    slug: "sb",
    name: "S.B Coaching Centre",
    tagline: "Coaching for SSLC, PUC, NEET, JEE and CET",
    address: "Govindapura Main Road, Rashad Nagar, Govindapura",
    area: "Nagavara, Bengaluru 560045",
    phone: "+91 96115 29511",
    waNumber: "919611529511",
    rating: "5.0",
    reviews: 335,
    hours: "Mon to Sat, 6:00 am to 9:00 pm",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=S.B+Coaching+Centre+Govindapura+Main+Road+Nagavara+Bengaluru+560045"
  },

  heroTitle: "The year that decides the next five. Start it in the right class.",
  heroLede: "SSLC, PUC, NEET, JEE and CET coaching in Nagavara, six days a week. See the fee, the batch timing and the chapters covered before you visit, then sit one class free.",
  admissions: {
    year: "2027-28",
    seatsLeft: 6
  },

  disclaimer: "Fees, batch timings, results, seat counts and office hours on this site are example figures. They are replaced with the centre's real numbers.",

  courses: [
    {
      id: "sslc",
      name: "SSLC",
      level: "Class 10",
      blurb: "The board year, taught chapter by chapter with a test after every unit.",
      fee: "\u20b918,000 / year",
      timing: "Mon to Sat, 6:00 to 8:00 am",
      duration: "Full academic year, two hours a day",
      result: "94% of students scored above 80 in 2026",
      faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Mathematics", topics: ["Arithmetic and progressions", "Algebra and polynomials", "Pair of linear equations", "Geometry and constructions", "Trigonometry", "Coordinate geometry", "Statistics and probability", "Mensuration"] },
        { name: "Science", topics: ["Chemical reactions and acids, bases, salts", "Metals, non-metals and carbon compounds", "Life processes and control in organisms", "Heredity and evolution", "Light, refraction and lenses", "Electricity and magnetic effects of current"] }
      ]
    },
    {
      id: "puc",
      name: "PUC",
      level: "Class 11 and 12",
      blurb: "Science stream, built around the board paper and the entrance exams together.",
      fee: "\u20b924,000 / year",
      timing: "Mon to Sat, 7:00 to 9:00 am",
      duration: "Two years, two hours a day",
      result: "90% of students scored above 80 in 2026",
      faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Physics", topics: ["Units, motion and laws of motion", "Work, energy and rotation", "Thermodynamics and kinetic theory", "Oscillations and waves", "Electrostatics and current electricity", "Magnetism, optics and modern physics"] },
        { name: "Chemistry", topics: ["Atomic structure and periodicity", "Chemical bonding and equilibrium", "Organic basics and hydrocarbons", "Solutions and electrochemistry", "Coordination compounds", "Biomolecules and polymers"] },
        { name: "Mathematics", topics: ["Sets, relations and functions", "Complex numbers and quadratic equations", "Matrices, determinants and vectors", "Limits, continuity and derivatives", "Integrals and differential equations", "Probability and three dimensional geometry"] }
      ]
    },
    {
      id: "neet",
      name: "NEET",
      level: "Class 11, 12 and repeaters",
      blurb: "Physics, Chemistry and Biology with a weekly paper in the NEET pattern.",
      fee: "\u20b945,000 / year",
      timing: "Mon to Sat, 4:00 to 7:00 pm",
      duration: "One year, three hours a day",
      result: "14 students qualified in 2026",
      faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Physics", topics: ["Mechanics and gravitation", "Thermal and kinetic physics", "Oscillations and waves", "Current electricity and magnetism", "Optics and modern physics", "Electronic devices"] },
        { name: "Chemistry", topics: ["Physical chemistry and thermodynamics", "Inorganic chemistry and periodic trends", "Organic reactions and mechanisms", "Coordination and biomolecules", "Practical chemistry"] },
        { name: "Biology", topics: ["Cell structure and physiology", "Plant and human physiology", "Genetics and evolution", "Reproduction and development", "Ecology and environment", "Biotechnology and human welfare"] }
      ]
    },
    {
      id: "jee",
      name: "JEE",
      level: "Main and Advanced",
      blurb: "Problem-first coaching, with the hard questions worked out in class.",
      fee: "\u20b945,000 / year",
      timing: "Mon to Sat, 4:00 to 7:00 pm",
      duration: "One year, three hours a day",
      result: "11 students cleared JEE Main in 2026",
      faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Physics", topics: ["Kinematics and Newton's laws", "Work, energy and rotation", "Electrostatics and circuits", "Magnetism and electromagnetic induction", "Optics and modern physics", "Experimental physics"] },
        { name: "Chemistry", topics: ["Atomic structure and bonding", "Equilibrium and thermodynamics", "Electrochemistry and kinetics", "Organic reaction mechanisms", "Coordination compounds", "Practical chemistry"] },
        { name: "Mathematics", topics: ["Algebra and quadratics", "Complex numbers and progressions", "Trigonometry and inverse trigonometry", "Coordinate geometry and conics", "Calculus and limits", "Vectors, 3D geometry and probability"] }
      ]
    },
    {
      id: "cet",
      name: "CET",
      level: "KCET",
      blurb: "Karnataka CET preparation with the paper pattern and speed practised weekly.",
      fee: "\u20b930,000 / year",
      timing: "Mon to Sat, 5:00 to 7:00 pm",
      duration: "One year, two hours a day",
      result: "22 students ranked under 10,000 in 2026",
      faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Physics", topics: ["Mechanics and gravitation", "Thermal physics", "Oscillations and waves", "Electricity and magnetism", "Optics and modern physics"] },
        { name: "Chemistry", topics: ["Atomic structure and bonding", "Equilibrium and thermodynamics", "Organic chemistry basics", "Coordination compounds", "Practical chemistry"] },
        { name: "Mathematics", topics: ["Algebra and progressions", "Trigonometry", "Coordinate geometry", "Calculus", "Vectors, 3D geometry and probability"] }
      ]
    }
  ],

  assistant: {
    endpoint: "https://api.groq.com/openai/v1/chat/completions",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "openai/gpt-oss-20b"]
  },

  fiveQuestions: {
    en: [
      { q: "Fees", a: "The fee shown for each course is a sample. Ask at the centre for the exact amount for your class, and whether it can be paid in instalments." },
      { q: "Timings", a: "Batch timings are shown on every course page. Ask at the centre which batch is running for your class right now." },
      { q: "Syllabus", a: "Each course page lists the subjects and the chapters covered. Ask at the centre what the current batch has finished." },
      { q: "Results", a: "The result line for each course is a sample. Ask at the centre for last year's results for your class." },
      { q: "Demo class", a: "One demo class is free. Fill the booking form and the centre confirms the day and time on WhatsApp." }
    ],
    hi: [
      { q: "फीस", a: "हर कोर्स की जो फीस दिख रही है वह नमूना है। अपनी क्लास की सही फीस सेंटर पर पूछें, और यह भी कि किश्तों में जमा हो सकती है या नहीं।" },
      { q: "टाइमिंग", a: "बैच टाइमिंग हर कोर्स पेज पर लिखी है। सेंटर पर पूछें कि आपकी क्लास का अभी कौन सा बैच चल रहा है।" },
      { q: "सिलेबस", a: "हर कोर्स पेज पर विषय और चैप्टर लिखे हैं। सेंटर पर पूछें कि मौजूदा बैच में क्या पूरा हो चुका है।" },
      { q: "रिजल्ट", a: "हर कोर्स की रिजल्ट लाइन नमूना है। अपनी क्लास के पिछले साल के रिजल्ट सेंटर पर पूछें।" },
      { q: "डेमो क्लास", a: "एक डेमो क्लास फ्री है। बुकिंग फॉर्म भरें, सेंटर WhatsApp पर दिन और समय पक्का करेगा।" }
    ],
    kn: [
      { q: "ಶುಲ್ಕ", a: "ಪ್ರತಿ ಕೋರ್ಸ್‌ಗೆ ಕಾಣುವ ಶುಲ್ಕ ಮಾದರಿ. ನಿಮ್ಮ ತರಗತಿಯ ನಿಖರ ಶುಲ್ಕವನ್ನು ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ, ಕಂತುಗಳಲ್ಲಿ ಕಟ್ಟಬಹುದೇ ಎಂದೂ ಕೇಳಿ." },
      { q: "ಸಮಯ", a: "ಬ್ಯಾಚ್ ಸಮಯ ಪ್ರತಿ ಕೋರ್ಸ್ ಪುಟದಲ್ಲಿದೆ. ನಿಮ್ಮ ತರಗತಿಯ ಯಾವ ಬ್ಯಾಚ್ ಈಗ ನಡೆಯುತ್ತಿದೆ ಎಂದು ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ." },
      { q: "ಪಠ್ಯಕ್ರಮ", a: "ಪ್ರತಿ ಕೋರ್ಸ್ ಪುಟದಲ್ಲಿ ವಿಷಯಗಳು ಮತ್ತು ಪಾಠಗಳು ಇವೆ. ಈಗಿನ ಬ್ಯಾಚ್‌ನಲ್ಲಿ ಏನು ಮುಗಿದಿದೆ ಎಂದು ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ." },
      { q: "ಫಲಿತಾಂಶ", a: "ಪ್ರತಿ ಕೋರ್ಸ್‌ನ ಫಲಿತಾಂಶ ಸಾಲು ಮಾದರಿ. ನಿಮ್ಮ ತರಗತಿಯ ಕಳೆದ ವರ್ಷದ ಫಲಿತಾಂಶವನ್ನು ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ." },
      { q: "ಡೆಮೊ ತರಗತಿ", a: "ಒಂದು ಡೆಮೊ ತರಗತಿ ಉಚಿತ. ಬುಕಿಂಗ್ ಫಾರ್ಮ್ ತುಂಬಿ, ಕೇಂದ್ರ WhatsApp ನಲ್ಲಿ ದಿನ ಮತ್ತು ಸಮಯ ಖಚಿತಪಡಿಸುತ್ತದೆ." }
    ]
  }
};

/* Batch options and seats, used by the booking flow */
CONFIG.batches = {
  sslc: [ { time: "6:00 to 8:00 am", seats: 6 }, { time: "4:00 to 6:00 pm", seats: 4 }, { time: "6:30 to 8:30 pm", seats: 2 } ],
  puc:  [ { time: "7:00 to 9:00 am", seats: 5 }, { time: "4:00 to 6:00 pm", seats: 3 }, { time: "6:30 to 8:30 pm", seats: 6 } ],
  neet: [ { time: "4:00 to 7:00 pm", seats: 4 }, { time: "6:00 to 9:00 am", seats: 3 }, { time: "7:00 to 10:00 pm", seats: 6 } ],
  jee:  [ { time: "4:00 to 7:00 pm", seats: 2 }, { time: "6:00 to 9:00 am", seats: 5 }, { time: "7:00 to 10:00 pm", seats: 4 } ],
  cet:  [ { time: "5:00 to 7:00 pm", seats: 6 }, { time: "6:00 to 8:00 am", seats: 3 }, { time: "7:00 to 9:00 pm", seats: 5 } ]
};

/* Sample student for the parent portal. Replace with the centre's real data. */
CONFIG.student = {
  label: "Sample student",
  name: "[Student name]",
  course: "NEET",
  batch: "4:00 to 7:00 pm",
  month: "December 2026",
  workingDays: 24,
  presentDays: [1,2,3,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24],
  absentDays: [4,11],
  fee: {
    total: "\u20b945,000",
    paid: "\u20b930,000",
    due: "\u20b915,000",
    dueDate: "5 January 2027",
    note: "One instalment left for this year"
  },
  tests: [
    { name: "Unit test 4", subject: "Physics", score: "42 / 50", date: "18 Dec 2026" },
    { name: "Weekly paper 12", subject: "Biology", score: "68 / 90", date: "12 Dec 2026" },
    { name: "Unit test 3", subject: "Chemistry", score: "38 / 50", date: "5 Dec 2026" }
  ]
};


/* Owner dashboard figures, timetable and homework for the sample student.
   All sample data, labelled as such on the page. */
CONFIG.admin = {
  feesCollected: "₹3,84,000",
  feesPending: "₹96,000",
  batchTotal: 24
};

CONFIG.timetable = [
  { day: "Monday", slots: [ { time: "4:00 - 5:15", subject: "Physics", topic: "Current chapter, worked examples" }, { time: "5:30 - 6:45", subject: "Chemistry", topic: "New topic, class notes" } ] },
  { day: "Tuesday", slots: [ { time: "4:00 - 5:15", subject: "Biology", topic: "Problem set in class" }, { time: "5:30 - 6:45", subject: "Physics", topic: "Doubt clearing" } ] },
  { day: "Wednesday", slots: [ { time: "4:00 - 5:15", subject: "Chemistry", topic: "Practical and diagrams" }, { time: "5:30 - 6:45", subject: "Biology", topic: "Weekly paper discussion" } ] },
  { day: "Thursday", slots: [ { time: "4:00 - 5:15", subject: "Physics", topic: "Chapter test" }, { time: "5:30 - 6:45", subject: "Chemistry", topic: "New topic" } ] },
  { day: "Friday", slots: [ { time: "4:00 - 5:15", subject: "Biology", topic: "Revision and questions" }, { time: "5:30 - 6:45", subject: "Physics", topic: "Past paper practice" } ] },
  { day: "Saturday", slots: [ { time: "9:00 - 11:00", subject: "All subjects", topic: "Full length paper, marked in class" } ] }
];

CONFIG.homework = [
  { subject: "Physics", task: "Exercise 4.2, questions 1 to 8", due: "Tomorrow" },
  { subject: "Chemistry", task: "Write up the practical in the record book", due: "Thursday" },
  { subject: "Biology", task: "Revise last week's test paper", due: "Saturday" }
];
