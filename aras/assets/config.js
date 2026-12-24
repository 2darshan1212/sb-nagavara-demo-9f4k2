/* Ara's Coaching Centre - one place for everything the owner may change. */

var CONFIG = {
  centre: {
    initials: "AC",
    slug: "aras",
    name: "Ara's Coaching Centre",
    tagline: "Small batches, careful teaching, near Hebbal",
    address: "31, 10th A Cross Road, near Young Scholars Academy, Kanaka Nagar, Hebbal",
    area: "Bengaluru 560045",
    phone: "+91 87620 38157",
    waNumber: "918762038157",
    rating: "4.9",
    reviews: 63,
    hours: "Mon to Sat, 6:30 am to 9:00 pm",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ara%27s+Coaching+Centre+31+10th+A+Cross+Road+Kanaka+Nagar+Hebbal+Bengaluru+560045"
  },
  heroTitle: "You message at 10:40pm. Somebody answers.",
  heroLede: "A small coaching centre in Kanaka Nagar, Hebbal. Fewer students in a batch, so the teacher knows which chapter your child is stuck on, and the phone is answered when you need it.",
  admissions: { year: "2027-28", seatsLeft: 5 },
  disclaimer: "Fees, batch timings, results, seat counts and office hours on this site are example figures. They are replaced with the centre's real numbers.",
  courses: [
    { id: "sslc", name: "SSLC", level: "Class 10",
      blurb: "The board year, taught slowly enough that nobody is left behind.",
      fee: "\u20b916,000 / year", timing: "Mon to Sat, 6:30 to 8:30 am", duration: "Full academic year, two hours a day",
      result: "95% of the 2026 batch scored above 75", faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Mathematics", topics: ["Arithmetic and progressions", "Algebra and linear equations", "Geometry and constructions", "Trigonometry", "Statistics and mensuration"] },
        { name: "Science", topics: ["Chemical reactions and acids, bases, salts", "Life processes and heredity", "Light and electricity", "Carbon compounds"] }
      ] },
    { id: "puc", name: "PUC", level: "Class 11 and 12",
      blurb: "Science stream, with the board paper and the entrance exams prepared together.",
      fee: "\u20b922,000 / year", timing: "Mon to Sat, 5:00 to 7:00 pm", duration: "Two years, two hours a day",
      result: "89% of the 2026 batch scored above 75", faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Physics", topics: ["Motion and laws of motion", "Work, energy and rotation", "Thermodynamics", "Current electricity and magnetism", "Optics"] },
        { name: "Chemistry", topics: ["Atomic structure and bonding", "Equilibrium", "Organic basics", "Electrochemistry"] },
        { name: "Mathematics", topics: ["Sets and functions", "Complex numbers and quadratics", "Matrices and vectors", "Calculus", "Probability"] }
      ] },
    { id: "neet", name: "NEET", level: "Class 11, 12 and repeaters",
      blurb: "Physics, Chemistry and Biology, with the weekly paper marked and discussed.",
      fee: "\u20b940,000 / year", timing: "Mon to Sat, 6:00 to 9:00 pm", duration: "One year, three hours a day",
      result: "9 students qualified in 2026", faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Physics", topics: ["Mechanics and gravitation", "Thermal physics", "Electricity and magnetism", "Optics and modern physics"] },
        { name: "Chemistry", topics: ["Physical chemistry", "Inorganic trends", "Organic reactions", "Practical chemistry"] },
        { name: "Biology", topics: ["Cell and physiology", "Genetics and evolution", "Reproduction", "Ecology"] }
      ] },
    { id: "cet", name: "CET", level: "KCET",
      blurb: "Karnataka CET preparation, with the paper pattern practised every week.",
      fee: "\u20b926,000 / year", timing: "Mon to Sat, 4:30 to 6:30 pm", duration: "One year, two hours a day",
      result: "17 students ranked under 10,000 in 2026", faculty: "[teacher name to confirm]",
      subjects: [
        { name: "Physics", topics: ["Mechanics", "Thermal physics", "Electricity and magnetism", "Optics"] },
        { name: "Chemistry", topics: ["Atomic structure and bonding", "Equilibrium", "Organic basics", "Coordination compounds"] },
        { name: "Mathematics", topics: ["Algebra", "Trigonometry", "Coordinate geometry", "Calculus", "Probability"] }
      ] }
  ],
  assistant: {
    endpoint: "https://api.groq.com/openai/v1/chat/completions",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "openai/gpt-oss-20b"]
  },
  fiveQuestions: {
    en: [
      { q: "Fees", a: "The fee shown for each course is a sample. Ask at the centre for the exact amount for your class, and whether it can be paid in instalments." },
      { q: "Timings", a: "Batch timings are on every course page. Ask at the centre which batch is running for your class now." },
      { q: "Syllabus", a: "Each course page lists the subjects and chapters covered. Ask what the current batch has finished." },
      { q: "Results", a: "The result line for each course is a sample. Ask at the centre for last year's results." },
      { q: "Demo class", a: "One demo class is free. Fill the booking form and the centre confirms the day and time on WhatsApp." }
    ],
    hi: [
      { q: "फीस", a: "हर कोर्स की जो फीस दिख रही है वह नमूना है। अपनी क्लास की सही फीस सेंटर पर पूछें, और किश्तों की भी।" },
      { q: "टाइमिंग", a: "बैच टाइमिंग हर कोर्स पेज पर है। सेंटर पर पूछें कि आपकी क्लास का अभी कौन सा बैच चल रहा है।" },
      { q: "सिलेबस", a: "हर कोर्स पेज पर विषय और चैप्टर लिखे हैं। पूछें कि मौजूदा बैच में क्या पूरा हो चुका है।" },
      { q: "रिजल्ट", a: "हर कोर्स की रिजल्ट लाइन नमूना है। पिछले साल के रिजल्ट सेंटर पर पूछें।" },
      { q: "डेमो क्लास", a: "एक डेमो क्लास फ्री है। बुकिंग फॉर्म भरें, सेंटर WhatsApp पर समय पक्का करेगा।" }
    ],
    kn: [
      { q: "ಶುಲ್ಕ", a: "ಪ್ರತಿ ಕೋರ್ಸ್‌ಗೆ ಕಾಣುವ ಶುಲ್ಕ ಮಾದರಿ. ನಿಮ್ಮ ತರಗತಿಯ ನಿಖರ ಶುಲ್ಕವನ್ನು ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ, ಕಂತುಗಳ ಬಗ್ಗೆಯೂ ಕೇಳಿ." },
      { q: "ಸಮಯ", a: "ಬ್ಯಾಚ್ ಸಮಯ ಪ್ರತಿ ಕೋರ್ಸ್ ಪುಟದಲ್ಲಿದೆ. ನಿಮ್ಮ ತರಗತಿಯ ಯಾವ ಬ್ಯಾಚ್ ಈಗ ನಡೆಯುತ್ತಿದೆ ಎಂದು ಕೇಳಿ." },
      { q: "ಪಠ್ಯಕ್ರಮ", a: "ಪ್ರತಿ ಕೋರ್ಸ್ ಪುಟದಲ್ಲಿ ವಿಷಯ ಮತ್ತು ಪಾಠಗಳಿವೆ. ಈಗಿನ ಬ್ಯಾಚ್‌ನಲ್ಲಿ ಏನು ಮುಗಿದಿದೆ ಎಂದು ಕೇಳಿ." },
      { q: "ಫಲಿತಾಂಶ", a: "ಪ್ರತಿ ಕೋರ್ಸ್‌ನ ಫಲಿತಾಂಶ ಸಾಲು ಮಾದರಿ. ಕಳೆದ ವರ್ಷದ ಫಲಿತಾಂಶವನ್ನು ಕೇಂದ್ರದಲ್ಲಿ ಕೇಳಿ." },
      { q: "ಡೆಮೊ ತರಗತಿ", a: "ಒಂದು ಡೆಮೊ ತರಗತಿ ಉಚಿತ. ಬುಕಿಂಗ್ ಫಾರ್ಮ್ ತುಂಬಿ, ಕೇಂದ್ರ WhatsApp ನಲ್ಲಿ ಸಮಯ ಖಚಿತಪಡಿಸುತ್ತದೆ." }
    ]
  }
};

