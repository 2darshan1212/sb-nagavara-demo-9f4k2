/* Kaizen Academy - one place for everything the owner may change. */

var CONFIG = {
  centre: {
    initials: "KA",
    slug: "kaizen",
    name: "Kaizen Academy",
    tagline: "PUC day scholars, taught in small batches",
    address: "FAZ Avenue, 6th Cross, Rashad Nagar, Govindapura Main Road",
    area: "Bengaluru 560045",
    phone: "+91 99865 61240",
    waNumber: "919986561240",
    rating: "4.8",
    reviews: 358,
    hours: "Mon to Sat, 7:00 am to 8:30 pm",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kaizen+Academy+FAZ+Avenue+6th+Cross+Rashad+Nagar+Govindapura+Main+Road+Bengaluru+560045"
  },
  heroTitle: "The day a PUC student actually has, planned hour by hour.",
  heroLede: "College in the morning, the academy in the afternoon, revision at home in the evening. Kaizen Academy teaches the PUC day scholar's whole day, not just the two hours in class.",
  admissions: { year: "2027-28", seatsLeft: 4 },
  disclaimer: "Fees, batch timings, results, seat counts, batch size and office hours on this site are example figures. They are replaced with the academy's real numbers.",
  courses: [
    { id: "puc", name: "PUC day scholars", level: "Class 11 and 12",
      blurb: "The full day, planned: college in the morning, coaching after, revision before the test.",
      fee: "\u20b948,000 / year", timing: "Mon to Sat, 2:30 to 6:30 pm", duration: "Two years, four hours a day",
      result: "91% of the 2026 batch scored above 85", faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Physics", topics: ["Mechanics and rotation", "Thermodynamics and kinetic theory", "Oscillations and waves", "Electrostatics and circuits", "Optics and modern physics"] },
        { name: "Chemistry", topics: ["Atomic structure and bonding", "Equilibrium and thermodynamics", "Organic mechanisms", "Electrochemistry", "Biomolecules"] },
        { name: "Mathematics", topics: ["Algebra and complex numbers", "Matrices, determinants and vectors", "Limits and derivatives", "Integrals", "Probability and 3D geometry"] }
      ] },
    { id: "sslc", name: "SSLC", level: "Class 10",
      blurb: "The board year, with a written test every fortnight and the paper discussed in class.",
      fee: "\u20b932,000 / year", timing: "Mon to Sat, 6:30 to 8:30 am", duration: "Full academic year, two hours a day",
      result: "96% of the 2026 batch scored above 85", faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Mathematics", topics: ["Arithmetic and progressions", "Algebra", "Geometry and constructions", "Trigonometry", "Statistics and mensuration"] },
        { name: "Science", topics: ["Chemical reactions and acids, bases, salts", "Life processes and heredity", "Light and electricity", "Carbon compounds"] }
      ] },
    { id: "cbse", name: "CBSE", level: "Class 9 and 10",
      blurb: "CBSE chapters taught to the board paper, with the NCERT exercises worked through in class.",
      fee: "\u20b934,000 / year", timing: "Mon to Sat, 5:00 to 7:00 pm", duration: "Full academic year, two hours a day",
      result: "93% of the 2026 batch scored above 85", faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Mathematics", topics: ["Number systems and polynomials", "Linear equations", "Triangles and circles", "Trigonometry", "Surface areas and statistics"] },
        { name: "Science", topics: ["Chemical reactions and metals", "Life processes", "Light, electricity and magnetism", "Heredity and environment"] }
      ] },
    { id: "neet", name: "NEET", level: "Class 11, 12 and repeaters",
      blurb: "Physics, Chemistry and Biology with a full-length paper every Sunday, marked and reviewed.",
      fee: "\u20b975,000 / year", timing: "Mon to Sat, 6:00 to 9:00 am", duration: "One year, three hours a day",
      result: "19 students qualified in 2026", faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Physics", topics: ["Mechanics and gravitation", "Thermal physics", "Electricity and magnetism", "Optics and modern physics"] },
        { name: "Chemistry", topics: ["Physical chemistry", "Inorganic trends and coordination", "Organic reactions", "Practical chemistry"] },
        { name: "Biology", topics: ["Cell and physiology", "Genetics and evolution", "Reproduction and development", "Ecology and biotechnology"] }
      ] },
    { id: "jee", name: "JEE", level: "Main and Advanced",
      blurb: "Problem-first classes, with the harder questions solved in front of the batch.",
      fee: "\u20b975,000 / year", timing: "Mon to Sat, 6:00 to 9:00 am", duration: "One year, three hours a day",
      result: "15 students cleared JEE Main in 2026", faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Physics", topics: ["Kinematics and laws of motion", "Work, energy and rotation", "Electrostatics and circuits", "Magnetism and optics"] },
        { name: "Chemistry", topics: ["Atomic structure and bonding", "Equilibrium and kinetics", "Organic mechanisms", "Coordination compounds"] },
        { name: "Mathematics", topics: ["Algebra and progressions", "Trigonometry", "Coordinate geometry and conics", "Calculus", "Vectors and probability"] }
      ] }
  ],
  assistant: {
    endpoint: "https://api.groq.com/openai/v1/chat/completions",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "openai/gpt-oss-20b"]
  },
  fiveQuestions: {
    en: [
      { q: "Fees", a: "The fee shown for each course is a sample. Ask at the academy for the exact amount for your batch, and what it covers." },
      { q: "Timings", a: "Batch timings are on every course page. Ask at the academy which batch is running for your class now." },
      { q: "Syllabus", a: "Each course page lists the subjects and chapters covered. Ask what the current batch has finished." },
      { q: "Results", a: "The result line for each course is a sample. Ask at the academy for last year's results." },
      { q: "Demo class", a: "One demo class is free. Fill the booking form and the academy confirms the day and time on WhatsApp." }
    ],
    hi: [
      { q: "फीस", a: "हर कोर्स की जो फीस दिख रही है वह नमूना है। अपने बैच की सही फीस और उसमें क्या शामिल है, एकेडमी पर पूछें।" },
      { q: "टाइमिंग", a: "बैच टाइमिंग हर कोर्स पेज पर है। एकेडमी पर पूछें कि आपकी क्लास का अभी कौन सा बैच चल रहा है।" },
      { q: "सिलेबस", a: "हर कोर्स पेज पर विषय और चैप्टर लिखे हैं। पूछें कि मौजूदा बैच में क्या पूरा हो चुका है।" },
      { q: "रिजल्ट", a: "हर कोर्स की रिजल्ट लाइन नमूना है। पिछले साल के रिजल्ट एकेडमी पर पूछें।" },
      { q: "डेमो क्लास", a: "एक डेमो क्लास फ्री है। बुकिंग फॉर्म भरें, एकेडमी WhatsApp पर समय पक्का करेगी।" }
    ],
    kn: [
      { q: "ಶುಲ್ಕ", a: "ಪ್ರತಿ ಕೋರ್ಸ್‌ಗೆ ಕಾಣುವ ಶುಲ್ಕ ಮಾದರಿ. ನಿಮ್ಮ ಬ್ಯಾಚ್‌ನ ನಿಖರ ಶುಲ್ಕ ಮತ್ತು ಅದರಲ್ಲಿ ಏನಿದೆ ಎಂದು ಅಕಾಡೆಮಿಯಲ್ಲಿ ಕೇಳಿ." },
      { q: "ಸಮಯ", a: "ಬ್ಯಾಚ್ ಸಮಯ ಪ್ರತಿ ಕೋರ್ಸ್ ಪುಟದಲ್ಲಿದೆ. ನಿಮ್ಮ ತರಗತಿಯ ಯಾವ ಬ್ಯಾಚ್ ಈಗ ನಡೆಯುತ್ತಿದೆ ಎಂದು ಕೇಳಿ." },
      { q: "ಪಠ್ಯಕ್ರಮ", a: "ಪ್ರತಿ ಕೋರ್ಸ್ ಪುಟದಲ್ಲಿ ವಿಷಯ ಮತ್ತು ಪಾಠಗಳಿವೆ. ಈಗಿನ ಬ್ಯಾಚ್‌ನಲ್ಲಿ ಏನು ಮುಗಿದಿದೆ ಎಂದು ಕೇಳಿ." },
      { q: "ಫಲಿತಾಂಶ", a: "ಪ್ರತಿ ಕೋರ್ಸ್‌ನ ಫಲಿತಾಂಶ ಸಾಲು ಮಾದರಿ. ಕಳೆದ ವರ್ಷದ ಫಲಿತಾಂಶವನ್ನು ಅಕಾಡೆಮಿಯಲ್ಲಿ ಕೇಳಿ." },
      { q: "ಡೆಮೊ ತರಗತಿ", a: "ಒಂದು ಡೆಮೊ ತರಗತಿ ಉಚಿತ. ಬುಕಿಂಗ್ ಫಾರ್ಮ್ ತುಂಬಿ, ಅಕಾಡೆಮಿ WhatsApp ನಲ್ಲಿ ಸಮಯ ಖಚಿತಪಡಿಸುತ್ತದೆ." }
    ]
  }
};

