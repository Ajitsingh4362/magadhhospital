import type { L } from "./site";

/**
 * What Google and WhatsApp show for each page: the blue title and the grey text under it.
 * Name the treatment and the town the way patients search for them, and claim nothing
 * that the page itself doesn't say. Titles get " | Magadh Hospital" added.
 */
export const pageSeo = {
  "": {
    title: { en: "Magadh Hospital Jehanabad | Laser, Laparoscopic & Stone Surgery", hi: "मगध हॉस्पिटल जहानाबाद | बवासीर, पथरी, हर्निया का ऑपरेशन" },
    description: {
      en: "Magadh Hospital, opposite Sadar Hospital, PG Road, Jehanabad. Laser surgery for piles, laparoscopic surgery, kidney stones, delivery and fracture care. Call 9835800083.",
      hi: "मगध हॉस्पिटल, सदर अस्पताल के सामने, पी.जी. रोड, जहानाबाद। बवासीर की लेज़र सर्जरी, दूरबीन से ऑपरेशन, पथरी, डिलीवरी और हड्डी का इलाज। कॉल करें 9835800083।",
    },
  },
  "/about": {
    title: { en: "About Our Surgical Hospital in Jehanabad", hi: "जहानाबाद में सर्जरी का अस्पताल, हमारे बारे में" },
    description: {
      en: "Magadh Hospital offers laser, laparoscopic, urology and women's surgery on PG Road, Jehanabad, so families don't have to travel to Patna for treatment.",
      hi: "मगध हॉस्पिटल, पी.जी. रोड, जहानाबाद में लेज़र, दूरबीन, मूत्र रोग और स्त्री रोग सर्जरी होती है, ताकि परिवारों को इलाज के लिए पटना न जाना पड़े।",
    },
  },
  "/services": {
    title: { en: "Treatments & Surgery in Jehanabad", hi: "जहानाबाद में इलाज और ऑपरेशन की सुविधाएँ" },
    description: {
      en: "Piles, fistula, hernia, gallbladder and kidney stones, hydrocele, delivery, uterus surgery and fractures: see every department at Magadh Hospital, Jehanabad.",
      hi: "बवासीर, भगंदर, हर्निया, पित्त व किडनी की पथरी, हाइड्रोसील, डिलीवरी, बच्चेदानी का ऑपरेशन और फ्रैक्चर: मगध हॉस्पिटल, जहानाबाद के सभी विभाग देखें।",
    },
  },
  "/doctors": {
    title: { en: "Surgeon & Women's Doctor in Jehanabad", hi: "जहानाबाद में सर्जन और महिला डॉक्टर" },
    description: {
      en: "Dr. Rajeev Kumar Ranjan (MS, FMAS AIIMS Patna), laser and laparoscopic surgeon, and Dr. Vandana Kumari (MBBS), women's health. OPD Monday to Saturday, 10 AM to 6 PM.",
      hi: "डॉ. राजीव कुमार रंजन (MS, FMAS एम्स पटना), लेज़र व दूरबीन सर्जन, और डॉ. वंदना कुमारी (MBBS), स्त्री रोग। ओपीडी सोमवार से शनिवार, सुबह 10 से शाम 6 बजे।",
    },
  },
  "/facilities": {
    title: { en: "Operation Theatre, Laser & C-Arm in Jehanabad", hi: "ऑपरेशन थिएटर, लेज़र और सी-आर्म मशीन, जहानाबाद" },
    description: {
      en: "Operation theatre, laser and laparoscopy, C-Arm machine for fractures, delivery, indoor admission and OPD at Magadh Hospital, PG Road, Jehanabad.",
      hi: "ऑपरेशन थिएटर, लेज़र व दूरबीन, हड्डी के लिए सी-आर्म मशीन, डिलीवरी, भर्ती और ओपीडी की सुविधा: मगध हॉस्पिटल, पी.जी. रोड, जहानाबाद।",
    },
  },
  "/gallery": {
    title: { en: "Hospital Photos, Jehanabad", hi: "अस्पताल की तस्वीरें, जहानाबाद" },
    description: {
      en: "Real photos of Magadh Hospital, opposite Sadar Hospital on PG Road, Jehanabad: general ward, examination room, pharmacy and corridor.",
      hi: "मगध हॉस्पिटल की असली तस्वीरें, सदर अस्पताल के सामने, पी.जी. रोड, जहानाबाद: जनरल वार्ड, जाँच कक्ष, दवा दुकान और गलियारा।",
    },
  },
  "/contact": {
    title: { en: "Phone Number, Address & Appointment, Jehanabad", hi: "फ़ोन नंबर, पता और अपॉइंटमेंट, जहानाबाद" },
    description: {
      en: "Call Magadh Hospital on 9835800083, 9934226283 or 9955550537, or book online. A Salam Plaza, 2nd Floor, opposite Sadar Hospital, PG Road, Jehanabad.",
      hi: "मगध हॉस्पिटल को कॉल करें: 9835800083, 9934226283, 9955550537, या ऑनलाइन अपॉइंटमेंट लें। ए सलाम प्लाज़ा, दूसरी मंज़िल, सदर अस्पताल के सामने, पी.जी. रोड, जहानाबाद।",
    },
  },
  "/first-aid": {
    title: { en: "First Aid: Snake Bite, Burns, Accidents", hi: "प्राथमिक उपचार: साँप काटना, जलना, दुर्घटना" },
    description: {
      en: "What to do, and what not to do, before reaching a hospital: snake bite, burns, accidents, heat stroke and chest pain. Simple steps from Magadh Hospital, Jehanabad.",
      hi: "अस्पताल पहुँचने से पहले क्या करें और क्या न करें: साँप काटना, जलना, दुर्घटना, लू और सीने में दर्द। मगध हॉस्पिटल, जहानाबाद से आसान कदम।",
    },
  },
  "/services/laser-surgery": {
    title: { en: "Piles, Fistula & Fissure Laser Surgery in Jehanabad", hi: "जहानाबाद में बवासीर, भगंदर, फिशर का लेज़र ऑपरेशन" },
    description: {
      en: "Laser treatment for piles (bawasir), fistula, fissure, pilonidal sinus and varicose veins in Jehanabad, with minimal blood loss and less pain. Book at Magadh Hospital.",
      hi: "जहानाबाद में बवासीर (पाइल्स), भगंदर, फिशर, पाइलोनाइडल साइनस और वैरिकोज़ वेन्स का लेज़र से इलाज। बहुत कम खून और कम दर्द। मगध हॉस्पिटल में अपॉइंटमेंट लें।",
    },
  },
  "/services/laparoscopic-surgery": {
    title: { en: "Laparoscopic Surgery in Jehanabad: Hernia, Gallbladder", hi: "जहानाबाद में दूरबीन से ऑपरेशन: हर्निया, पित्त की पथरी" },
    description: {
      en: "Keyhole (laparoscopic) surgery for hernia, gallbladder stone, appendix and uterus in Jehanabad. Small cuts, less pain and usually a shorter hospital stay.",
      hi: "जहानाबाद में हर्निया, पित्त की थैली की पथरी, अपेंडिक्स और बच्चेदानी का दूरबीन (लेप्रोस्कोपिक) ऑपरेशन। छोटे चीरे, कम दर्द और आमतौर पर अस्पताल में कम दिन।",
    },
  },
  "/services/general-surgery": {
    title: { en: "General Surgeon in Jehanabad: Hernia, Hydrocele, Lipoma", hi: "जहानाबाद में जनरल सर्जन: हर्निया, हाइड्रोसील, गाँठ" },
    description: {
      en: "Hernia, hydrocele, cyst, lipoma and breast problems examined and treated by an M.S. surgeon at Magadh Hospital, opposite Sadar Hospital, Jehanabad.",
      hi: "हर्निया, हाइड्रोसील, गाँठ (सिस्ट), लाइपोमा और स्तन की समस्याओं की जाँच व ऑपरेशन, एम.एस. सर्जन द्वारा। मगध हॉस्पिटल, सदर अस्पताल के सामने, जहानाबाद।",
    },
  },
  "/services/gynaecology": {
    title: { en: "Delivery & Women's Hospital Care in Jehanabad", hi: "जहानाबाद में डिलीवरी, सिजेरियन और स्त्री रोग इलाज" },
    description: {
      en: "Normal delivery, cesarean (LSCS), pregnancy check-ups, uterus removal (hysterectomy) and ovarian cyst treatment at Magadh Hospital, PG Road, Jehanabad.",
      hi: "नॉर्मल डिलीवरी, सिजेरियन (LSCS), गर्भावस्था जाँच, बच्चेदानी का ऑपरेशन और ओवरी की गाँठ का इलाज। मगध हॉस्पिटल, पी.जी. रोड, जहानाबाद।",
    },
  },
  "/services/urology": {
    title: { en: "Kidney Stone & Prostate Treatment in Jehanabad", hi: "जहानाबाद में किडनी की पथरी और प्रोस्टेट का इलाज" },
    description: {
      en: "Kidney, ureter and bladder stones, prostate problems and DJ stent removal in Jehanabad. Medicine or surgery as needed, at Magadh Hospital, PG Road.",
      hi: "जहानाबाद में किडनी, मूत्रनली और मूत्राशय की पथरी, प्रोस्टेट का इलाज और डीजे स्टेंट निकालना। ज़रूरत के अनुसार दवा या ऑपरेशन। मगध हॉस्पिटल, पी.जी. रोड।",
    },
  },
  "/services/fracture-c-arm": {
    title: { en: "Fracture Treatment with C-Arm in Jehanabad", hi: "जहानाबाद में हड्डी टूटने का इलाज, सी-आर्म मशीन से" },
    description: {
      en: "Broken bone? At Magadh Hospital, Jehanabad, fractures are set with a C-Arm live X-ray machine, so the doctor can see the bone while setting it.",
      hi: "हड्डी टूट गई है? मगध हॉस्पिटल, जहानाबाद में सी-आर्म लाइव एक्स-रे मशीन से देखकर टूटी हड्डी बैठाई जाती है, और जुड़ने तक फॉलो-अप होता है।",
    },
  },
  "/services/opd": {
    title: { en: "OPD in Jehanabad: Timings & Doctor Appointment", hi: "जहानाबाद में ओपीडी: समय और डॉक्टर अपॉइंटमेंट" },
    description: {
      en: "OPD Monday to Saturday, 10 AM to 6 PM, for surgical, women's, urinary and general problems at Magadh Hospital, opposite Sadar Hospital, Jehanabad.",
      hi: "ओपीडी सोमवार से शनिवार, सुबह 10 से शाम 6 बजे। सर्जरी, स्त्री रोग, मूत्र रोग और सामान्य बीमारियों के लिए। मगध हॉस्पिटल, सदर अस्पताल के सामने, जहानाबाद।",
    },
  },
  "/services/emergency": {
    title: { en: "24×7 Emergency Helpline in Jehanabad", hi: "जहानाबाद में 24×7 इमरजेंसी हेल्पलाइन" },
    description: {
      en: "Accident, injury, fracture, severe stomach or stone pain, or labour pain in Jehanabad? Call Magadh Hospital's 24×7 helpline: 9835800083.",
      hi: "जहानाबाद में दुर्घटना, चोट, हड्डी टूटना, पेट या पथरी का तेज़ दर्द या प्रसव पीड़ा? मगध हॉस्पिटल की 24×7 हेल्पलाइन पर कॉल करें: 9835800083।",
    },
  },
} satisfies Record<string, { title: L; description: L }>;

export type SeoPath = keyof typeof pageSeo;

/** Date the public pages last really changed (told to Google in the sitemap). Update it with the content. */
export const contentUpdated = "2026-12-25";