CONFIG.batches = {
  sslc: [ { time: "6:30 to 8:30 am", seats: 5 }, { time: "4:30 to 6:30 pm", seats: 3 } ],
  puc:  [ { time: "5:00 to 7:00 pm", seats: 4 }, { time: "7:00 to 9:00 am", seats: 2 } ],
  neet: [ { time: "6:00 to 9:00 pm", seats: 3 }, { time: "6:00 to 9:00 am", seats: 5 } ],
  cet:  [ { time: "4:30 to 6:30 pm", seats: 6 }, { time: "6:30 to 8:30 am", seats: 2 } ]
};

CONFIG.student = {
  label: "Sample student",
  name: "[Student name]",
  course: "SSLC",
  batch: "6:30 to 8:30 am",
  month: "December 2026",
  workingDays: 24,
  presentDays: [1,2,3,4,5,6,8,9,10,11,12,13,15,16,17,18,19,20,22,23,24],
  absentDays: [7,14,21],
  fee: { total: "\u20b916,000", paid: "\u20b912,000", due: "\u20b94,000", dueDate: "8 January 2027", note: "Last instalment of the year" },
  tests: [
    { name: "Unit test 4", subject: "Mathematics", score: "45 / 50", date: "19 Dec 2026" },
    { name: "Unit test 3", subject: "Science", score: "41 / 50", date: "12 Dec 2026" },
    { name: "Monthly paper", subject: "Mathematics", score: "43 / 50", date: "5 Dec 2026" }
  ]
};