CONFIG.batches = {
  puc:  [ { time: "2:30 to 6:30 pm", seats: 4 }, { time: "7:00 to 11:00 am", seats: 6 }, { time: "5:00 to 9:00 pm", seats: 3 } ],
  sslc: [ { time: "6:30 to 8:30 am", seats: 5 }, { time: "4:00 to 6:00 pm", seats: 4 } ],
  cbse: [ { time: "5:00 to 7:00 pm", seats: 6 }, { time: "7:00 to 9:00 am", seats: 2 } ],
  neet: [ { time: "6:00 to 9:00 am", seats: 3 }, { time: "6:00 to 9:00 pm", seats: 5 } ],
  jee:  [ { time: "6:00 to 9:00 am", seats: 2 }, { time: "6:00 to 9:00 pm", seats: 4 } ]
};

CONFIG.student = {
  label: "Sample student",
  name: "[Student name]",
  course: "PUC day scholars",
  batch: "2:30 to 6:30 pm",
  month: "December 2026",
  workingDays: 24,
  presentDays: [1,2,3,4,5,7,8,9,10,11,12,14,15,16,17,18,19,21,22,23,24],
  absentDays: [6,13,20],
  fee: { total: "\u20b948,000", paid: "\u20b936,000", due: "\u20b912,000", dueDate: "10 January 2027", note: "One instalment left for this year" },
  tests: [
    { name: "Unit test 4", subject: "Physics", score: "44 / 50", date: "18 Dec 2026" },
    { name: "Board pattern paper", subject: "Chemistry", score: "72 / 90", date: "11 Dec 2026" },
    { name: "Unit test 3", subject: "Mathematics", score: "46 / 50", date: "4 Dec 2026" }
  ]
};


