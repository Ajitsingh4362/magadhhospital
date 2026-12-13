import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Award, Check, HeartHandshake, MapPinned, Navigation, Phone, Plus, Siren, Sparkles, X,
} from "lucide-react";
import {
  faqs, hospital, journey, mapEmbed, mapLink, services, stats, telHref, visibleConcerns, visibleDoctors, whyUs, type L, type Locale, type Service,
} from "@/content/site";
import { ui } from "@/content/ui";
import { ServiceIcon } from "@/components/icons";
import { QuickBook } from "@/components/quick-book";
import { RotatingWords } from "@/components/rotating-words";
import { DegreeBadges, DoctorAvatar, DoctorCard, Eyebrow, SectionHead } from "@/components/ui";
import { isLocale, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";

// One illustration per patient-journey step, in the same order as `journey` (designed in Figma)
const JOURNEY_ART = [
  "/images/journey-call.svg",
  "/images/journey-consult.svg",
  "/images/journey-treatment.svg",
  "/images/journey-recovery.svg",
];

/** Traditional open surgery compared with laser / laparoscopic surgery, in plain words. */
const COMPARE: { label: L; open: L; modern: L }[] = [
  { label: { en: "Cut", hi: "चीरा" }, open: { en: "One large cut", hi: "एक बड़ा चीरा" }, modern: { en: "A few small cuts, or none with laser", hi: "कुछ छोटे छेद, लेज़र में चीरा नहीं" } },
  { label: { en: "Blood loss", hi: "खून बहना" }, open: { en: "More", hi: "ज़्यादा" }, modern: { en: "Minimal", hi: "बहुत कम" } },
  { label: { en: "Pain afterwards", hi: "बाद में दर्द" }, open: { en: "More", hi: "ज़्यादा" }, modern: { en: "Usually less", hi: "आमतौर पर कम" } },
  { label: { en: "Hospital stay", hi: "अस्पताल में रुकना" }, open: { en: "Longer", hi: "ज़्यादा दिन" }, modern: { en: "Usually shorter", hi: "आमतौर पर कम दिन" } },
  { label: { en: "Back to daily work", hi: "रोज़ के काम पर वापसी" }, open: { en: "Later", hi: "देर से" }, modern: { en: "Sooner", hi: "जल्दी" } },
  { label: { en: "Scar", hi: "निशान" }, open: { en: "Large scar", hi: "बड़ा निशान" }, modern: { en: "Small or hardly visible", hi: "छोटा या लगभग नहीं" } },
];

const WHY_ICONS = [Award, Sparkles, HeartHandshake, MapPinned];

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { ...pageMeta(lang, "", hospital.name[lang], hospital.tagline[lang]), title: { absolute: `${hospital.name[lang]} — ${hospital.place[lang]}` } };
}

