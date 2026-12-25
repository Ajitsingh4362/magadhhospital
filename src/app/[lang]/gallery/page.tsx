import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Camera, MapPin, Navigation, ShieldCheck } from "lucide-react";
import { gallery, hospital, mapLink, type GalleryPhoto, type Locale } from "@/content/site";
import { getGalleryPhotos } from "@/lib/gallery";
import { ui } from "@/content/ui";
import { Gallery } from "@/components/gallery";
import { PageHero } from "@/components/ui";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { isLocale, pageMeta } from "@/lib/seo";

const text = {
  title: { en: "A look inside the hospital", hi: "अस्पताल की झलक" },
  lead: {
    en: "Real photos of Magadh Hospital, opposite Sadar Hospital on PG Road, Jehanabad.",
    hi: "मगध हॉस्पिटल की असली तस्वीरें, सदर अस्पताल के सामने, पी.जी. रोड, जहानाबाद।",
  },
  privacy: {
    en: "Patients' faces are blurred to protect their privacy.",
    hi: "मरीज़ों की निजता के लिए उनके चेहरे धुंधले किए गए हैं।",
  },
  visitTitle: { en: "Come and see for yourself", hi: "खुद आकर देखें" },
  visitText: {
    en: "Meet the doctors, see the facilities and ask anything before you decide.",
    hi: "डॉक्टर से मिलें, सुविधाएँ देखें और फ़ैसला करने से पहले हर सवाल पूछें।",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/gallery");
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [ui.nav.gallery[lang], "/gallery"])} />
      <PageHero lang={lang} eyebrow={ui.nav.gallery[lang]} title={text.title[lang]} lead={text.lead[lang]} />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <Suspense fallback={<PhotoWall photos={gallery} lang={lang} />}>
          <LivePhotoWall lang={lang} />
        </Suspense>
      </section>

      {/* Invitation to visit */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:pb-24">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-brand-950 p-7 text-white sm:rounded-[2.5rem] sm:p-12">
          <div className="grid-lines grid-lines-light absolute inset-0" aria-hidden />
          <div className="aurora-a absolute -right-20 -top-20 size-80 rounded-full bg-accent-500/20 blur-3xl" aria-hidden />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-[2rem] font-semibold leading-tight sm:text-5xl">{text.visitTitle[lang]}</h2>
              <p className="mt-4 text-lg text-white/75">{text.visitText[lang]}</p>
              <p className="mt-5 flex items-start gap-2.5 text-white/85">
                <MapPin className="mt-1 size-5 shrink-0 text-accent-500" /> {hospital.address[lang]}
              </p>
            </div>
            <div className="grid gap-3 sm:flex sm:flex-wrap">
              <Link href={`/${lang}/contact#book`} className="magnetic shine inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 px-7 py-4 font-semibold hover:bg-accent-600">
                {ui.book[lang]} <ArrowRight className="size-4" />
              </Link>
              <a href={mapLink} target="_blank" rel="noopener" className="magnetic inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-4 font-semibold ring-1 ring-white/20 hover:bg-white hover:text-brand-950">
                <Navigation className="size-4" /> {ui.directions[lang]}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

async function LivePhotoWall({ lang }: { lang: Locale }) {
  return <PhotoWall photos={await getGalleryPhotos()} lang={lang} />;
}

function PhotoWall({ photos, lang }: { photos: GalleryPhoto[]; lang: Locale }) {
  return (
    <>
      <div className="reveal mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="inline-flex items-center gap-2.5 font-display text-lg font-semibold text-brand-950">
          <span className="flex size-10 items-center justify-center rounded-full bg-accent-100 text-accent-600"><Camera className="size-5" /></span>
          {lang === "hi" ? `${photos.length} तस्वीरें` : `${photos.length} photos`}
        </p>
        {/* We blurred the built-in photos ourselves; photos added from the admin panel may not be */}
        {photos.length === gallery.length && (
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-ink-soft ring-1 ring-ink/[0.07]">
            <ShieldCheck className="size-4 text-accent-600" /> {text.privacy[lang]}
          </p>
        )}
      </div>
      <Gallery items={photos} lang={lang} />
    </>
  );
}