/* Owner dashboard figures, timetable and homework for the sample student.
   All sample data, labelled as such on the page. */
CONFIG.admin = {
  feesCollected: "₹7,20,000",
  feesPending: "₹1,44,000",
  batchTotal: 24
};

CONFIG.timetable = [
  { day: "Monday", slots: [ { time: "4:00 - 5:15", subject: "Physics", topic: "Current chapter, worked examples" }, { time: "5:30 - 6:45", subject: "Chemistry", topic: "New topic, class notes" } ] },
  { day: "Tuesday", slots: [ { time: "4:00 - 5:15", subject: "Mathematics", topic: "Problem set in class" }, { time: "5:30 - 6:45", subject: "Physics", topic: "Doubt clearing" } ] },
  { day: "Wednesday", slots: [ { time: "4:00 - 5:15", subject: "Chemistry", topic: "Practical and diagrams" }, { time: "5:30 - 6:45", subject: "Mathematics", topic: "Weekly paper discussion" } ] },
  { day: "Thursday", slots: [ { time: "4:00 - 5:15", subject: "Physics", topic: "Chapter test" }, { time: "5:30 - 6:45", subject: "Chemistry", topic: "New topic" } ] },
  { day: "Friday", slots: [ { time: "4:00 - 5:15", subject: "Mathematics", topic: "Revision and questions" }, { time: "5:30 - 6:45", subject: "Physics", topic: "Past paper practice" } ] },
  { day: "Saturday", slots: [ { time: "9:00 - 11:00", subject: "All subjects", topic: "Full length paper, marked in class" } ] }
];

CONFIG.homework = [
  { subject: "Physics", task: "Exercise 4.2, questions 1 to 8", due: "Tomorrow" },
  { subject: "Chemistry", task: "Write up the practical in the record book", due: "Thursday" },
  { subject: "Mathematics", task: "Revise last week's test paper", due: "Saturday" }
];
