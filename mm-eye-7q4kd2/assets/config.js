/* M M Eye Clinic - one place for everything the clinic may change.
   Every page reads this file. Edit a value here and the whole site follows. */

var CONFIG = {
  centre: {
    slug: "mmeye",
    initials: "MM",
    name: "M M Eye Clinic",
    doctor: "Dr. Madan Raj",
    tagline: "Eye check-ups, cataract and LASIK, in RT Nagar",
    address: "1, 5th B Cross, Bhuvaneshwari Nagar",
    area: "RT Nagar, Bengaluru 560032",
    phone: "+91 99456 62111",
    waNumber: "919945662111",
    rating: "4.9",
    reviews: 267,
    hours: "Mon to Sat, 9:30 am to 1:30 pm and 5:00 pm to 8:00 pm",
    hoursShort: "Mon to Sat, morning and evening",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=M+M+Eye+Clinic+5th+B+Cross+Bhuvaneshwari+Nagar+RT+Nagar+Bengaluru+560032"
  },

  /* Every figure below is an example, marked as one on the page. */
  disclaimer: "Clinic timings, the follow-up and recall sequence, and the figures on the clinic dashboard are examples. They are replaced with the clinic's real schedule.",

  heroTitle: "An eye check you can read without your glasses on.",
  heroLede: "A neighbourhood eye clinic in RT Nagar. The doctor checks your eyes, explains what he finds in plain words, and the clinic sends your follow-up reminders on WhatsApp.",

  /* Booking: what the patient needs. */
  needs: [
    { id: "checkup", name: "New eye check-up", note: "A first visit, about 45 minutes." },
    { id: "followup", name: "Follow-up after surgery", note: "A short check of the operated eye." },
    { id: "cataract", name: "Cataract", note: "To talk about the operation and what it involves." },
    { id: "lasik", name: "LASIK", note: "To ask whether glasses can be removed." }
  ],

  /* Booking: preferred time. */
  slots: [
    "Morning, 9:30 am to 1:30 pm",
    "Evening, 5:00 pm to 8:00 pm",
    "Any time, please suggest"
  ],

  /* The post-surgery sequence the clinic sends on WhatsApp. */
  followUp: {
    title: "After cataract surgery",
    subtitle: "The messages a patient gets on WhatsApp, day by day.",
    steps: [
      {
        when: "The day of surgery",
        head: "Today",
        lines: [
          "Your operation is done. Rest at home today.",
          "Start the eye drops as the clinic told you. The clinic writes the timings on the box.",
          "Keep the shield on the eye as instructed.",
          "Call the clinic on +91 99456 62111 if the eye is very painful, if sight suddenly gets worse, or if there is a lot of discharge."
        ]
      },
      {
        when: "Day 1",
        head: "First check",
        lines: [
          "Come to the clinic today for the first check.",
          "Bring the drop box with you.",
          "The visit is short: the doctor looks at the eye and tells you how it is healing.",
          "Call the clinic if you cannot come today."
        ]
      },
      {
        when: "Day 7",
        head: "One week",
        lines: [
          "One week done. Come for the second check this week.",
          "Keep the drops going exactly as written.",
          "No heavy lifting or straining for now.",
          "Call the clinic if the eye is red, painful or watery."
        ]
      },
      {
        when: "Day 30",
        head: "One month",
        lines: [
          "One month after surgery. Come for the last check in this sequence.",
          "Bring your glasses prescription if you were given one.",
          "The clinic will tell you what to do about glasses at this visit.",
          "After this, the next message is your yearly recall."
        ]
      }
    ],
    footer: "This is a sample sequence. The clinic sets the real timings and the drop schedule for each patient."
  },

  /* The yearly recall. */
  recall: {
    title: "One year later",
    subtitle: "A patient who came a year ago gets one message, once a year.",
    lines: [
      "It is a year since your last eye test at M M Eye Clinic.",
      "Your yearly eye test is due. Reply to this message or call +91 99456 62111 and the clinic will give you a time.",
      "Bring your glasses and any drops you use."
    ],
    footer: "Sample recall message. The clinic decides when a patient is due."
  },

  /* Dashboard sample figures. */
  dashboard: {
    todayRequested: 6,
    followUpsThisWeek: [
      { name: "Patient A", when: "Day 1, today", note: "First check after cataract surgery" },
      { name: "Patient B", when: "Day 7, Thursday", note: "One week check" },
      { name: "Patient C", when: "Day 30, Saturday", note: "One month check" }
    ],
    recallsThisMonth: [
      { name: "Patient D", when: "Last seen 11 months ago", note: "Yearly test due" },
      { name: "Patient E", when: "Last seen 12 months ago", note: "Yearly test due" },
      { name: "Patient F", when: "Last seen 13 months ago", note: "Yearly test due" }
    ]
  },

  whatToBring: [
    "Your current glasses, if you wear them.",
    "Any eye drops you use, or the box they came in.",
    "Reports, prescriptions or scans from another doctor, if you have them.",
    "Someone with you, if you can. The drops used for the test blur your vision for a few hours."
  ],

  /* Five questions, in three languages. */
  fiveQuestions: {
    en: [
      { q: "What happens at a first visit?", a: "The doctor checks how well you see, the pressure in the eye, and the front and back of the eye. Then he explains what he finds in plain words. Keep about 45 minutes." },
      { q: "Do I need an appointment?", a: "You can walk in during clinic hours, but a booked slot is quicker. Book here and the clinic confirms the day and time on WhatsApp." },
      { q: "What should I bring?", a: "Your glasses, any eye drops you use, and reports from another doctor if you have them. Come with someone if you can, because the test drops blur your vision for a few hours." },
      { q: "What happens after cataract surgery?", a: "The clinic sends you a message on WhatsApp on the day of surgery, then at day 1, day 7 and day 30, with the drop timings and when to come in. The sequence is on this page." },
      { q: "What does a check-up cost?", a: "The clinic tells you the charge before anything is done. Ask on the phone or at the desk when you arrive." }
    ],
    hi: [
      { q: "पहली बार आने पर क्या होता है?", a: "डॉक्टर देखते हैं कि आप कितना साफ देख पाते हैं, आँख का दबाव, और आँख के आगे और पीछे का हिस्सा। फिर आसान शब्दों में बताते हैं कि क्या मिला। करीब 45 मिनट रखें।" },
      { q: "क्या अपॉइंटमेंट लेना ज़रूरी है?", a: "क्लिनिक के समय में सीधे आ सकते हैं, पर समय लेकर आना जल्दी होता है। यहाँ से बुक करें, क्लिनिक व्हाट्सऐप पर दिन और समय बता देगा।" },
      { q: "क्या साथ लाना चाहिए?", a: "आपका चश्मा, जो आई ड्रॉप्स इस्तेमाल करते हैं, और किसी दूसरे डॉक्टर की रिपोर्ट। हो सके तो किसी को साथ लाएँ, क्योंकि जाँच की ड्रॉप्स से कुछ घंटे धुँधला दिखता है।" },
      { q: "मोतियाबिंद के ऑपरेशन के बाद क्या होता है?", a: "क्लिनिक व्हाट्सऐप पर ऑपरेशन के दिन, फिर दिन 1, दिन 7 और दिन 30 पर संदेश भेजता है, ड्रॉप के समय और कब आना है इसके साथ। पूरा क्रम इस पेज पर है।" },
      { q: "जाँच का खर्च कितना है?", a: "कुछ भी करने से पहले क्लिनिक खर्च बता देता है। फोन पर या क्लिनिक पहुँचकर पूछ लें।" }
    ],
    kn: [
      { q: "ಮೊದಲ ಭೇಟಿಯಲ್ಲಿ ಏನಾಗುತ್ತದೆ?", a: "ವೈದ್ಯರು ನೀವು ಎಷ್ಟು ಸ್ಪಷ್ಟವಾಗಿ ನೋಡುತ್ತೀರಿ, ಕಣ್ಣಿನ ಒತ್ತಡ, ಮತ್ತು ಕಣ್ಣಿನ ಮುಂಭಾಗ ಮತ್ತು ಹಿಂಭಾಗವನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ. ನಂತರ ಸರಳ ಮಾತಿನಲ್ಲಿ ಏನು ಕಂಡುಬಂತು ಎಂದು ಹೇಳುತ್ತಾರೆ. ಸುಮಾರು 45 ನಿಮಿಷ ಇಟ್ಟುಕೊಳ್ಳಿ." },
      { q: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬೇಕೇ?", a: "ಕ್ಲಿನಿಕ್ ಸಮಯದಲ್ಲಿ ನೇರವಾಗಿ ಬರಬಹುದು, ಆದರೆ ಸಮಯ ಕೇಳಿ ಬಂದರೆ ಬೇಗ ಆಗುತ್ತದೆ. ಇಲ್ಲಿ ಬುಕ್ ಮಾಡಿ, ಕ್ಲಿನಿಕ್ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ದಿನ ಮತ್ತು ಸಮಯ ತಿಳಿಸುತ್ತದೆ." },
      { q: "ಏನು ತರಬೇಕು?", a: "ನಿಮ್ಮ ಕನ್ನಡಕ, ಬಳಸುವ ಕಣ್ಣಿನ ಹನಿಗಳು, ಮತ್ತು ಬೇರೆ ವೈದ್ಯರ ವರದಿಗಳು. ಸಾಧ್ಯವಾದರೆ ಜೊತೆಗೆ ಒಬ್ಬರನ್ನು ಕರೆತನ್ನಿ, ಏಕೆಂದರೆ ಪರೀಕ್ಷೆಯ ಹನಿಗಳಿಂದ ಕೆಲವು ಗಂಟೆ ಮಂಜಾಗಿ ಕಾಣುತ್ತದೆ." },
      { q: "ಕಣ್ಣಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ನಂತರ ಏನಾಗುತ್ತದೆ?", a: "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ದಿನ, ನಂತರ 1ನೇ, 7ನೇ ಮತ್ತು 30ನೇ ದಿನ ಕ್ಲಿನಿಕ್ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸುತ್ತದೆ, ಹನಿಗಳ ಸಮಯ ಮತ್ತು ಯಾವಾಗ ಬರಬೇಕು ಎಂಬುದರೊಂದಿಗೆ. ಪೂರ್ಣ ಕ್ರಮ ಈ ಪುಟದಲ್ಲಿದೆ." },
      { q: "ಪರೀಕ್ಷೆಯ ಖರ್ಚು ಎಷ್ಟು?", a: "ಏನನ್ನೂ ಮಾಡುವ ಮೊದಲು ಕ್ಲಿನಿಕ್ ಖರ್ಚನ್ನು ತಿಳಿಸುತ್ತದೆ. ಫೋನ್‌ನಲ್ಲಿ ಅಥವಾ ಕ್ಲಿನಿಕ್‌ಗೆ ಬಂದು ಕೇಳಿ." }
    ]
  }
};
