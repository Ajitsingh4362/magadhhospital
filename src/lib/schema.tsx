import { faqs, hospital, mapLink, visibleDoctors, type Doctor, type Locale, type Service } from "@/content/site";
import { ui } from "@/content/ui";
import { siteUrl } from "@/lib/seo";

/** Facts about the page in schema.org form, which search engines read. Only what visitors can also see. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const hospitalId = `${siteUrl}/#hospital`;
const doctorId = (d: Doctor) => `${siteUrl}/#${d.slug}`;

/** On every page: the hospital itself and the site's name. */
export function hospitalSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Hospital",
        "@id": hospitalId,
        name: hospital.name.en,
        alternateName: hospital.name.hi,
        url: siteUrl,
        logo: `${siteUrl}/images/logo.png`,
        image: [`${siteUrl}/images/gallery/hospital-board.webp`, `${siteUrl}/images/hero-operation-theatre.webp`],
        telephone: `+91${hospital.phones[0]}`,
        contactPoint: [
          { phone: hospital.bookingPhone, type: "reservations" },
          ...hospital.emergencyPhones.map((phone) => ({ phone, type: "emergency" })),
        ].map(({ phone, type }) => ({
          "@type": "ContactPoint",
          telephone: `+91${phone}`,
          contactType: type,
          areaServed: "IN",
          availableLanguage: ["Hindi", "English"],
        })),
        ...(hospital.email && { email: hospital.email }),
        hasMap: mapLink,
        address: {
          "@type": "PostalAddress",
          streetAddress: hospital.street,
          addressLocality: hospital.city,
          addressRegion: "Bihar",
          addressCountry: "IN",
        },
        areaServed: { "@type": "City", name: hospital.city },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "10:00",
          closes: "18:00",
        },
        medicalSpecialty: ["Surgical", "Gynecologic", "Obstetric", "Urologic", "Emergency"].map((x) => `https://schema.org/${x}`),
        employee: visibleDoctors().map((d) => ({ "@type": "Person", "@id": doctorId(d), name: d.name.en, jobTitle: d.role.en })),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: hospital.name.en,
        alternateName: [hospital.name.hi, `${hospital.name.en} ${hospital.city}`],
        inLanguage: ["hi-IN", "en-IN"],
        publisher: { "@id": hospitalId },
      },
    ],
  };
}

/** Home > … > this page. Each step is [name, path without the language]. */
export function breadcrumbSchema(lang: Locale, ...steps: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [[ui.nav.home[lang], ""], ...steps].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${siteUrl}/${lang}${path}`,
    })),
  };
}

export function faqSchema(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: `${lang}-IN`,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q[lang], acceptedAnswer: { "@type": "Answer", text: f.a[lang] } })),
  };
}

export function doctorsSchema(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": visibleDoctors().map((d) => ({
      "@type": "Person",
      "@id": doctorId(d),
      name: d.name[lang],
      jobTitle: d.role[lang],
      description: d.bio[lang],
      hasCredential: d.degrees.split(" · ").map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
      knowsAbout: d.speciality[lang],
      ...(d.photo && { image: `${siteUrl}${d.photo}` }),
      url: `${siteUrl}/${lang}/doctors#${d.slug}`,
      worksFor: { "@id": hospitalId },
    })),
  };
}

export function serviceSchema(lang: Locale, s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title[lang],
    description: s.body[lang],
    url: `${siteUrl}/${lang}/services/${s.slug}`,
    provider: { "@id": hospitalId },
    areaServed: { "@type": "City", name: hospital.city },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: ui.pages.weTreat[lang],
      itemListElement: s.treats.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x[lang] } })),
    },
  };
}