/* Owner dashboard figures, timetable and homework for the sample student.
   All sample data, labelled as such on the page. */
CONFIG.admin = {
  feesCollected: "₹1,42,000",
  feesPending: "₹38,000",
  batchTotal: 24
};

CONFIG.timetable = [
  { day: "Monday", slots: [ { time: "4:00 - 5:15", subject: "Mathematics", topic: "Current chapter, worked examples" }, { time: "5:30 - 6:45", subject: "Science", topic: "New topic, class notes" } ] },
  { day: "Tuesday", slots: [ { time: "4:00 - 5:15", subject: "Science", topic: "Problem set in class" }, { time: "5:30 - 6:45", subject: "Mathematics", topic: "Doubt clearing" } ] },
  { day: "Wednesday", slots: [ { time: "4:00 - 5:15", subject: "Science", topic: "Practical and diagrams" }, { time: "5:30 - 6:45", subject: "Science", topic: "Weekly paper discussion" } ] },
  { day: "Thursday", slots: [ { time: "4:00 - 5:15", subject: "Mathematics", topic: "Chapter test" }, { time: "5:30 - 6:45", subject: "Science", topic: "New topic" } ] },
  { day: "Friday", slots: [ { time: "4:00 - 5:15", subject: "Science", topic: "Revision and questions" }, { time: "5:30 - 6:45", subject: "Mathematics", topic: "Past paper practice" } ] },
  { day: "Saturday", slots: [ { time: "9:00 - 11:00", subject: "All subjects", topic: "Full length paper, marked in class" } ] }
];

CONFIG.homework = [
  { subject: "Mathematics", task: "Exercise 4.2, questions 1 to 8", due: "Tomorrow" },
  { subject: "Science", task: "Write up the practical in the record book", due: "Thursday" },
  { subject: "Science", task: "Revise last week's test paper", due: "Saturday" }
];
