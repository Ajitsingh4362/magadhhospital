/**
 * All hospital content lives here, in English and Hindi.
 * Pages only read from this file, so in phase 2 (admin panel) this file
 * can be swapped for database queries without touching the pages.
 */

export type Locale = "hi" | "en";
export const locales: Locale[] = ["hi", "en"];
export const defaultLocale: Locale = "hi";
export type L = { en: string; hi: string };

export const t = (v: L, lang: Locale) => v[lang];

export const hospital = {
  name: { en: "Magadh Hospital", hi: "मगध हॉस्पिटल" },
  shortName: { en: "Magadh Hospital", hi: "मगध हॉस्पिटल" },
  place: { en: "Jehanabad, Bihar", hi: "जहानाबाद, बिहार" },
  tagline: {
    en: "Laser, laparoscopic, urology and women's surgery in Jehanabad, opposite Sadar Hospital",
    hi: "जहानाबाद में लेज़र, दूरबीन, मूत्र रोग और स्त्री रोग सर्जरी, सदर अस्पताल के सामने",
  },
  address: {
    en: "A Salam Plaza, 2nd Floor, in front of Sadar Hospital, PG Road, Jehanabad, Bihar",
    hi: "ए सलाम प्लाज़ा, दूसरी मंज़िल, सदर अस्पताल के सामने, पी.जी. रोड, जहानाबाद, बिहार",
  },
  /** Used in Google's address data. */
  street: "A Salam Plaza, 2nd Floor, in front of Sadar Hospital, PG Road",
  city: "Jehanabad",
  /** For OPD appointments: the Call button, booking messages and department pages. */
  bookingPhone: "8871428458",
  phones: ["9835800083", "9934226283", "9955550537"],
  emergencyPhone: "9835800083",
  /** Emergency helpline numbers, in the order they should be tried. */
  emergencyPhones: ["9835800083", "9934226283", "9955550537"],
  whatsapp: "919835800083",
  email: "rajeevrkr1991@gmail.com",
  mapQuery: "Sadar Hospital PG Road Jehanabad Bihar",
  hours: {
    opd: { en: "OPD: Mon – Sat, 10:00 AM – 6:00 PM", hi: "ओपीडी: सोम – शनि, सुबह 10 – शाम 6 बजे" },
    emergency: { en: "Emergency helpline: open 24×7", hi: "इमरजेंसी हेल्पलाइन: 24×7 चालू" },
  },
  owner: {
    name: { en: "Ram Vinay Singh", hi: "राम विनय सिंह" },
    role: { en: "Owner, Magadh Hospital", hi: "संचालक, मगध हॉस्पिटल" },
    phone: "9835800083",
    photo: "/images/ram-vinay-singh.webp",
  },
};

