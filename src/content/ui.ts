import type { L } from "./site";

/** Interface text (buttons, headings, labels) in both languages. */
export const ui = {
  nav: {
    home: { en: "Home", hi: "होम" },
    about: { en: "About", hi: "हमारे बारे में" },
    services: { en: "Departments", hi: "विभाग" },
    doctors: { en: "Doctors", hi: "डॉक्टर" },
    facilities: { en: "Facilities", hi: "सुविधाएँ" },
    gallery: { en: "Gallery", hi: "गैलरी" },
    contact: { en: "Contact", hi: "संपर्क" },
  },
  book: { en: "Book Appointment", hi: "अपॉइंटमेंट बुक करें" },
  opdBooking: { en: "OPD booking", hi: "ओपीडी बुकिंग" },
  callNow: { en: "Call Now", hi: "अभी कॉल करें" },
  emergency: { en: "Emergency", hi: "इमरजेंसी" },
  patientLogin: { en: "Patient Login", hi: "पेशेंट लॉगिन" },
  emergencyBar: { en: "24×7 Emergency Helpline", hi: "24×7 इमरजेंसी हेल्पलाइन" },
  whatsapp: { en: "WhatsApp", hi: "व्हाट्सऐप" },
  viewAll: { en: "View all", hi: "सभी देखें" },
  learnMore: { en: "Learn more", hi: "और जानें" },
  directions: { en: "Get directions", hi: "रास्ता देखें" },
  hero: {
    eyebrow: { en: "Opposite Sadar Hospital, Jehanabad", hi: "सदर अस्पताल के सामने, जहानाबाद" },
    title1: { en: "Modern surgery,", hi: "आधुनिक सर्जरी," },
    rotating: { en: ["less pain.", "faster recovery.", "close to home."], hi: ["कम दर्द।", "जल्दी आराम।", "घर के पास।"] },
    sub: {
      en: "Laser surgery for piles, fistula and fissure, laparoscopic (keyhole) operations, urology, gynaecology and fracture care with C-Arm, by a specialist surgeon in Jehanabad.",
      hi: "बवासीर, भगंदर व फिशर की लेज़र सर्जरी, दूरबीन से ऑपरेशन, मूत्र रोग, स्त्री रोग और सी-आर्म से हड्डी का इलाज, जहानाबाद में विशेषज्ञ सर्जन द्वारा।",
    },
    badge: { en: "Emergency helpline", hi: "इमरजेंसी हेल्पलाइन" },
  },
  sections: {
    servicesEyebrow: { en: "Departments", hi: "हमारे विभाग" },
    servicesTitle: { en: "Everything we treat, under one roof", hi: "सारा इलाज, एक ही छत के नीचे" },
    whyEyebrow: { en: "Why Magadh Hospital", hi: "मगध हॉस्पिटल क्यों" },
    whyTitle: { en: "A hospital Jehanabad can trust", hi: "जहानाबाद का भरोसेमंद अस्पताल" },
    doctorsEyebrow: { en: "Our doctors", hi: "हमारे डॉक्टर" },
    doctorsTitle: { en: "Skilled hands, caring hearts", hi: "कुशल हाथ, संवेदनशील दिल" },
    womenEyebrow: { en: "Stree Rog", hi: "स्त्री रोग" },
    womenTitle: { en: "Safe delivery and care for women", hi: "सुरक्षित प्रसव और महिलाओं की देखभाल" },
    womenText: {
      en: "From pregnancy check-ups to normal delivery or LSCS (cesarean), and from ovarian cysts to hysterectomy, women and their families get careful, respectful treatment.",
      hi: "गर्भावस्था जाँच से नॉर्मल डिलीवरी या सिजेरियन (LSCS) तक, और ओवरी की गाँठ से बच्चेदानी के ऑपरेशन तक, महिलाओं और उनके परिवार को सावधानी और सम्मान के साथ इलाज मिलता है।",
    },
    surgeryEyebrow: { en: "Advanced surgery", hi: "आधुनिक सर्जरी" },
    surgeryTitle: { en: "Smaller cuts. Less blood loss. Faster recovery.", hi: "छोटा चीरा। कम खून। जल्दी आराम।" },
    surgeryText: {
      en: "Many operations no longer need a big cut. With laser and laparoscopic techniques, and a C-Arm for fractures, treatment is more precise and recovery is quicker.",
      hi: "अब कई ऑपरेशनों में बड़े चीरे की ज़रूरत नहीं होती। लेज़र और दूरबीन तकनीक, और हड्डी के लिए सी-आर्म मशीन से इलाज ज़्यादा सटीक होता है और रिकवरी जल्दी।",
    },
    faqEyebrow: { en: "Questions", hi: "सवाल-जवाब" },
    faqTitle: { en: "Frequently asked", hi: "अक्सर पूछे जाने वाले सवाल" },
    visitEyebrow: { en: "Visit us", hi: "हमसे मिलें" },
    visitTitle: { en: "Find us opposite Sadar Hospital", hi: "सदर अस्पताल के सामने हमें खोजें" },
    ctaTitle: { en: "Need a doctor today?", hi: "आज ही डॉक्टर से मिलना है?" },
    ctaText: {
      en: "Book online in a minute, or call us. In an emergency, call the helpline.",
      hi: "ऑनलाइन एक मिनट में बुक करें या कॉल करें। इमरजेंसी में हेल्पलाइन पर कॉल करें।",
    },
  },
  form: {
    title: { en: "Book an appointment", hi: "अपॉइंटमेंट बुक करें" },
    note: {
      en: "Your request reaches the hospital directly. Our team will call you to confirm the time.",
      hi: "आपका अनुरोध सीधे अस्पताल तक पहुँचेगा। हमारी टीम कॉल करके समय की पुष्टि करेगी।",
    },
    name: { en: "Patient name", hi: "मरीज़ का नाम" },
    phone: { en: "Mobile number", hi: "मोबाइल नंबर" },
    service: { en: "Department", hi: "विभाग" },
    servicePlaceholder: { en: "Select a department", hi: "विभाग चुनें" },
    date: { en: "Preferred date", hi: "पसंदीदा तारीख" },
    message: { en: "Problem / message (optional)", hi: "समस्या / संदेश (वैकल्पिक)" },
    submit: { en: "Book appointment", hi: "अपॉइंटमेंट बुक करें" },
    sending: { en: "Sending…", hi: "भेजा जा रहा है…" },
    sent: { en: "Request received. The hospital will call you shortly to confirm.", hi: "अनुरोध मिल गया। अस्पताल जल्द ही कॉल करके पुष्टि करेगा।" },
    failed: { en: "Could not send the request. Please call", hi: "अनुरोध नहीं भेजा जा सका। कृपया कॉल करें" },
    invalidPhone: { en: "Enter a valid 10-digit mobile number", hi: "सही 10 अंकों का मोबाइल नंबर डालें" },
  },
  footer: {
    about: {
      en: "A surgical hospital in Jehanabad, opposite Sadar Hospital: laser and laparoscopic surgery, urology, gynaecology, fracture care with C-Arm and all types of OPD.",
      hi: "जहानाबाद में सदर अस्पताल के सामने सर्जिकल अस्पताल: लेज़र व दूरबीन सर्जरी, मूत्र रोग, स्त्री रोग, सी-आर्म से हड्डी का इलाज और सभी प्रकार की ओपीडी।",
    },
    quick: { en: "Quick links", hi: "क्विक लिंक" },
    timings: { en: "Timings", hi: "समय" },
    reach: { en: "Reach us", hi: "संपर्क" },
    rights: { en: "All rights reserved.", hi: "सर्वाधिकार सुरक्षित।" },
  },
  pages: {
    aboutTitle: { en: "About the hospital", hi: "अस्पताल के बारे में" },
    aboutLead: {
      en: "Magadh Hospital brings modern surgery to Jehanabad, so that families don't have to travel to Patna for treatment.",
      hi: "मगध हॉस्पिटल जहानाबाद में आधुनिक सर्जरी लेकर आया है, ताकि परिवारों को इलाज के लिए पटना न जाना पड़े।",
    },
    aboutBody: {
      en: "Located in A Salam Plaza, right opposite Sadar Hospital on PG Road, the hospital offers laser surgery for piles, fistula and fissure, laparoscopic operations, urology, gynaecology including delivery, fracture care with a C-Arm machine and all types of OPD. Our surgeon is an M.S. with a fellowship in minimal access surgery, and every patient is told clearly what the problem is and what the options are.",
      hi: "पी.जी. रोड पर ठीक सदर अस्पताल के सामने ए सलाम प्लाज़ा में स्थित यह अस्पताल बवासीर, भगंदर व फिशर की लेज़र सर्जरी, दूरबीन से ऑपरेशन, मूत्र रोग, डिलीवरी सहित स्त्री रोग, सी-आर्म मशीन से हड्डी का इलाज और सभी प्रकार की ओपीडी की सुविधा देता है। हमारे सर्जन एम.एस. हैं और मिनिमल एक्सेस सर्जरी में फ़ेलोशिप कर चुके हैं, और हर मरीज़ को साफ़-साफ़ बताया जाता है कि समस्या क्या है और विकल्प क्या हैं।",
    },
    mission: { en: "Our promise", hi: "हमारा वादा" },
    missionText: {
      en: "Honest advice, clear costs, and modern treatment close to home.",
      hi: "ईमानदार सलाह, साफ़ खर्च, और घर के पास आधुनिक इलाज।",
    },
    servicesTitle: { en: "Our departments", hi: "हमारे विभाग" },
    servicesLead: {
      en: "From the OPD to laser and laparoscopic surgery, here is everything we offer.",
      hi: "ओपीडी से लेकर लेज़र और दूरबीन सर्जरी तक, हमारी सभी सेवाएँ।",
    },
    doctorsTitle: { en: "Meet our doctors", hi: "हमारे डॉक्टरों से मिलें" },
    doctorsLead: {
      en: "Qualified doctors, available for consultation and surgery.",
      hi: "योग्य डॉक्टर, परामर्श और सर्जरी के लिए उपलब्ध।",
    },
    facilitiesTitle: { en: "Facilities & equipment", hi: "सुविधाएँ एवं उपकरण" },
    facilitiesLead: {
      en: "Operation theatre, laser and laparoscopy, C-Arm and OPD in one place.",
      hi: "ऑपरेशन थिएटर, लेज़र व दूरबीन, सी-आर्म और ओपीडी एक ही जगह।",
    },
    contactTitle: { en: "Contact & appointments", hi: "संपर्क एवं अपॉइंटमेंट" },
    contactLead: {
      en: "Book a visit, ask a question or find your way to the hospital.",
      hi: "अपॉइंटमेंट लें, सवाल पूछें या अस्पताल का रास्ता देखें।",
    },
    whatWeOffer: { en: "What's included", hi: "क्या शामिल है" },
    weTreat: { en: "What we treat", hi: "किन समस्याओं का इलाज" },
    otherServices: { en: "Other departments", hi: "अन्य विभाग" },
    notFound: { en: "Page not found", hi: "पेज नहीं मिला" },
    backHome: { en: "Back to home", hi: "होम पर जाएँ" },
  },
} satisfies Record<string, unknown>;

export type { L };
