import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Baby, BedDouble, Bone, ScanLine, Scissors, Siren, Stethoscope, Zap } from "lucide-react";
import Image from "next/image";
import { gallery, type L } from "@/content/site";
import { ui } from "@/content/ui";
import { PageHero, SectionHead } from "@/components/ui";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { isLocale, pageMeta } from "@/lib/seo";

const facilities: { icon: typeof Siren; title: L; text: L }[] = [
  { icon: Scissors, title: { en: "Operation Theatre", hi: "ऑपरेशन थिएटर" }, text: { en: "For general, gynaecological and urological surgery.", hi: "जनरल, स्त्री रोग और मूत्र रोग सर्जरी के लिए।" } },
  { icon: Zap, title: { en: "Laser Surgery", hi: "लेज़र सर्जरी" }, text: { en: "Piles, fistula and fissure with minimal blood loss.", hi: "बवासीर, भगंदर व फिशर, बहुत कम खून बहना।" } },
  { icon: ScanLine, title: { en: "Laparoscopy", hi: "दूरबीन (लेप्रोस्कोपी)" }, text: { en: "Keyhole surgery through small cuts.", hi: "छोटे छेदों से ऑपरेशन।" } },
  { icon: Bone, title: { en: "C-Arm Machine", hi: "सी-आर्म मशीन" }, text: { en: "Live X-ray for setting fractures.", hi: "हड्डी बैठाने के लिए लाइव एक्स-रे।" } },
  { icon: Baby, title: { en: "Delivery", hi: "डिलीवरी" }, text: { en: "Normal delivery and LSCS (cesarean).", hi: "नॉर्मल डिलीवरी और सिजेरियन (LSCS)।" } },
  { icon: Stethoscope, title: { en: "All Types of OPD", hi: "सभी प्रकार की ओपीडी" }, text: { en: "Consultations, Monday to Saturday.", hi: "परामर्श, सोमवार से शनिवार।" } },
  { icon: BedDouble, title: { en: "Indoor Admission", hi: "भर्ती की सुविधा" }, text: { en: "Care and monitoring after surgery.", hi: "ऑपरेशन के बाद देखभाल और निगरानी।" } },
  { icon: Siren, title: { en: "Emergency Helpline", hi: "इमरजेंसी हेल्पलाइन" }, text: { en: "Three numbers, 24×7.", hi: "तीन नंबर, 24×7।" } },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/facilities">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/facilities");
}

export default async function Facilities({ params }: PageProps<"/[lang]/facilities">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [ui.nav.facilities[lang], "/facilities"])} />
      <PageHero lang={lang} eyebrow={ui.nav.facilities[lang]} title={ui.pages.facilitiesTitle[lang]} lead={ui.pages.facilitiesLead[lang]} />

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {facilities.map(({ icon: Icon, title, text }) => (
          <div key={title.en} className="rounded-3xl bg-white p-7 ring-1 ring-ink/[0.07]">
            <Icon className="size-8 text-accent-500" strokeWidth={1.6} />
            <h2 className="mt-5 text-lg font-semibold text-brand-950">{title[lang]}</h2>
            <p className="mt-1.5 text-ink-soft">{text[lang]}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-24 md:grid-cols-2">
        {[
          { src: "/images/laparoscopic-surgery.webp", t: lang === "hi" ? "दूरबीन विधि से ऑपरेशन" : "Laparoscopic surgery" },
          { src: "/images/c-arm-fracture-care.webp", t: lang === "hi" ? "सी-आर्म मशीन से हड्डी का इलाज" : "Fracture care with C-Arm" },
        ].map((x) => (
          <figure key={x.src} className="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src={x.src} alt={x.t} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/80 p-6 pt-16 font-medium text-white">{x.t}</figcaption>
          </figure>
        ))}
      </section>

      {/* A peek at the real photos, leading to the Gallery page */}
      {gallery.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHead eyebrow={ui.nav.gallery[lang]} title={lang === "hi" ? "अस्पताल की झलक" : "A look inside"} />
            <Link href={`/${lang}/gallery`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-brand-800 ring-1 ring-ink/10 hover:ring-brand-700">
              {lang === "hi" ? "पूरी गैलरी देखें" : "See the full gallery"} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {gallery.filter((g) => g.w > g.h).slice(0, 3).map((g, k) => (
              <Link key={g.src} href={`/${lang}/gallery`} style={{ "--d": `${k * 90}ms` } as React.CSSProperties} className="reveal group relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                <Image src={g.src} alt={g.alt[lang]} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/85 p-5 pt-14 text-sm font-semibold text-white">{g.alt[lang]}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