export const telHref = (n: string) => `tel:+91${n}`;
export const waHref = (text?: string) =>
  `https://wa.me/${hospital.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(hospital.mapQuery)}&output=embed`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospital.mapQuery)}`;

export type IconName =
  | "scissors" | "baby" | "droplet" | "zap" | "scan" | "bone" | "stethoscope" | "siren";

export type Service = {
  slug: string;
  icon: IconName;
  title: L;
  short: L;
  body: L;
  /** Conditions and operations treated in this department. */
  treats: L[];
  points: L[];
  image?: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "laser-surgery",
    icon: "zap",
    featured: true,
    title: { en: "Laser Surgery", hi: "लेज़र सर्जरी" },
    short: {
      en: "Piles, fistula and fissure treated by laser, with minimal blood loss.",
      hi: "बवासीर, भगंदर और फिशर का लेज़र से इलाज, बहुत कम खून बहता है।",
    },
    body: {
      en: "Piles, fistula and fissure are common and often painful, and many people put off treatment out of fear of an operation. Laser surgery treats them with a focused beam of light instead of large cuts, so there is minimal blood loss, less pain and a quicker return to normal life.",
      hi: "बवासीर, भगंदर और फिशर आम समस्याएँ हैं जो अक्सर बहुत तकलीफ़ देती हैं, और ऑपरेशन के डर से कई लोग इलाज टालते रहते हैं। लेज़र सर्जरी में बड़े चीरे की जगह रोशनी की केंद्रित किरण से इलाज होता है, इसलिए बहुत कम खून बहता है, दर्द कम होता है और मरीज़ जल्दी सामान्य जीवन में लौटते हैं।",
    },
    treats: [
      { en: "Piles (haemorrhoids)", hi: "बवासीर (पाइल्स)" },
      { en: "Fistula", hi: "भगंदर (फिस्टुला)" },
      { en: "Fissure", hi: "फिशर" },
      { en: "Pilonidal sinus", hi: "पाइलोनाइडल साइनस" },
      { en: "Varicose veins", hi: "वैरिकोज़ वेन्स" },
    ],
    points: [
      { en: "Minimal blood loss", hi: "बहुत कम खून बहना" },
      { en: "Less pain after the procedure", hi: "प्रक्रिया के बाद कम दर्द" },
      { en: "Quicker return to daily work", hi: "जल्दी रोज़मर्रा के काम पर वापसी" },
    ],
  },
  {
    slug: "laparoscopic-surgery",
    icon: "scan",
    featured: true,
    image: "/images/laparoscopic-surgery.webp",
    title: { en: "Laparoscopic Surgery", hi: "दूरबीन विधि से ऑपरेशन" },
    short: {
      en: "Keyhole surgery for hernia, gallbladder, appendix and uterus.",
      hi: "हर्निया, पित्त की थैली, अपेंडिक्स और बच्चेदानी का दूरबीन से ऑपरेशन।",
    },
    body: {
      en: "In laparoscopic (keyhole) surgery the operation is done through a few small cuts with the help of a camera, instead of one large incision. Patients usually have less pain, smaller scars, a shorter hospital stay and a faster recovery.",
      hi: "दूरबीन (लेप्रोस्कोपिक) सर्जरी में एक बड़े चीरे की जगह कैमरे की मदद से कुछ छोटे छेदों से ऑपरेशन किया जाता है। इसमें आमतौर पर दर्द कम होता है, निशान छोटे रहते हैं, अस्पताल में कम दिन रुकना पड़ता है और रिकवरी जल्दी होती है।",
    },
    treats: [
      { en: "Hernia", hi: "हर्निया" },
      { en: "Gallbladder stone", hi: "पित्त की थैली की पथरी" },
      { en: "Appendix", hi: "अपेंडिक्स" },
      { en: "Uterus (hysterectomy)", hi: "बच्चेदानी (हिस्टेरेक्टॉमी)" },
    ],
    points: [
      { en: "Small cuts, small scars", hi: "छोटे चीरे, छोटे निशान" },
      { en: "Shorter hospital stay", hi: "अस्पताल में कम दिन रुकना" },
      { en: "Faster recovery", hi: "जल्दी रिकवरी" },
    ],
  },
  {
    slug: "general-surgery",
    icon: "scissors",
    featured: true,
    title: { en: "General Surgery", hi: "जनरल सर्जरी" },
    short: {
      en: "Hernia, hydrocele, cysts, lipoma and breast problems.",
      hi: "हर्निया, हाइड्रोसील, गाँठ (सिस्ट), लाइपोमा और स्तन की समस्याएँ।",
    },
    body: {
      en: "Our surgeon examines you, explains the problem clearly and advises whether an operation is needed. When it is, the surgery is planned carefully, with clear advice before and after the operation.",
      hi: "हमारे सर्जन जाँच करके समस्या साफ़-साफ़ समझाते हैं और बताते हैं कि ऑपरेशन की ज़रूरत है या नहीं। ज़रूरत होने पर ऑपरेशन की पूरी योजना बनाई जाती है, और ऑपरेशन से पहले व बाद में पूरी सलाह दी जाती है।",
    },
    treats: [
      { en: "Hernia", hi: "हर्निया" },
      { en: "Hydrocele", hi: "हाइड्रोसील" },
      { en: "Cyst", hi: "गाँठ (सिस्ट)" },
      { en: "Lipoma", hi: "लाइपोमा (चर्बी की गाँठ)" },
      { en: "Breast problems", hi: "स्तन की समस्याएँ" },
    ],
    points: [
      { en: "Examination and clear advice", hi: "जाँच और साफ़ सलाह" },
      { en: "Planned, careful surgery", hi: "योजनाबद्ध, सावधानी से ऑपरेशन" },
      { en: "Follow-up after the operation", hi: "ऑपरेशन के बाद फॉलो-अप" },
    ],
  },
  {
    slug: "gynaecology",
    icon: "baby",
    featured: true,
    title: { en: "Gynaecology (Stree Rog)", hi: "स्त्री रोग विभाग" },
    short: {
      en: "Normal delivery, LSCS (cesarean), hysterectomy and ovarian cyst.",
      hi: "नॉर्मल डिलीवरी, सिजेरियन (LSCS), बच्चेदानी का ऑपरेशन और ओवरी की गाँठ।",
    },
    body: {
      en: "Care for women at every stage: pregnancy and delivery, whether normal or by cesarean section (LSCS), and treatment of problems of the uterus and ovaries. Every option is explained clearly, and surgery is advised only when it is the right choice.",
      hi: "हर पड़ाव पर महिलाओं की देखभाल: गर्भावस्था और प्रसव, चाहे नॉर्मल हो या सिजेरियन (LSCS), और बच्चेदानी व ओवरी की समस्याओं का इलाज। हर विकल्प साफ़-साफ़ समझाया जाता है, और ऑपरेशन की सलाह तभी दी जाती है जब वह सही हो।",
    },
    treats: [
      { en: "Normal delivery", hi: "नॉर्मल डिलीवरी" },
      { en: "LSCS (cesarean section)", hi: "सिजेरियन ऑपरेशन (LSCS)" },
      { en: "Hysterectomy (uterus removal)", hi: "बच्चेदानी का ऑपरेशन (हिस्टेरेक्टॉमी)" },
      { en: "Ovarian cyst", hi: "ओवरी की गाँठ (ओवेरियन सिस्ट)" },
    ],
    points: [
      { en: "Pregnancy check-ups and delivery", hi: "गर्भावस्था जाँच और डिलीवरी" },
      { en: "Normal and cesarean delivery", hi: "नॉर्मल व सिजेरियन डिलीवरी" },
      { en: "Uterus and ovary surgery", hi: "बच्चेदानी व ओवरी का ऑपरेशन" },
    ],
  },
  {
    slug: "urology",
    icon: "droplet",
    featured: true,
    title: { en: "Urology (Mutra Rog)", hi: "मूत्र रोग विभाग" },
    short: {
      en: "Kidney, ureter and bladder stones, prostate and DJ stent removal.",
      hi: "किडनी, मूत्रनली व मूत्राशय की पथरी, प्रोस्टेट और डीजे स्टेंट निकालना।",
    },
    body: {
      en: "Stones in the kidney, ureter or bladder can cause severe pain in the back or side, burning urine or blood in the urine. Prostate enlargement makes passing urine difficult, especially in older men. We find the cause and advise medicine or surgery as needed.",
      hi: "किडनी, मूत्रनली या मूत्राशय की पथरी से कमर या पेट के किनारे तेज़ दर्द, पेशाब में जलन या खून आ सकता है। प्रोस्टेट बढ़ने से, ख़ासकर बुज़ुर्ग पुरुषों में, पेशाब करने में दिक़्क़त होती है। हम कारण का पता लगाकर ज़रूरत के अनुसार दवा या ऑपरेशन की सलाह देते हैं।",
    },
    treats: [
      { en: "Kidney (renal) stone", hi: "किडनी की पथरी" },
      { en: "Ureteric stone", hi: "मूत्रनली की पथरी" },
      { en: "Bladder stone", hi: "मूत्राशय की पथरी" },
      { en: "Prostate", hi: "प्रोस्टेट" },
      { en: "DJ stent removal", hi: "डीजे स्टेंट निकालना" },
    ],
    points: [
      { en: "Finding the size and position of the stone", hi: "पथरी के आकार व जगह की पहचान" },
      { en: "Medicine or surgery, as needed", hi: "ज़रूरत के अनुसार दवा या ऑपरेशन" },
      { en: "Advice so stones don't come back", hi: "पथरी दोबारा न बने, इसकी सलाह" },
    ],
  },
  {
    slug: "fracture-c-arm",
    icon: "bone",
    featured: true,
    image: "/images/c-arm-fracture-care.webp",
    title: { en: "Fracture Care with C-Arm", hi: "सी-आर्म से हड्डी टूटने का इलाज" },
    short: {
      en: "C-Arm machine for accurate fracture reduction and management.",
      hi: "हड्डी को सही जगह बैठाने और इलाज के लिए सी-आर्म मशीन।",
    },
    body: {
      en: "A C-Arm is a live X-ray machine used in the operation theatre. It lets the doctor see the broken bone while setting it, so the fracture is reduced and fixed accurately.",
      hi: "सी-आर्म ऑपरेशन थिएटर में इस्तेमाल होने वाली लाइव एक्स-रे मशीन है। इससे डॉक्टर हड्डी बैठाते समय उसे स्क्रीन पर देख पाते हैं, जिससे टूटी हड्डी सही जगह पर बैठती और जुड़ती है।",
    },
    treats: [
      { en: "Fracture reduction", hi: "टूटी हड्डी बैठाना" },
      { en: "Fracture management", hi: "फ्रैक्चर का इलाज" },
    ],
    points: [
      { en: "Live X-ray guidance during the procedure", hi: "प्रक्रिया के दौरान लाइव एक्स-रे" },
      { en: "Accurate setting of the bone", hi: "हड्डी सही जगह पर बैठाना" },
      { en: "Follow-up until it heals", hi: "जुड़ने तक फॉलो-अप" },
    ],
  },
  {
    slug: "opd",
    icon: "stethoscope",
    featured: true,
    image: "/images/opd-consultation.webp",
    title: { en: "All Types of OPD", hi: "सभी प्रकार की ओपीडी" },
    short: {
      en: "Consultation for surgical, women's, urinary and general problems.",
      hi: "सर्जरी, स्त्री रोग, मूत्र रोग और सामान्य बीमारियों के लिए परामर्श।",
    },
    body: {
      en: "Not sure which department you need? Start with our OPD. The doctor listens to your problem, examines you and tells you clearly whether you need medicine, tests or surgery.",
      hi: "पता नहीं कि किस विभाग में दिखाना है? ओपीडी से शुरुआत करें। डॉक्टर आपकी समस्या सुनते हैं, जाँच करते हैं और साफ़-साफ़ बताते हैं कि दवा, जाँच या ऑपरेशन में से क्या ज़रूरी है।",
    },
    treats: [
      { en: "Surgical problems", hi: "सर्जरी से जुड़ी समस्याएँ" },
      { en: "Women's health", hi: "महिला स्वास्थ्य" },
      { en: "Urinary problems", hi: "पेशाब से जुड़ी समस्याएँ" },
      { en: "General illness", hi: "सामान्य बीमारियाँ" },
    ],
    points: [
      { en: "Consultation with qualified doctors", hi: "योग्य डॉक्टरों से परामर्श" },
      { en: "Clear advice on next steps", hi: "आगे क्या करें, इसकी साफ़ सलाह" },
      { en: "Referral to the right department", hi: "सही विभाग तक मार्गदर्शन" },
    ],
  },
  {
    slug: "emergency",
    icon: "siren",
    featured: true,
    title: { en: "Emergency Care", hi: "इमरजेंसी सेवा" },
    short: {
      en: "Accident, injury, fracture or severe pain: call our helpline.",
      hi: "दुर्घटना, चोट, हड्डी टूटना या तेज़ दर्द: हमारी हेल्पलाइन पर कॉल करें।",
    },
    body: {
      en: "In an emergency, call our helpline first. Our team will guide you on what to do and get ready for the patient before you arrive.",
      hi: "इमरजेंसी में पहले हमारी हेल्पलाइन पर कॉल करें। हमारी टीम बताएगी कि क्या करना है और आपके पहुँचने से पहले मरीज़ के लिए तैयारी रखेगी।",
    },
    treats: [
      { en: "Accidents and injuries", hi: "दुर्घटना और चोट" },
      { en: "Fractures", hi: "हड्डी टूटना" },
      { en: "Severe stomach or stone pain", hi: "पेट या पथरी का तेज़ दर्द" },
      { en: "Labour pain", hi: "प्रसव पीड़ा" },
    ],
    points: [
      { en: "Three helpline numbers", hi: "तीन हेल्पलाइन नंबर" },
      { en: "Guidance on the phone", hi: "फ़ोन पर ही मार्गदर्शन" },
      { en: "Team ready on arrival", hi: "पहुँचते ही टीम तैयार" },
    ],
  },
];

export const visibleServices = () => services;

export type Doctor = {
  slug: string;
  name: L;
  role: L;
  degrees: string;
  /** Short qualification line for small badges. */
  short: string;
  speciality: L;
  bio: L;
  photo?: string;
  initials: string;
};

export const doctors: Doctor[] = [
  {
    slug: "dr-rajeev-kumar-ranjan",
    name: { en: "Dr. Rajeev Kumar Ranjan", hi: "डॉ. राजीव कुमार रंजन" },
    role: { en: "General, Laser & Laparoscopic Surgeon", hi: "जनरल, लेज़र एवं लेप्रोस्कोपिक सर्जन" },
    degrees: "M.B.B.S. · M.S. · F.M.A.S. (AIIMS Patna) · F.I.S.C.P.",
    short: "MBBS · MS · FMAS",
    speciality: {
      en: "General, Laser & Laparoscopic Surgery",
      hi: "जनरल, लेज़र एवं दूरबीन (लेप्रोस्कोपिक) सर्जरी",
    },
    bio: {
      en: "Dr. Rajeev Kumar Ranjan is a general and laparoscopic surgeon (M.B.B.S., M.S.) with a fellowship in minimal access surgery (F.M.A.S.) from AIIMS Patna, and F.I.S.C.P. He has worked as a Junior Resident at AIIMS Bhopal and as a Senior Resident at ESIC, Bihta. He performs laser surgery for piles, fistula, fissure, pilonidal sinus and varicose veins, and laparoscopic surgery for hernia, gallbladder, appendix and uterus, so that patients have less pain and recover faster.",
      hi: "डॉ. राजीव कुमार रंजन जनरल एवं लेप्रोस्कोपिक सर्जन (एम.बी.बी.एस., एम.एस.) हैं। उन्होंने एम्स पटना से मिनिमल एक्सेस सर्जरी में फ़ेलोशिप (एफ़.एम.ए.एस.) और एफ़.आई.एस.सी.पी. की है, और वे एम्स भोपाल में जूनियर रेज़िडेंट तथा ईएसआईसी बिहटा में सीनियर रेज़िडेंट रह चुके हैं। वे बवासीर, भगंदर, फिशर, पाइलोनाइडल साइनस और वैरिकोज़ वेन्स की लेज़र सर्जरी, और हर्निया, पित्त की थैली, अपेंडिक्स व बच्चेदानी का दूरबीन से ऑपरेशन करते हैं, ताकि मरीज़ को कम दर्द हो और रिकवरी जल्दी हो।",
    },
    photo: "/images/dr-rajeev-kumar-ranjan.webp",
    initials: "RR",
  },
  {
    slug: "dr-vandana-kumari",
    name: { en: "Dr. Vandana Kumari", hi: "डॉ. वंदना कुमारी" },
    role: { en: "General Physician & Surgeon", hi: "जनरल फ़िज़िशियन एवं सर्जन" },
    degrees: "M.B.B.S. (PMCH, Dhanbad)",
    short: "MBBS (PMCH)",
    speciality: { en: "Gynaecology (women's diseases)", hi: "स्त्री रोग विशेषज्ञ" },
    bio: {
      en: "Dr. Vandana Kumari completed her M.B.B.S. at PMCH, Dhanbad. She is a general physician and surgeon, and looks after gynaecology at the hospital: women's diseases, pregnancy and delivery.",
      hi: "डॉ. वंदना कुमारी ने पीएमसीएच, धनबाद से एम.बी.बी.एस. किया है। वे जनरल फ़िज़िशियन एवं सर्जन हैं और अस्पताल में स्त्री रोग देखती हैं: महिलाओं की बीमारियाँ, गर्भावस्था और डिलीवरी।",
    },
    photo: "/images/dr-vandana-kumari.webp",
    initials: "VK",
  },
];

export const visibleDoctors = () => doctors;

export const stats: { value: string; label: L }[] = [
  { value: "Laser", label: { en: "Piles, fistula & fissure", hi: "बवासीर, भगंदर व फिशर" } },
  { value: "Lap.", label: { en: "Keyhole (laparoscopic) surgery", hi: "दूरबीन विधि से ऑपरेशन" } },
  { value: "C-Arm", label: { en: "Fracture care machine", hi: "हड्डी के इलाज की मशीन" } },
  { value: "24×7", label: { en: "Emergency helpline", hi: "इमरजेंसी हेल्पलाइन" } },
];

export const whyUs: { title: L; text: L }[] = [
  {
    title: { en: "A specialist surgeon", hi: "विशेषज्ञ सर्जन" },
    text: {
      en: "Operations are done by an M.S. surgeon with a fellowship in minimal access surgery (F.M.A.S.) from AIIMS Patna.",
      hi: "ऑपरेशन एम.एस. सर्जन करते हैं, जिन्होंने एम्स पटना से मिनिमल एक्सेस सर्जरी (एफ़.एम.ए.एस.) में फ़ेलोशिप की है।",
    },
  },
  {
    title: { en: "Modern, gentler techniques", hi: "आधुनिक और आरामदायक तकनीक" },
    text: {
      en: "Laser and laparoscopic surgery mean smaller cuts, less blood loss and a quicker recovery.",
      hi: "लेज़र और दूरबीन सर्जरी में छोटे चीरे, कम खून बहना और जल्दी रिकवरी होती है।",
    },
  },
  {
    title: { en: "Care for women", hi: "महिलाओं की देखभाल" },
    text: {
      en: "From delivery, normal or cesarean, to uterus and ovary surgery, women's care is part of the hospital.",
      hi: "नॉर्मल या सिजेरियन डिलीवरी से लेकर बच्चेदानी व ओवरी के ऑपरेशन तक, महिलाओं का इलाज यहीं होता है।",
    },
  },
  {
    title: { en: "Easy to find", hi: "आसानी से पहुँचें" },
    text: {
      en: "Right opposite Sadar Hospital on PG Road, Jehanabad, so you don't need to travel to Patna for these operations.",
      hi: "पी.जी. रोड, जहानाबाद में ठीक सदर अस्पताल के सामने, इन ऑपरेशनों के लिए पटना जाने की ज़रूरत नहीं।",
    },
  },
];

export const faqs: { q: L; a: L }[] = [
  {
    q: { en: "Is laser surgery for piles painful?", hi: "क्या बवासीर की लेज़र सर्जरी में दर्द होता है?" },
    a: {
      en: "Laser surgery is done under anaesthesia, so you don't feel the procedure. Afterwards there is usually less pain and minimal bleeding compared with conventional surgery, and most people return to daily work sooner.",
      hi: "लेज़र सर्जरी एनेस्थीसिया देकर की जाती है, इसलिए प्रक्रिया के दौरान दर्द महसूस नहीं होता। बाद में भी पारंपरिक सर्जरी की तुलना में आमतौर पर दर्द कम और खून बहुत कम बहता है, और ज़्यादातर लोग जल्दी काम पर लौट आते हैं।",
    },
  },
  {
    q: { en: "What is laparoscopic (keyhole) surgery?", hi: "दूरबीन (लेप्रोस्कोपिक) सर्जरी क्या है?" },
    a: {
      en: "The operation is done through a few small cuts using a camera, instead of one large cut. It is used for hernia, gallbladder stones, appendix and uterus operations.",
      hi: "इसमें एक बड़े चीरे की जगह कैमरे की मदद से कुछ छोटे छेदों से ऑपरेशन होता है। हर्निया, पित्त की पथरी, अपेंडिक्स और बच्चेदानी के ऑपरेशन इसी विधि से किए जाते हैं।",
    },
  },
  {
    q: { en: "How do I book an appointment?", hi: "अपॉइंटमेंट कैसे बुक करें?" },
    a: {
      en: "Fill the form on our contact page, message us on WhatsApp, or simply call. In an emergency, call the helpline directly.",
      hi: "संपर्क पेज पर फॉर्म भरें, व्हाट्सऐप करें या सीधे कॉल करें। इमरजेंसी में सीधे हेल्पलाइन पर कॉल करें।",
    },
  },
  {
    q: { en: "Where is the hospital?", hi: "अस्पताल कहाँ है?" },
    a: {
      en: "A Salam Plaza, 2nd floor, right in front of Sadar Hospital on PG Road, Jehanabad.",
      hi: "ए सलाम प्लाज़ा, दूसरी मंज़िल, पी.जी. रोड, जहानाबाद, ठीक सदर अस्पताल के सामने।",
    },
  },
  {
    q: { en: "Is delivery done at the hospital?", hi: "क्या अस्पताल में डिलीवरी होती है?" },
    a: {
      en: "Yes, both normal delivery and LSCS (cesarean section).",
      hi: "हाँ, नॉर्मल डिलीवरी और सिजेरियन (LSCS) दोनों।",
    },
  },
];

/**
 * Real photos of the hospital (patients' faces are blurred), shown on the Gallery page.
 * Files live in public/images/gallery; w and h are the image size in pixels.
 */
/** w and h are missing for photos uploaded from the admin panel. */
export type GalleryPhoto = { src: string; alt: L; w?: number; h?: number };
export const gallery: Required<GalleryPhoto>[] = [
  { src: "/images/gallery/hospital-board.webp", w: 1524, h: 762, alt: { en: "Magadh Hospital signboard", hi: "मगध हॉस्पिटल का बोर्ड" } },
  { src: "/images/gallery/corridor.webp", w: 1600, h: 900, alt: { en: "Corridor and general ward", hi: "गलियारा और जनरल वार्ड" } },
  { src: "/images/gallery/examination-room.webp", w: 1600, h: 900, alt: { en: "Examination room", hi: "जाँच कक्ष" } },
  { src: "/images/gallery/laser-poster.webp", w: 900, h: 1600, alt: { en: "Laser treatment: piles, fistula, fissure and more", hi: "लेज़र से इलाज: बवासीर, भगंदर, फिशर और अधिक" } },
  { src: "/images/gallery/pharmacy.webp", w: 900, h: 1125, alt: { en: "Pharmacy on the premises", hi: "परिसर में दवा दुकान" } },
  { src: "/images/gallery/general-ward.webp", w: 812, h: 456, alt: { en: "General ward", hi: "जनरल वार्ड" } },
];

/** Quick "what's the problem?" chips on the home page, each leading to a service. */
export const concerns: { label: L; slug: string }[] = [
  { label: { en: "Piles / fistula / fissure", hi: "बवासीर / भगंदर / फिशर" }, slug: "laser-surgery" },
  { label: { en: "Hernia", hi: "हर्निया" }, slug: "laparoscopic-surgery" },
  { label: { en: "Gallbladder stone", hi: "पित्त की पथरी" }, slug: "laparoscopic-surgery" },
  { label: { en: "Kidney stone / back pain", hi: "किडनी पथरी / कमर दर्द" }, slug: "urology" },
  { label: { en: "Prostate / urine problem", hi: "प्रोस्टेट / पेशाब की समस्या" }, slug: "urology" },
  { label: { en: "Pregnancy & delivery", hi: "गर्भावस्था व डिलीवरी" }, slug: "gynaecology" },
  { label: { en: "Uterus / ovarian cyst", hi: "बच्चेदानी / ओवरी की गाँठ" }, slug: "gynaecology" },
  { label: { en: "Hydrocele", hi: "हाइड्रोसील" }, slug: "general-surgery" },
  { label: { en: "Lump, cyst or lipoma", hi: "गाँठ, सिस्ट या लाइपोमा" }, slug: "general-surgery" },
  { label: { en: "Breast problem", hi: "स्तन की समस्या" }, slug: "general-surgery" },
  { label: { en: "Fracture", hi: "हड्डी टूटना" }, slug: "fracture-c-arm" },
  { label: { en: "Not sure? See a doctor", hi: "पता नहीं? डॉक्टर से मिलें" }, slug: "opd" },
];

export const visibleConcerns = () => concerns;

/** The patient journey, shown as four steps. */
export const journey: { title: L; text: L }[] = [
  {
    title: { en: "Call or WhatsApp", hi: "कॉल या व्हाट्सऐप करें" },
    text: { en: "Tell us the problem; we fix a time for you to see the doctor.", hi: "समस्या बताइए; हम डॉक्टर से मिलने का समय तय करेंगे।" },
  },
  {
    title: { en: "Consultation", hi: "परामर्श व जाँच" },
    text: { en: "The doctor examines you and explains the problem and every option clearly.", hi: "डॉक्टर जाँच करके समस्या और हर विकल्प साफ़-साफ़ समझाते हैं।" },
  },
  {
    title: { en: "Treatment", hi: "इलाज" },
    text: { en: "Medicine, or surgery with laser or laparoscopic techniques where suitable.", hi: "दवा, या ज़रूरत हो तो लेज़र या दूरबीन विधि से ऑपरेशन।" },
  },
  {
    title: { en: "Recovery & follow-up", hi: "रिकवरी व फॉलो-अप" },
    text: { en: "Care after the operation, discharge advice and follow-up visits.", hi: "ऑपरेशन के बाद देखभाल, छुट्टी के समय सलाह और फॉलो-अप।" },
  },
];