/** One tile of the departments bento grid. */
function Tile({ s, lang, className = "", tone = "white", image, big }: {
  s: Service; lang: Locale; className?: string; tone?: "white" | "saffron" | "blue" | "peach" | "photo" | "alert"; image?: string; big?: boolean;
}) {
  const tones = {
    white: "bg-white text-brand-950 ring-1 ring-ink/[0.07]",
    saffron: "bg-gradient-to-br from-[#f39a3d] via-accent-500 to-accent-600 text-white",
    blue: "bg-brand-50 text-brand-950 ring-1 ring-brand-600/10",
    peach: "bg-accent-100 text-brand-950",
    photo: "bg-brand-950 text-white",
    alert: "bg-alert text-white",
  };
  const dark = tone === "saffron" || tone === "photo" || tone === "alert";
  // Plain small tiles sit two to a row on phones, so they show only the icon and title there
  const compact = !big && !image;
  return (
    <Link href={`/${lang}/services/${s.slug}`} className={`group relative isolate flex flex-col overflow-hidden rounded-[1.5rem] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(15,37,87,0.45)] sm:rounded-[1.75rem] sm:p-7 ${compact ? "p-4" : "p-6"} ${tones[tone]} ${className}`}>
      {image && (
        <>
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/60 to-brand-950/10" />
        </>
      )}
      {big && <ServiceIcon name={s.icon} className="absolute -right-10 -top-10 -z-10 size-56 text-white/[0.12] sm:size-80" aria-hidden />}
      <div className="flex items-start justify-between">
        <span className={`flex items-center justify-center rounded-2xl ${big ? "size-14 sm:size-16" : compact ? "size-11 sm:size-12" : "size-12"} ${dark ? "bg-white/15 text-white ring-1 ring-white/25" : "bg-white text-accent-600 shadow-sm ring-1 ring-ink/5"}`}>
          <ServiceIcon name={s.icon} className={big ? "size-7 sm:size-8" : "size-6"} />
        </span>
        <span className={`flex items-center justify-center rounded-full transition group-hover:rotate-45 ${compact ? "size-8 sm:size-10" : "size-10"} ${dark ? "bg-white/15 ring-1 ring-white/25" : "ring-1 ring-ink/10"}`}>
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <div className={`mt-auto ${compact ? "pt-6" : "pt-8"} sm:pt-10`}>
        <h3 className={`font-display font-semibold leading-tight ${big ? "text-[2.1rem] sm:text-5xl" : compact ? "text-[1.05rem] sm:text-xl" : "text-xl"}`}>{s.title[lang]}</h3>
        <p className={`mt-2 leading-relaxed ${big ? "max-w-md text-base sm:text-lg" : "text-[15px]"} ${compact ? "hidden sm:block" : ""} ${dark ? "text-white/85" : "text-ink-soft"}`}>{s.short[lang]}</p>
        {big && (
          <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6">
            {s.treats.map((x) => (
              <li key={x.en} className="rounded-full bg-white/20 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/30 sm:px-4">{x[lang]}</li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const hi = lang === "hi";
  const s = ui.sections;
  const by = (slug: string) => services.find((x) => x.slug === slug)!;
  const [lead, ...otherDoctors] = visibleDoctors();
  const withPhotos = visibleDoctors().filter((d) => d.photo);

  return (
    <>
      {/* HERO: framed navy panel with the theatre photo and a quick-booking card */}
      <section className="px-3 pt-3 sm:px-4">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-950 text-white sm:rounded-[2.5rem]">
          <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[64%]">
            <Image
              src="/images/hero-operation-theatre.webp"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 64vw, 100vw"
              className="object-cover object-[60%_50%]"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/90 to-brand-950/30 lg:via-brand-950/75" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950/90 via-transparent" />
          <div className="grid-lines grid-lines-light absolute inset-0 -z-10" aria-hidden />

          <div className="mx-auto grid max-w-7xl items-end gap-8 px-5 pb-8 pt-10 sm:gap-10 sm:px-10 sm:pb-10 sm:pt-16 lg:grid-cols-[1.3fr_0.7fr] lg:pb-12 lg:pt-24">
            <div className="animate-rise">
              <Eyebrow light>{ui.hero.eyebrow[lang]}</Eyebrow>
              <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.05] sm:mt-6 sm:text-7xl sm:leading-[1.02] lg:text-[5.2rem]">
                {ui.hero.title1[lang]}
                <br />
                <RotatingWords words={ui.hero.rotating[lang]} className="text-accent-500" />
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-50/80 sm:mt-6 sm:text-lg">{ui.hero.sub[lang]}</p>
              <div className="mt-7 grid gap-3 sm:mt-8 sm:flex sm:flex-wrap">
                <Link href={`/${lang}/services`} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-950 transition hover:bg-accent-100 sm:py-4">
                  {hi ? "विभाग देखें" : "See departments"} <ArrowRight className="size-4" />
                </Link>
                <a href={telHref(hospital.emergencyPhone)} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-alert px-7 py-3.5 font-semibold text-white transition hover:brightness-110 sm:py-4">
                  <Phone className="size-4" /> {ui.emergency[lang]}: {hospital.emergencyPhone}
                </a>
              </div>
              {withPhotos.length > 0 && (
                <Link href={`/${lang}/doctors`} className="mt-7 flex items-center gap-4 rounded-full bg-white/10 py-2 pl-2 pr-5 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15 sm:mt-10 sm:inline-flex">
                  <span className="flex -space-x-3">
                    {withPhotos.map((d) => (
                      <Image key={d.slug} src={d.photo!} alt={d.name[lang]} width={44} height={44} className="size-11 rounded-full object-cover object-top ring-2 ring-brand-950" />
                    ))}
                  </span>
                  <span className="text-sm leading-tight">
                    <span className="block font-semibold">{hi ? "हमारे डॉक्टरों से मिलें" : "Meet our doctors"}</span>
                    <span className="text-white/70">{lead.short} · {hi ? "लेज़र व दूरबीन सर्जन" : "Laser & laparoscopic surgeon"}</span>
                  </span>
                </Link>
              )}
            </div>
            <div className="lg:mb-2">
              <QuickBook lang={lang} />
            </div>
          </div>

          <dl className="mx-auto grid max-w-7xl grid-cols-2 border-t border-white/10 px-5 sm:px-10 lg:grid-cols-4">
            {stats.map((st, i) => (
              <div key={st.value} className={`py-5 sm:py-6 ${i % 2 ? "border-l border-white/10 pl-5 sm:pl-6" : "pr-5 sm:pr-6"} ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""} ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""}`}>
                <dt className="font-display text-2xl font-semibold text-accent-500 sm:text-3xl">{st.value}</dt>
                <dd className="mt-1 text-sm text-white/70">{st.label[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CONCERNS */}
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:pt-10">
        <div className="reveal flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-center">
          <p className="shrink-0 font-display text-xl font-semibold text-brand-950">
            {hi ? "आपको क्या परेशानी है?" : "What's troubling you?"}
          </p>
          {/* Phones: one swipeable row; larger screens: wrapped chips */}
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {visibleConcerns().map((c) => (
              <Link
                key={c.slug + c.label.en}
                href={`/${lang}/services/${c.slug}`}
                className="shrink-0 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-brand-900 ring-1 ring-ink/[0.08] transition hover:bg-brand-800 hover:text-white hover:ring-brand-800"
              >
                {c.label[lang]}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DEPARTMENTS: bento grid */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-5 sm:gap-6">
          <SectionHead eyebrow={s.servicesEyebrow[lang]} title={s.servicesTitle[lang]} />
          <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-brand-800 ring-1 ring-ink/10 hover:ring-brand-700">
            {ui.viewAll[lang]} <ArrowRight className="size-4" />
          </Link>
        </div>
        {/* Phones: two small tiles per row, wide tiles span both; tablets/laptops: the bento layout */}
        <div className="mt-8 grid auto-rows-[minmax(150px,auto)] grid-cols-2 gap-3 sm:mt-12 sm:auto-rows-[minmax(230px,auto)] sm:gap-4 lg:grid-cols-4">
          <Tile s={by("laser-surgery")} lang={lang} tone="saffron" big className="reveal col-span-2 lg:row-span-2" />
          <Tile s={by("laparoscopic-surgery")} lang={lang} tone="photo" image="/images/laparoscopic-surgery.webp" className="reveal col-span-2 min-h-[220px]" />
          <Tile s={by("gynaecology")} lang={lang} tone="peach" className="reveal" />
          <Tile s={by("urology")} lang={lang} tone="blue" className="reveal" />
          <Tile s={by("fracture-c-arm")} lang={lang} tone="photo" image="/images/c-arm-fracture-care.webp" className="reveal col-span-2 min-h-[220px]" />
          <Tile s={by("general-surgery")} lang={lang} className="reveal" />
          <Tile s={by("opd")} lang={lang} tone="blue" className="reveal" />
        </div>
        <Link
          href={`/${lang}/services/emergency`}
          className="reveal mt-4 flex flex-col gap-4 rounded-[1.75rem] bg-alert/[0.07] p-6 ring-1 ring-alert/15 transition hover:bg-alert/10 sm:flex-row sm:items-center sm:justify-between sm:p-7"
        >
          <span className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-alert text-white"><Siren className="size-6" /></span>
            <span>
              <span className="block text-lg font-semibold text-brand-950">{by("emergency").title[lang]}</span>
              <span className="text-[15px] text-ink-soft">{by("emergency").short[lang]}</span>
            </span>
          </span>
          <span className="flex flex-wrap gap-x-5 gap-y-1 font-display text-xl font-semibold text-alert sm:text-2xl">
            {hospital.emergencyPhones.map((p) => <span key={p} className="whitespace-nowrap">{p}</span>)}
          </span>
        </Link>
      </section>

      {/* COMPARISON: open surgery vs laser / laparoscopic */}
      <section className="px-3 sm:px-4">
        <div className="relative overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink/[0.06] sm:rounded-[2.5rem]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:gap-12 sm:px-10 sm:py-20 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="reveal px-1 sm:px-0">
              <Eyebrow>{s.surgeryEyebrow[lang]}</Eyebrow>
              <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.15] text-brand-950 sm:text-[3.2rem] sm:leading-[1.1]">{s.surgeryTitle[lang]}</h2>
              <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">{s.surgeryText[lang]}</p>
              <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-[1.5rem] sm:mt-8 sm:rounded-[1.75rem]">
                <Image src="/images/laparoscopic-surgery.webp" alt={hi ? "दूरबीन विधि से ऑपरेशन" : "Laparoscopic surgery"} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover object-[50%_30%]" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-brand-950 shadow-lg sm:bottom-4 sm:left-4 sm:px-4 sm:py-2 sm:text-sm">F.M.A.S. · {hi ? "मिनिमल एक्सेस सर्जरी" : "Minimal access surgery"}</span>
              </div>
            </div>
            {/* Phones: each row's label sits above its two columns; larger screens: a 3-column table */}
            <div className="reveal overflow-hidden rounded-[1.5rem] ring-1 ring-ink/[0.08] sm:rounded-[1.75rem]">
              <div className="grid grid-cols-2 bg-sand text-sm font-semibold sm:grid-cols-[1fr_1fr_1.2fr]">
                <span className="hidden p-5 sm:block" />
                <span className="p-4 text-ink-soft sm:p-5">{hi ? "पुराना ऑपरेशन" : "Open surgery"}</span>
                <span className="bg-brand-800 p-4 text-white sm:p-5">{hi ? "लेज़र / दूरबीन" : "Laser / laparoscopic"}</span>
              </div>
              {COMPARE.map((row) => (
                <div key={row.label.en} className="grid grid-cols-2 border-t border-ink/[0.06] text-sm sm:grid-cols-[1fr_1fr_1.2fr] sm:text-[15px]">
                  <span className="col-span-2 bg-sand/60 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand-950 sm:col-span-1 sm:bg-transparent sm:p-5 sm:text-[15px] sm:normal-case sm:tracking-normal">{row.label[lang]}</span>
                  <span className="flex items-start gap-2 p-4 text-ink-soft sm:p-5">
                    <X className="mt-0.5 size-4 shrink-0 text-ink-soft/50" /> {row.open[lang]}
                  </span>
                  <span className="flex items-start gap-2 bg-brand-50 p-4 font-medium text-brand-900 sm:p-5">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent-600" strokeWidth={3} /> {row.modern[lang]}
                  </span>
                </div>
              ))}
              <p className="border-t border-ink/[0.06] bg-sand/60 p-4 text-xs text-ink-soft sm:px-5">
                {hi ? "कौन-सी विधि आपके लिए सही है, यह डॉक्टर जाँच के बाद तय करते हैं।" : "Which method suits you is decided by the doctor after examining you."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DOCTOR SPOTLIGHT */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal relative mx-auto w-full max-w-[20rem] sm:max-w-md">
            <div className="absolute -left-3 -top-3 size-32 rounded-full bg-accent-100 sm:-left-4 sm:-top-4 sm:size-40" aria-hidden />
            <div className="absolute -bottom-3 -right-3 size-44 rounded-[2rem] bg-brand-100 sm:-bottom-5 sm:-right-5 sm:size-56 sm:rounded-[2.5rem]" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(10,26,63,0.5)] sm:rounded-[2rem]">
              {lead.photo ? (
                <Image src={lead.photo} alt={lead.name[lang]} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-cover object-top" />
              ) : (
                <DoctorAvatar d={lead} size="lg" />
              )}
            </div>
            <div className="absolute -right-2 top-6 rounded-2xl bg-white px-3.5 py-3 shadow-xl sm:-right-8 sm:top-8 sm:p-4">
              <p className="font-display text-xl font-semibold text-brand-950 sm:text-2xl">M.S.</p>
              <p className="text-xs text-ink-soft">{hi ? "सर्जन" : "Surgeon"}</p>
            </div>
            <div className="absolute -left-2 bottom-8 flex items-center gap-3 rounded-2xl bg-brand-900 p-3 pr-4 text-white shadow-xl sm:-left-8 sm:bottom-10 sm:p-4 sm:pr-5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-accent-500 sm:size-10"><Sparkles className="size-5" /></span>
              <span className="leading-tight">
                <span className="block font-semibold">F.M.A.S.</span>
                <span className="text-xs text-white/70">{hi ? "मिनिमल एक्सेस सर्जरी" : "Minimal access surgery"}</span>
              </span>
            </div>
          </div>

          <div className="reveal">
            <Eyebrow>{s.doctorsEyebrow[lang]}</Eyebrow>
            <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.15] text-brand-950 sm:text-[3.2rem] sm:leading-[1.1]">{lead.name[lang]}</h2>
            <p className="mt-3 text-lg font-medium text-accent-600">{lead.role[lang]}</p>
            <div className="mt-5"><DegreeBadges degrees={lead.degrees} /></div>
            <p className="mt-6 text-base leading-relaxed text-ink-soft sm:text-lg">{lead.bio[lang]}</p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              <Link href={`/${lang}/contact#book`} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-800 px-4 py-3.5 text-[15px] font-semibold text-white transition hover:bg-brand-900 sm:px-6 sm:text-base">
                {ui.book[lang]} <ArrowRight className="size-4" />
              </Link>
              <Link href={`/${lang}/doctors#${lead.slug}`} className="whitespace-nowrap rounded-full px-4 py-3.5 text-center text-[15px] font-semibold text-brand-800 ring-1 ring-ink/10 transition hover:ring-brand-700 sm:px-6 sm:text-base">
                {hi ? "पूरी प्रोफ़ाइल" : "Full profile"}
              </Link>
            </div>
            {otherDoctors.length > 0 && (
              <div className="mt-10 grid gap-4">
                {otherDoctors.map((d) => <DoctorCard key={d.slug} d={d} lang={lang} />)}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* WOMEN'S CARE */}
      <section className="mx-auto max-w-7xl px-5">
        <div className="reveal relative grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent-100 via-[#fff4e8] to-white ring-1 ring-accent-500/15 sm:rounded-[2.5rem] lg:grid-cols-[1.2fr_0.8fr]">
          <div className="p-6 sm:p-12">
            <Eyebrow>{s.womenEyebrow[lang]}</Eyebrow>
            <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.15] text-brand-950 sm:text-5xl sm:leading-[1.1]">{s.womenTitle[lang]}</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">{s.womenText[lang]}</p>
            <ul className="mt-7 grid gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-3">
              {by("gynaecology").treats.map((p) => (
                <li key={p.en} className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 text-[15px] font-medium text-brand-950 ring-1 ring-ink/5 sm:text-base">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white"><Check className="size-3.5" strokeWidth={3} /></span>
                  {p[lang]}
                </li>
              ))}
            </ul>
            <Link href={`/${lang}/services/gynaecology`} className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-800 hover:text-brand-950">
              {ui.learnMore[lang]} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="relative min-h-64 sm:min-h-80">
            <div className="absolute bottom-0 left-1/2 size-[17rem] -translate-x-1/2 translate-y-1/4 rounded-full bg-white/70 sm:size-[22rem]" aria-hidden />
            <Image
              src="/images/maternity-illustration.svg"
              alt={hi ? "नवजात शिशु को गोद में लिए माँ" : "A mother holding her newborn baby"}
              fill
              sizes="(min-width: 1024px) 420px, 80vw"
              className="object-contain object-bottom px-6 pt-8"
            />
          </div>
        </div>
      </section>

      {/* PATIENT JOURNEY: connected timeline */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <SectionHead center eyebrow={hi ? "कैसे काम करते हैं" : "How it works"} title={hi ? "पहली कॉल से पूरी रिकवरी तक" : "From first call to full recovery"} />
        <div className="relative mt-10 sm:mt-16">
          {/* Dashed connector: vertical through the circles on phones, horizontal on laptops */}
          <div className="absolute bottom-12 left-12 top-12 border-l-2 border-dashed border-brand-600/25 sm:hidden" aria-hidden />
          <div className="absolute left-[12%] right-[12%] top-[5.5rem] hidden border-t-2 border-dashed border-brand-600/25 lg:block" aria-hidden />
          <ol className="relative grid gap-6 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4 lg:gap-6">
            {journey.map((j, i) => (
              <li key={j.title.en} className="reveal relative flex items-center gap-5 text-left sm:block sm:text-center" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                <div className="relative shrink-0">
                  <div className={`relative mx-auto size-24 overflow-hidden rounded-full ring-4 ring-sand sm:size-44 sm:ring-8 ${i % 2 ? "bg-accent-100" : "bg-brand-50"}`}>
                    <Image src={JOURNEY_ART[i]} alt="" fill sizes="(min-width: 640px) 176px, 96px" className="object-contain object-bottom px-2 pt-2 sm:px-3 sm:pt-4" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full bg-brand-800 font-display text-sm font-semibold text-white ring-4 ring-sand sm:relative sm:bottom-auto sm:right-auto sm:mx-auto sm:-mt-5 sm:size-10 sm:text-base">
                    {i + 1}
                  </span>
                </div>
                <div className="sm:mt-4">
                  <h3 className="text-lg font-semibold text-brand-950">{j.title[lang]}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-soft sm:mx-auto sm:mt-2 sm:max-w-xs">{j.text[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY US */}
      <section className="px-3 sm:px-4">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-950 text-white sm:rounded-[2.5rem]">
          <div className="grid-lines grid-lines-light absolute inset-0" aria-hidden />
          <Image src="/images/logo.svg" alt="" width={420} height={462} className="absolute -bottom-24 -left-16 h-[30rem] w-auto opacity-[0.06]" aria-hidden />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:gap-12 sm:px-10 sm:py-20 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHead light eyebrow={s.whyEyebrow[lang]} title={s.whyTitle[lang]} />
              <p className="mt-7 max-w-md border-l-2 border-accent-500 pl-5 font-display text-xl leading-snug text-white/90 sm:mt-8 sm:text-2xl">
                “{ui.pages.missionText[lang]}”
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {whyUs.map((w, i) => {
                const Icon = WHY_ICONS[i % WHY_ICONS.length];
                return (
                  <div key={w.title.en} className="reveal flex gap-4 rounded-[1.5rem] bg-white/[0.05] p-5 ring-1 ring-white/10 sm:block sm:p-6" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-500"><Icon className="size-5" /></span>
                    <div>
                    <h3 className="text-lg font-semibold sm:mt-5">{w.title[lang]}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-white/70 sm:mt-2">{w.text[lang]}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* VISIT + EMERGENCY */}
      <section className="mx-auto grid max-w-7xl gap-4 px-5 pt-16 sm:pt-24 lg:grid-cols-[1.35fr_1fr]">
        <div className="reveal overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink/[0.07]">
          <iframe
            title={s.visitTitle[lang]}
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-56 w-full border-0 sm:h-72"
          />
          <div className="flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="font-display text-2xl font-semibold text-brand-950">{s.visitTitle[lang]}</p>
              <p className="mt-1 max-w-md text-ink-soft">{hospital.address[lang]}</p>
            </div>
            <a href={mapLink} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-800 px-5 py-3 font-semibold text-white transition hover:bg-brand-900">
              <Navigation className="size-4" /> {ui.directions[lang]}
            </a>
          </div>
        </div>
        <div className="reveal relative flex flex-col overflow-hidden rounded-[2rem] bg-alert p-6 text-white sm:p-9">
          <Siren className="absolute -bottom-8 -right-8 size-44 text-white/[0.08]" aria-hidden />
          <p className="flex items-center gap-2 text-sm font-semibold text-white/85"><Siren className="size-5" /> {ui.emergencyBar[lang]}</p>
          <p className="mt-4 font-display text-[1.6rem] font-semibold leading-tight sm:text-3xl">
            {hi ? "इमरजेंसी में देर न करें, सीधे कॉल करें।" : "In an emergency, don't wait. Call us."}
          </p>
          <div className="mt-6 grid gap-2.5">
            {hospital.emergencyPhones.map((p, i) => (
              <a key={p} href={telHref(p)} className="flex items-center justify-between rounded-2xl bg-white px-5 py-3.5 text-alert transition hover:scale-[1.02]">
                <span className="font-display text-2xl font-semibold">{p}</span>
                <span className="flex items-center gap-2 text-sm font-semibold">
                  {i === 0 && <span className="hidden sm:inline">{ui.callNow[lang]}</span>}
                  <Phone className="size-5" />
                </span>
              </a>
            ))}
          </div>
          <Link href={`/${lang}/first-aid`} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-white/90 hover:text-white">
            {hi ? "पहुँचने तक क्या करें? प्राथमिक उपचार" : "What to do until you reach us? First aid"} <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <SectionHead center eyebrow={s.faqEyebrow[lang]} title={s.faqTitle[lang]} />
        <div className="mt-8 grid items-start gap-3 sm:mt-12 sm:gap-4 md:grid-cols-2">
          {faqs.map((f) => (
            <details key={f.q.en} className="reveal group rounded-[1.5rem] bg-white p-5 ring-1 ring-ink/[0.07] open:ring-brand-600/25 sm:p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-brand-950 sm:gap-6 sm:text-lg">
                {f.q[lang]}
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600 transition group-open:rotate-45 group-open:bg-accent-500 group-open:text-white">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-ink-soft">{f.a[lang]}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
