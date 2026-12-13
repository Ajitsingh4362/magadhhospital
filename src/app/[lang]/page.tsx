import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bone, Check, MapPin, Phone, Plus, ScanLine, ShieldCheck, Siren, Zap } from "lucide-react";
import { EcgLine, ServiceMarquee } from "@/components/decor";
import { LiveStatus, RotatingWords } from "@/components/live";
import { HealthTools } from "@/components/health-tools";
import { Breathe } from "@/components/calm";
import { Aurora, Wave } from "@/components/soft";
import { SeasonalCare } from "@/components/season";
import {
  faqs, hospital, journey, mapEmbed, mapLink, services, stats, telHref, visibleConcerns, visibleDoctors, visibleServices, waHref, whyUs,
} from "@/content/site";
import { ui } from "@/content/ui";
import { DoctorCard, Eyebrow, SectionHead, ServiceCard } from "@/components/ui";
import { isLocale, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";

// One illustration per patient-journey step, in the same order as `journey` (designed in Figma)
const JOURNEY_ART = [
  "/images/journey-call.svg",
  "/images/journey-consult.svg",
  "/images/journey-treatment.svg",
  "/images/journey-recovery.svg",
];

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { ...pageMeta(lang, "", hospital.name[lang], hospital.tagline[lang]), title: { absolute: `${hospital.name[lang]} — ${hospital.place[lang]}` } };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const hi = lang === "hi";
  const s = ui.sections;
  const featured = visibleServices().filter((x) => x.featured);
  const women = services.find((x) => x.slug === "gynaecology")!;
  const lead = visibleDoctors()[0];

  const advanced = [
    {
      Icon: Zap,
      slug: "laser-surgery",
      title: hi ? "लेज़र सर्जरी" : "Laser surgery",
      text: hi ? "बवासीर, भगंदर और फिशर, बहुत कम खून बहता है।" : "Piles, fistula and fissure, with minimal blood loss.",
    },
    {
      Icon: ScanLine,
      slug: "laparoscopic-surgery",
      title: hi ? "दूरबीन (लेप्रोस्कोपिक) सर्जरी" : "Laparoscopic surgery",
      text: hi ? "हर्निया, पित्त की थैली, अपेंडिक्स और बच्चेदानी।" : "Hernia, gallbladder, appendix and uterus.",
    },
    {
      Icon: Bone,
      slug: "fracture-c-arm",
      title: hi ? "सी-आर्म मशीन" : "C-Arm machine",
      text: hi ? "टूटी हड्डी को लाइव एक्स-रे में देखकर सही बैठाना।" : "Fractures set accurately under live X-ray.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="anim-zone relative overflow-hidden bg-[linear-gradient(135deg,#fdf1e4_0%,#f8f6f1_38%,#eaf0fa_72%,#dfe8f8_100%)]">
        <Aurora specks={6} tone="sunrise" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-brand-800 shadow-sm ring-1 ring-brand-600/15">
              <MapPin className="size-4 text-accent-500" /> {ui.hero.eyebrow[lang]}
            </span>
            <h1 className="mt-7 font-display text-[3.1rem] font-semibold leading-[1.04] text-brand-950 sm:text-7xl">
              <span className="relative inline-block">
                {ui.hero.title1[lang]}
                <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="swoosh absolute -bottom-3 left-0 h-4 w-full" aria-hidden>
                  <defs>
                    <linearGradient id="swoosh" x1="0" x2="1">
                      <stop offset="0" stopColor="#e8701a" />
                      <stop offset="1" stopColor="#f6b443" />
                    </linearGradient>
                  </defs>
                  <path d="M4 16 C 70 4, 160 2, 296 12" fill="none" stroke="url(#swoosh)" strokeWidth="7" strokeLinecap="round" pathLength={1} />
                </svg>
              </span>
              <br />
              <RotatingWords words={ui.hero.rotating[lang]} />
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">{ui.hero.sub[lang]}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/contact#book`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-800 px-7 py-4 font-semibold text-white shadow-xl shadow-brand-800/25 transition hover:bg-brand-900"
              >
                {ui.book[lang]} <ArrowRight className="size-4" />
              </Link>
              <a
                href={telHref(hospital.emergencyPhone)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-brand-900 ring-1 ring-ink/10 transition hover:ring-brand-700"
              >
                <Phone className="size-4 text-alert" /> {ui.emergency[lang]}: {hospital.emergencyPhone}
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {[hi ? "लेज़र सर्जरी" : "Laser surgery", hi ? "दूरबीन से ऑपरेशन" : "Laparoscopic surgery", hi ? "सी-आर्म मशीन" : "C-Arm machine"].map((x, i) => (
                <li key={x} className="flex items-center gap-2 text-ink">
                  <span className={`flex size-5 items-center justify-center rounded-full text-white ${["bg-brand-600", "bg-accent-500", "bg-brand-800"][i]}`}>
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-8"><LiveStatus lang={lang} /></div>
            <EcgLine className="mt-6 h-12 w-full max-w-md text-accent-500" />
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="blob absolute -inset-6 bg-gradient-to-br from-[#a9c1ee] via-[#fbe3c4] to-[#f6b77a] opacity-80" aria-hidden />
            {[
              { Icon: Zap, c: "bg-accent-500 left-[-1.75rem] top-[30%] float-slower" },
              { Icon: Bone, c: "bg-brand-800 right-[-1.25rem] top-[58%] float-slow" },
              { Icon: ScanLine, c: "bg-brand-600 left-[38%] -top-5 float-slow" },
            ].map(({ Icon, c }, i) => (
              <span key={i} className={`absolute z-10 hidden size-12 items-center justify-center rounded-2xl text-white shadow-lg ring-4 ring-white/70 sm:flex ${c}`} aria-hidden>
                <Icon className="size-6" strokeWidth={1.8} />
              </span>
            ))}
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2.5rem] shadow-[0_40px_80px_-30px_rgba(10,26,63,0.55)]">
              <Image
                src="/images/hero-operation-theatre.webp"
                alt={hi ? "आधुनिक ऑपरेशन थिएटर" : "A modern operation theatre"}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover object-[62%_50%]"
                data-parallax="0.06"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/35 via-transparent" />
            </div>
            <div className="float-slow absolute -left-4 bottom-10 flex items-center gap-3 rounded-2xl bg-white p-4 pr-6 shadow-2xl sm:-left-10">
              <span className="relative flex size-11 items-center justify-center rounded-full bg-accent-100 text-alert">
                <span className="absolute inset-0 rounded-full bg-accent-500/30 animate-pulse-ring" />
                <Plus className="size-5" strokeWidth={3} />
              </span>
              <span>
                <span className="block font-display text-2xl font-semibold leading-none text-brand-950">24×7</span>
                <span className="text-xs text-ink-soft">{ui.hero.badge[lang]}</span>
              </span>
            </div>
            {lead && (
              <Link
                href={`/${lang}/doctors#${lead.slug}`}
                className="float-slower absolute -right-2 top-14 hidden items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-xl backdrop-blur sm:flex"
              >
                {lead.photo ? (
                  <Image src={lead.photo} alt="" width={44} height={44} className="size-11 rounded-full object-cover object-top" />
                ) : (
                  <span className="flex size-11 items-center justify-center rounded-full bg-brand-800 font-display text-sm font-semibold text-white">{lead.initials}</span>
                )}
                <span className="leading-tight">
                  <span className="block text-sm font-semibold text-brand-950">{lead.name[lang]}</span>
                  <span className="text-xs text-ink-soft">{lead.short}</span>
                </span>
              </Link>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="relative mx-auto max-w-7xl px-5 pb-6">
          <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-brand-900 text-white lg:grid-cols-4 lg:divide-x lg:divide-white/10">
            {stats.map((st) => (
              <div key={st.value} className="p-7 sm:p-8">
                <dt className="font-display text-4xl font-semibold text-accent-500">{st.value}</dt>
                <dd className="mt-2 text-sm text-brand-50/75">{st.label[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="anim-zone mt-16"><ServiceMarquee lang={lang} /></div>

      {/* CONCERN FINDER */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <div className="reveal rounded-[2rem] bg-white p-8 ring-1 ring-ink/[0.07] sm:p-12">
          <p className="font-display text-3xl font-semibold text-brand-950 sm:text-4xl">
            {hi ? "आपको क्या परेशानी है?" : "What brings you in today?"}
          </p>
          <p className="mt-2 text-ink-soft">
            {hi ? "अपनी समस्या चुनें, हम सही विभाग तक ले चलेंगे।" : "Pick your concern and we'll take you to the right department."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {visibleConcerns().map((c) => (
              <Link
                key={c.slug + c.label.en}
                href={`/${lang}/services/${c.slug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-ink/10 bg-sand px-5 py-3 text-[15px] font-medium text-brand-950 transition hover:-translate-y-0.5 hover:border-brand-700 hover:bg-brand-800 hover:text-white"
              >
                {c.label[lang]}
                <ArrowRight className="size-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow={s.servicesEyebrow[lang]} title={s.servicesTitle[lang]} />
          <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900">
            {ui.viewAll[lang]} <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((x, i) => (
            <div key={x.slug} className="reveal flex" style={{ "--d": `${(i % 4) * 90}ms` } as React.CSSProperties}>
              <ServiceCard s={x} lang={lang} />
            </div>
          ))}
        </div>
      </section>

      {/* ADVANCED SURGERY */}
      <Wave fill="#0a1a3f" className="mt-8" />
      <section className="anim-zone relative -mt-px overflow-hidden bg-brand-950 text-white">
        <div className="dots absolute inset-0" aria-hidden />
        <div className="absolute -right-40 top-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(36,87,176,0.45),transparent)]" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-[1fr_1.05fr]">
          <div className="relative mx-auto grid w-full max-w-lg grid-cols-[1.1fr_1fr] gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
              <Image src="/images/laparoscopic-surgery.webp" alt={hi ? "दूरबीन विधि से ऑपरेशन" : "Laparoscopic surgery"} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
            </div>
            <div className="mt-14 grid gap-4">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-2xl">
                <Image src="/images/c-arm-fracture-care.webp" alt={hi ? "सी-आर्म मशीन" : "C-Arm machine"} fill sizes="(min-width: 1024px) 260px, 45vw" className="object-cover" />
              </div>
              <div className="rounded-[1.5rem] bg-accent-500 p-5 shadow-xl">
                <p className="font-display text-3xl font-semibold leading-none">F.M.A.S.</p>
                <p className="mt-2 text-sm leading-snug text-white/90">{hi ? "मिनिमल एक्सेस सर्जरी में फ़ेलोशिप" : "Fellowship in minimal access surgery"}</p>
              </div>
            </div>
          </div>
          <div>
            <Eyebrow light>{s.surgeryEyebrow[lang]}</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.1] sm:text-5xl">{s.surgeryTitle[lang]}</h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-50/75">{s.surgeryText[lang]}</p>
            <ul className="mt-10 grid gap-3">
              {advanced.map(({ Icon, slug, title, text }) => (
                <li key={slug}>
                  <Link href={`/${lang}/services/${slug}`} className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-accent-500/60 hover:bg-white/[0.08]">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-500 text-white"><Icon className="size-6" strokeWidth={1.8} /></span>
                    <span className="flex-1">
                      <span className="block text-lg font-semibold">{title}</span>
                      <span className="text-[15px] text-brand-50/70">{text}</span>
                    </span>
                    <ArrowRight className="size-5 shrink-0 text-white/50 transition group-hover:translate-x-1 group-hover:text-accent-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Wave fill="#0a1a3f" flip className="-mt-px" />

      {/* WOMEN'S CARE */}
      <section className="anim-zone mx-auto grid max-w-7xl items-center gap-14 px-5 pt-24 lg:grid-cols-2">
        <div className="reveal">
          <Eyebrow>{s.womenEyebrow[lang]}</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-brand-950 sm:text-5xl">{s.womenTitle[lang]}</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{s.womenText[lang]}</p>
          <ul className="mt-8 space-y-3">
            {women.treats.map((p) => (
              <li key={p.en} className="flex items-start gap-3 text-ink">
                <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white"><Check className="size-3" strokeWidth={3} /></span>
                {p[lang]}
              </li>
            ))}
          </ul>
          <Link href={`/${lang}/services/${women.slug}`} className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand-800 px-6 py-3.5 font-semibold text-white transition hover:bg-brand-900">
            {ui.learnMore[lang]} <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="relative">
          <div className="relative mx-auto flex aspect-square max-w-md items-center justify-center rounded-full border border-brand-600/10">
            <div className="absolute inset-8 rounded-full border border-brand-600/10" />
            {/* Mother-and-newborn illustration (designed in Figma) in a warm locket */}
            <div className="absolute inset-12 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_35%,#fff7ef_0%,#fde9d3_60%,#f9d4b0_100%)] shadow-[0_30px_70px_-30px_rgba(199,92,14,0.55)] sm:inset-16">
              <div className="float-slower absolute inset-x-[8%] bottom-0 top-[6%]">
                <Image
                  src="/images/maternity-illustration.svg"
                  alt={hi ? "नवजात शिशु को गोद में लिए माँ" : "A mother holding her newborn baby"}
                  fill
                  sizes="(min-width: 1024px) 360px, 70vw"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
            {[
              { t: hi ? "नॉर्मल डिलीवरी" : "Normal delivery", c: "left-0 top-16" },
              { t: hi ? "सिजेरियन (LSCS)" : "LSCS (cesarean)", c: "right-0 top-1/3" },
              { t: hi ? "बच्चेदानी व ओवरी" : "Uterus & ovary", c: "bottom-12 left-4" },
            ].map((b) => (
              <span key={b.t} className={`absolute ${b.c} rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-950 shadow-xl ring-1 ring-ink/5`}>
                {b.t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PATIENT JOURNEY */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <SectionHead
          eyebrow={hi ? "कैसे काम करते हैं" : "How it works"}
          title={hi ? "पहली कॉल से पूरी रिकवरी तक" : "From first call to full recovery"}
        />
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {journey.map((j, i) => (
            <li key={j.title.en} className="reveal group relative" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
              <div className={`relative aspect-[16/10] overflow-hidden rounded-[2rem] sm:aspect-[5/4] ${i % 2 ? "bg-[radial-gradient(circle_at_50%_40%,#fff6ec_0%,#fde9d3_100%)]" : "bg-[radial-gradient(circle_at_50%_40%,#f4f7fd_0%,#dfe8f8_100%)]"}`}>
                <Image
                  src={JOURNEY_ART[i]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                  className="object-contain object-bottom px-5 pt-4 transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <span className="relative -mt-7 ml-6 flex size-14 items-center justify-center rounded-full bg-brand-800 font-display text-xl font-semibold text-white ring-8 ring-sand">
                {i + 1}
              </span>
              <h3 className="mt-6 text-lg font-semibold text-brand-950">{j.title[lang]}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{j.text[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* WHY US */}
      <section className="anim-zone relative isolate mx-auto max-w-7xl px-5 py-24">
        {/* Logo leaf as a faint, slowly turning watermark, clipped on small screens so the page never scrolls sideways */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden lg:overflow-visible" aria-hidden>
          <div className="absolute -right-20 top-2 sm:-right-10 sm:top-4 lg:-right-24 lg:-top-6">
            <div className="seal-watermark size-[15rem] bg-brand-700 opacity-[0.06] sm:size-[22rem] sm:opacity-[0.07] lg:size-[30rem]" />
          </div>
        </div>
        <SectionHead eyebrow={s.whyEyebrow[lang]} title={s.whyTitle[lang]} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <div key={w.title.en} className="reveal bg-sand p-8 transition hover:bg-white" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
              <span className="font-display text-5xl font-light text-accent-500/80">0{i + 1}</span>
              <h3 className="mt-6 text-lg font-semibold text-brand-950">{w.title[lang]}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{w.text[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HEALTH TOOLS */}
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <HealthTools lang={lang} />
      </section>

      {/* EMERGENCY BAND */}
      <section className="anim-zone relative overflow-hidden bg-gradient-to-br from-[#b4232f] via-alert to-[#e2552f] text-white">
        <EcgLine className="absolute inset-x-0 bottom-0 h-24 w-full text-white/30" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-5 py-20 lg:flex-row lg:items-center">
          <div className="reveal">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
              <Siren className="size-5" /> {ui.emergency[lang]} · 24×7
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-6xl">
              {hi ? "इमरजेंसी में एक पल भी न गँवाएँ।" : "In an emergency, don't lose a minute."}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/85">
              {hi
                ? "दुर्घटना, हड्डी टूटना, पथरी का तेज़ दर्द या प्रसव पीड़ा: सीधे कॉल करें। पहला नंबर न लगे तो अगला मिलाएँ।"
                : "Accident, fracture, severe stone pain or labour pain: call us directly. If the first number is busy, try the next."}
            </p>
            <Link href={`/${lang}/first-aid`} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-alert">
              {hi ? "पहुँचने तक क्या करें? प्राथमिक उपचार देखें" : "What to do until you reach us? First aid"} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="reveal grid w-full gap-3 sm:w-auto">
            {hospital.emergencyPhones.map((p, i) => (
              <a
                key={p}
                href={telHref(p)}
                className={`group flex items-center gap-4 rounded-[1.5rem] bg-white text-alert shadow-2xl transition hover:scale-[1.02] ${i === 0 ? "p-4 pr-8" : "p-3 pr-8"}`}
              >
                <span className={`relative flex items-center justify-center rounded-full bg-alert text-white ${i === 0 ? "size-14" : "size-11"}`}>
                  {i === 0 && <span className="absolute inset-0 rounded-full bg-alert/40 animate-pulse-ring" />}
                  <Phone className={i === 0 ? "relative size-6" : "relative size-5"} />
                </span>
                <span>
                  {i === 0 && <span className="block text-sm font-medium text-ink-soft">{ui.callNow[lang]}</span>}
                  <span className={`font-display font-semibold tracking-tight ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{p}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="bg-sand-dark/60 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow={s.doctorsEyebrow[lang]} title={s.doctorsTitle[lang]} />
            <Link href={`/${lang}/doctors`} className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900">
              {ui.viewAll[lang]} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDoctors().map((d, i) => (
              <div key={d.slug} className="reveal" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                <DoctorCard d={d} lang={lang} />
              </div>
            ))}
            <div className="reveal flex flex-col justify-between overflow-hidden rounded-3xl bg-brand-900 p-8 text-white sm:col-span-2 lg:col-span-1" style={{ "--d": "240ms" } as React.CSSProperties}>
              <div>
                <Image src="/images/logo.svg" alt="" width={48} height={53} className="h-14 w-auto" />
                <p className="mt-8 font-display text-3xl font-semibold leading-tight">
                  {hi ? "डॉक्टर से मिलने का समय लें" : "Book a time with our doctors"}
                </p>
                <p className="mt-3 text-brand-50/75">{hospital.hours.opd[lang]}</p>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href={`/${lang}/contact#book`} className="rounded-full bg-accent-500 px-6 py-3 font-semibold transition hover:bg-accent-600">
                  {ui.book[lang]}
                </Link>
                <a href={telHref(hospital.phones[0])} className="rounded-full border border-white/30 px-6 py-3 font-semibold transition hover:bg-white hover:text-brand-900">
                  {ui.callNow[lang]}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A MOMENT OF CALM */}
      <section className="anim-zone relative overflow-hidden bg-gradient-to-b from-sand via-[#edf2fb] to-sand py-28">
        <Aurora className="opacity-70" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
          <div className="reveal text-center lg:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-700">
              {hi ? "एक पल रुकिए" : "Pause for a moment"}
            </p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.2] text-brand-950 sm:text-5xl">
              {hi ? <>ऑपरेशन का डर स्वाभाविक है।<br /><span className="text-brand-700">आप अकेले नहीं हैं।</span></> : <>Fear of an operation is natural.<br /><span className="text-brand-700">You are not alone.</span></>}
            </h2>
            <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-ink-soft lg:mx-0">
              {hi
                ? "हम हर सवाल का धैर्य से जवाब देते हैं, ऑपरेशन से पहले हर कदम समझाते हैं, और रिकवरी तक आपके और आपके परिवार के साथ रहते हैं।"
                : "We answer every question patiently, explain each step before the operation, and stay beside you and your family until you recover."}
            </p>
            <p className="mt-8 text-sm text-ink-soft">
              {hi ? "गोले के साथ साँस लें, बस एक मिनट।" : "Breathe with the circle, just for a minute."}
            </p>
          </div>
          <div className="reveal"><Breathe lang={lang} /></div>
        </div>
      </section>

      {/* SEASONAL CARE */}
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <SeasonalCare lang={lang} />
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHead eyebrow={s.faqEyebrow[lang]} title={s.faqTitle[lang]} />
          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-brand-50 p-5 text-sm text-brand-900">
            <ShieldCheck className="size-5 shrink-0 text-brand-700" />
            {ui.pages.missionText[lang]}
          </div>
        </div>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((f) => (
            <details key={f.q.en} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-brand-950">
                {f.q[lang]}
                <Plus className="size-5 shrink-0 text-accent-500 transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 leading-relaxed text-ink-soft">{f.a[lang]}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA + MAP */}
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="reveal grid overflow-hidden rounded-[2rem] bg-brand-950 text-white lg:grid-cols-2">
          <div className="p-10 sm:p-14">
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{s.ctaTitle[lang]}</h2>
            <p className="mt-5 max-w-md text-lg text-white/85">{s.ctaText[lang]}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={waHref()} target="_blank" rel="noopener" className="rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white transition hover:brightness-110">
                {ui.whatsapp[lang]}
              </a>
              <a href={telHref(hospital.phones[0])} className="rounded-full bg-accent-500 px-6 py-3.5 font-semibold transition hover:bg-accent-600">
                {ui.callNow[lang]}
              </a>
            </div>
            <a href={mapLink} target="_blank" rel="noopener" className="mt-10 flex items-start gap-3 text-white/90 hover:text-white">
              <MapPin className="mt-1 size-5 shrink-0" />
              <span>{hospital.address[lang]}<br /><span className="text-sm underline underline-offset-4">{ui.directions[lang]}</span></span>
            </a>
          </div>
          <iframe
            title={s.visitTitle[lang]}
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-80 w-full border-0 grayscale-[30%]"
          />
        </div>
      </section>
    </>
  );
}
