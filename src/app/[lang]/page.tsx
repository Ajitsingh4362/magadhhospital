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
  return (
    <Link href={`/${lang}/services/${s.slug}`} className={`group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(15,37,87,0.45)] sm:p-7 ${tones[tone]} ${className}`}>
      {image && (
        <>
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/60 to-brand-950/10" />
        </>
      )}
      {big && <ServiceIcon name={s.icon} className="absolute -right-10 -top-10 -z-10 size-80 text-white/[0.12]" aria-hidden />}
      <div className="flex items-start justify-between">
        <span className={`flex items-center justify-center rounded-2xl ${big ? "size-16" : "size-12"} ${dark ? "bg-white/15 text-white ring-1 ring-white/25" : "bg-white text-accent-600 shadow-sm ring-1 ring-ink/5"}`}>
          <ServiceIcon name={s.icon} className={big ? "size-8" : "size-6"} />
        </span>
        <span className={`flex size-10 items-center justify-center rounded-full transition group-hover:rotate-45 ${dark ? "bg-white/15 ring-1 ring-white/25" : "ring-1 ring-ink/10"}`}>
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <div className="mt-auto pt-10">
        <h3 className={`font-display font-semibold leading-tight ${big ? "text-4xl sm:text-5xl" : "text-xl"}`}>{s.title[lang]}</h3>
        <p className={`mt-2 leading-relaxed ${big ? "max-w-md text-lg" : "text-[15px]"} ${dark ? "text-white/85" : "text-ink-soft"}`}>{s.short[lang]}</p>
        {big && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {s.treats.map((x) => (
              <li key={x.en} className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold ring-1 ring-white/30">{x[lang]}</li>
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

          <div className="mx-auto grid max-w-7xl items-end gap-10 px-6 pb-10 pt-16 sm:px-10 lg:grid-cols-[1.3fr_0.7fr] lg:pb-12 lg:pt-24">
            <div className="animate-rise">
              <Eyebrow light>{ui.hero.eyebrow[lang]}</Eyebrow>
              <h1 className="mt-6 font-display text-[3rem] font-semibold leading-[1.02] sm:text-7xl lg:text-[5.2rem]">
                {ui.hero.title1[lang]}
                <br />
                <span className="text-accent-500">{ui.hero.rotating[lang][2]}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-50/80">{ui.hero.sub[lang]}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-brand-950 transition hover:bg-accent-100">
                  {hi ? "विभाग देखें" : "See departments"} <ArrowRight className="size-4" />
                </Link>
                <a href={telHref(hospital.emergencyPhone)} className="inline-flex items-center gap-2 rounded-full bg-alert px-7 py-4 font-semibold text-white transition hover:brightness-110">
                  <Phone className="size-4" /> {ui.emergency[lang]}: {hospital.emergencyPhone}
                </a>
              </div>
              {withPhotos.length > 0 && (
                <Link href={`/${lang}/doctors`} className="mt-10 inline-flex items-center gap-4 rounded-full bg-white/10 py-2 pl-2 pr-5 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15">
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

          <dl className="mx-auto grid max-w-7xl grid-cols-2 border-t border-white/10 px-6 sm:px-10 lg:grid-cols-4">
            {stats.map((st, i) => (
              <div key={st.value} className={`py-6 ${i % 2 ? "pl-6" : "pr-6"} ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""} ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""}`}>
                <dt className="font-display text-3xl font-semibold text-accent-500">{st.value}</dt>
                <dd className="mt-1 text-sm text-white/70">{st.label[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CONCERNS */}
      <section className="mx-auto max-w-7xl px-5 pt-10">
        <div className="reveal flex flex-col gap-5 lg:flex-row lg:items-center">
          <p className="shrink-0 font-display text-xl font-semibold text-brand-950">
            {hi ? "आपको क्या परेशानी है?" : "What's troubling you?"}
          </p>
          <div className="flex flex-wrap gap-2">
            {visibleConcerns().map((c) => (
              <Link
                key={c.slug + c.label.en}
                href={`/${lang}/services/${c.slug}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-brand-900 ring-1 ring-ink/[0.08] transition hover:bg-brand-800 hover:text-white hover:ring-brand-800"
              >
                {c.label[lang]}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DEPARTMENTS: bento grid */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow={s.servicesEyebrow[lang]} title={s.servicesTitle[lang]} />
          <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-brand-800 ring-1 ring-ink/10 hover:ring-brand-700">
            {ui.viewAll[lang]} <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-12 grid auto-rows-[minmax(230px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Tile s={by("laser-surgery")} lang={lang} tone="saffron" big className="reveal sm:col-span-2 lg:row-span-2" />
          <Tile s={by("laparoscopic-surgery")} lang={lang} tone="photo" image="/images/laparoscopic-surgery.webp" className="reveal sm:col-span-2" />
          <Tile s={by("gynaecology")} lang={lang} tone="peach" className="reveal" />
          <Tile s={by("urology")} lang={lang} tone="blue" className="reveal" />
          <Tile s={by("fracture-c-arm")} lang={lang} tone="photo" image="/images/c-arm-fracture-care.webp" className="reveal sm:col-span-2" />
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
          <span className="font-display text-2xl font-semibold text-alert">{hospital.emergencyPhones.join(" · ")}</span>
        </Link>
      </section>

      {/* COMPARISON: open surgery vs laser / laparoscopic */}
      <section className="px-3 sm:px-4">
        <div className="relative overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink/[0.06] sm:rounded-[2.5rem]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="reveal">
              <Eyebrow>{s.surgeryEyebrow[lang]}</Eyebrow>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-brand-950 sm:text-[3.2rem]">{s.surgeryTitle[lang]}</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">{s.surgeryText[lang]}</p>
              <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[1.75rem]">
                <Image src="/images/laparoscopic-surgery.webp" alt={hi ? "दूरबीन विधि से ऑपरेशन" : "Laparoscopic surgery"} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover object-[50%_30%]" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-brand-950 shadow-lg">F.M.A.S. · {hi ? "मिनिमल एक्सेस सर्जरी" : "Minimal access surgery"}</span>
              </div>
            </div>
            <div className="reveal overflow-hidden rounded-[1.75rem] ring-1 ring-ink/[0.08]">
              <div className="grid grid-cols-[1fr_1fr_1.2fr] bg-sand text-sm font-semibold">
                <span className="p-4 sm:p-5" />
                <span className="p-4 text-ink-soft sm:p-5">{hi ? "पुराना ऑपरेशन" : "Open surgery"}</span>
                <span className="bg-brand-800 p-4 text-white sm:p-5">{hi ? "लेज़र / दूरबीन" : "Laser / laparoscopic"}</span>
              </div>
              {COMPARE.map((row) => (
                <div key={row.label.en} className="grid grid-cols-[1fr_1fr_1.2fr] border-t border-ink/[0.06] text-[15px]">
                  <span className="p-4 font-semibold text-brand-950 sm:p-5">{row.label[lang]}</span>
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
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal relative mx-auto w-full max-w-md">
            <div className="absolute -left-4 -top-4 size-40 rounded-full bg-accent-100" aria-hidden />
            <div className="absolute -bottom-5 -right-5 size-56 rounded-[2.5rem] bg-brand-100" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(10,26,63,0.5)]">
              {lead.photo ? (
                <Image src={lead.photo} alt={lead.name[lang]} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-cover object-top" />
              ) : (
                <DoctorAvatar d={lead} size="lg" />
              )}
            </div>
            <div className="absolute -right-3 top-8 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
              <p className="font-display text-2xl font-semibold text-brand-950">M.S.</p>
              <p className="text-xs text-ink-soft">{hi ? "सर्जन" : "Surgeon"}</p>
            </div>
            <div className="absolute -left-3 bottom-10 flex items-center gap-3 rounded-2xl bg-brand-900 p-4 pr-5 text-white shadow-xl sm:-left-8">
              <span className="flex size-10 items-center justify-center rounded-xl bg-accent-500"><Sparkles className="size-5" /></span>
              <span className="leading-tight">
                <span className="block font-semibold">F.M.A.S.</span>
                <span className="text-xs text-white/70">{hi ? "मिनिमल एक्सेस सर्जरी" : "Minimal access surgery"}</span>
              </span>
            </div>
          </div>

          <div className="reveal">
            <Eyebrow>{s.doctorsEyebrow[lang]}</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-brand-950 sm:text-[3.2rem]">{lead.name[lang]}</h2>
            <p className="mt-3 text-lg font-medium text-accent-600">{lead.role[lang]}</p>
            <div className="mt-5"><DegreeBadges degrees={lead.degrees} /></div>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">{lead.bio[lang]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/${lang}/contact#book`} className="inline-flex items-center gap-2 rounded-full bg-brand-800 px-6 py-3.5 font-semibold text-white transition hover:bg-brand-900">
                {ui.book[lang]} <ArrowRight className="size-4" />
              </Link>
              <Link href={`/${lang}/doctors#${lead.slug}`} className="rounded-full px-6 py-3.5 font-semibold text-brand-800 ring-1 ring-ink/10 transition hover:ring-brand-700">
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
          <div className="p-8 sm:p-12">
            <Eyebrow>{s.womenEyebrow[lang]}</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-brand-950 sm:text-5xl">{s.womenTitle[lang]}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{s.womenText[lang]}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {by("gynaecology").treats.map((p) => (
                <li key={p.en} className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 font-medium text-brand-950 ring-1 ring-ink/5">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white"><Check className="size-3.5" strokeWidth={3} /></span>
                  {p[lang]}
                </li>
              ))}
            </ul>
            <Link href={`/${lang}/services/gynaecology`} className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-800 hover:text-brand-950">
              {ui.learnMore[lang]} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="relative min-h-80">
            <div className="absolute bottom-0 left-1/2 size-[22rem] -translate-x-1/2 translate-y-1/4 rounded-full bg-white/70" aria-hidden />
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
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead center eyebrow={hi ? "कैसे काम करते हैं" : "How it works"} title={hi ? "पहली कॉल से पूरी रिकवरी तक" : "From first call to full recovery"} />
        <div className="relative mt-16">
        <div className="absolute left-[12%] right-[12%] top-[5.5rem] hidden border-t-2 border-dashed border-brand-600/25 lg:block" aria-hidden />
        <ol className="relative grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {journey.map((j, i) => (
            <li key={j.title.en} className="reveal relative text-center" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
              <div className={`relative mx-auto size-44 overflow-hidden rounded-full ring-8 ring-sand ${i % 2 ? "bg-accent-100" : "bg-brand-50"}`}>
                <Image src={JOURNEY_ART[i]} alt="" fill sizes="176px" className="object-contain object-bottom px-3 pt-4" />
              </div>
              <span className="relative mx-auto -mt-5 flex size-10 items-center justify-center rounded-full bg-brand-800 font-display font-semibold text-white ring-4 ring-sand">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-brand-950">{j.title[lang]}</h3>
              <p className="mx-auto mt-2 max-w-xs text-[15px] leading-relaxed text-ink-soft">{j.text[lang]}</p>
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
          <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHead light eyebrow={s.whyEyebrow[lang]} title={s.whyTitle[lang]} />
              <p className="mt-8 max-w-md border-l-2 border-accent-500 pl-5 font-display text-2xl leading-snug text-white/90">
                “{ui.pages.missionText[lang]}”
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {whyUs.map((w, i) => {
                const Icon = WHY_ICONS[i % WHY_ICONS.length];
                return (
                  <div key={w.title.en} className="reveal rounded-[1.5rem] bg-white/[0.05] p-6 ring-1 ring-white/10" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                    <span className="flex size-11 items-center justify-center rounded-xl bg-accent-500"><Icon className="size-5" /></span>
                    <h3 className="mt-5 text-lg font-semibold">{w.title[lang]}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/70">{w.text[lang]}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* VISIT + EMERGENCY */}
      <section className="mx-auto grid max-w-7xl gap-4 px-5 pt-24 lg:grid-cols-[1.35fr_1fr]">
        <div className="reveal overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink/[0.07]">
          <iframe
            title={s.visitTitle[lang]}
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full border-0"
          />
          <div className="flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl font-semibold text-brand-950">{s.visitTitle[lang]}</p>
              <p className="mt-1 max-w-md text-ink-soft">{hospital.address[lang]}</p>
            </div>
            <a href={mapLink} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-800 px-5 py-3 font-semibold text-white transition hover:bg-brand-900">
              <Navigation className="size-4" /> {ui.directions[lang]}
            </a>
          </div>
        </div>
        <div className="reveal relative flex flex-col overflow-hidden rounded-[2rem] bg-alert p-7 text-white sm:p-9">
          <Siren className="absolute -bottom-8 -right-8 size-44 text-white/[0.08]" aria-hidden />
          <p className="flex items-center gap-2 text-sm font-semibold text-white/85"><Siren className="size-5" /> {ui.emergencyBar[lang]}</p>
          <p className="mt-4 font-display text-3xl font-semibold leading-tight">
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
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead center eyebrow={s.faqEyebrow[lang]} title={s.faqTitle[lang]} />
        <div className="mt-12 grid items-start gap-4 md:grid-cols-2">
          {faqs.map((f) => (
            <details key={f.q.en} className="reveal group rounded-[1.5rem] bg-white p-6 ring-1 ring-ink/[0.07] open:ring-brand-600/25">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-brand-950">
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
