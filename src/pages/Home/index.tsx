import couple from "../../assets/couple.jpg";
import personHero from "../../assets/person-hero.jpg";
import womanPhone from "../../assets/woman-phone.jpg";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChartLine,
  Check,
  Compass,
  Landmark,
  PiggyBank,
  Plus,
  Scale,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../../components/site/Reveal";
import { Link } from "react-router-dom";

const services = [
  {
    slug: "financial-planning",
    title: "Financial Planning",
    icon: Compass,
    color: "bg-mint",
  },
  {
    slug: "investment-advisory",
    title: "Investment Advisory",
    icon: ChartLine,
    color: "bg-brand-blue-soft",
  },
  {
    slug: "tax-consultancy",
    title: "Tax Consultancy",
    icon: Scale,
    color: "bg-butter",
  },
  {
    slug: "retirement-planning",
    title: "Retirement Planning",
    icon: PiggyBank,
    color: "bg-peach",
  },
  {
    slug: "wealth-management",
    title: "Wealth Management",
    icon: TrendingUp,
    color: "bg-mint",
  },
  {
    slug: "estate-planning",
    title: "Estate Planning",
    icon: Landmark,
    color: "bg-cloud",
  },
];

export default function Home() {
  return (
    <div className="bg-paper">
      <Hero />
      <Ticker />
      <ValueSection />
      <ServicesGrid />
      <BigStatBlock />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </div>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="pt-24 pb-6">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-4 lg:gap-5">
          {/* Big blue hero card */}
          <div className="lg:col-span-8 relative rounded-[2.5rem] bg-brand-blue text-paper overflow-hidden p-8 md:p-12 min-h-[520px] md:min-h-[640px] flex flex-col justify-between">
            <Reveal>
              <span className="chip bg-paper text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Now
                booking · Spring 2026
              </span>
            </Reveal>

            <div>
              <h1 className="font-display font-black text-white text-[clamp(2.8rem,7vw,6.5rem)] tracking-[-0.045em] leading-[0.9] max-w-3xl">
                <Reveal>You don't have</Reveal>
                <Reveal delay={0.08}>time for bad</Reveal>
                <Reveal delay={0.16}>money advice.</Reveal>
              </h1>
              <Reveal delay={0.3}>
                <p className="mt-8 max-w-md text-base md:text-lg text-white/90 leading-relaxed">
                  Plan smarter, invest with confidence, and pay less tax — with
                  a team that picks up the phone, explains everything, and
                  quietly does the work.
                </p>
              </Reveal>
              <Reveal delay={0.4}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/book"
                    className="group inline-flex items-center gap-2 rounded-full bg-white text-[#1A4A45] px-6 py-3 text-base font-semibold shadow-lg shadow-white/20 transition-all duration-300 ease-out hover:shadow-xl hover:shadow-white/40 hover:scale-105 active:scale-95"
                  >
                    Get started{" "}
                    <ArrowUpRight className="h-4 w-4 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                  <Link
                    to="/services"
                    className="text-base font-semibold text-white/90 hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    Explore services
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={0.55}>
                <div className="mt-6 flex items-center gap-3 text-sm text-paper/80">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-lime text-lime" />
                    ))}
                  </div>
                  <span className="font-semibold text-paper">5.0</span>
                  <span>from 320+ clients</span>
                </div>
              </Reveal>
            </div>

            {/* Decorative blob */}
            <motion.div
              aria-hidden
              className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-lime/30 blur-3xl"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
          </div>

          {/* Right column stacked cards */}
          <div className="lg:col-span-4 flex flex-col gap-3 sm:gap-4 lg:gap-5">
            <div className="rounded-[2rem] overflow-hidden bg-cloud aspect-[4/5] lg:aspect-auto lg:flex-1 relative">
              <img
                src={personHero}
                alt="Friendly advisor"
                className="absolute inset-0 h-full w-full object-cover"
                width={1024}
                height={1280}
              />
            </div>
            <div className="rounded-2xl sm:rounded-[2rem] bg-lime text-paper p-5 sm:p-7 relative overflow-hidden">
              <div className="flex justify-between items-start">
                <span className="chip">+12.4%</span>
                <Sparkles className="h-4 sm:h-5 w-4 sm:w-5" />
              </div>
              <p className="mt-4 sm:mt-6 font-display text-2xl sm:text-3xl tracking-tight leading-none text-w">
                ₹418K
              </p>
              <p className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-paper/70">
                Average tax saved per client family in 2024.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom hero metrics */}
        <Reveal delay={0.6}>
          <div className="mt-3 sm:mt-4 lg:mt-5 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {[
              ["18+", "Years advising"],
              ["₹2.4B", "Assets guided"],
              ["1,200+", "Plans delivered"],
              ["98%", "Client retention"],
            ].map(([n, l], i) => {
              const tones = [
                "bg-mint",
                "bg-butter",
                "bg-peach",
                "bg-brand-blue-soft",
              ];
              return (
                <div
                  key={l}
                  className={`${tones[i]} rounded-xl sm:rounded-[1.5rem] p-4 sm:p-6`}
                >
                  <p className="font-display text-3xl sm:text-4xl md:text-5xl tracking-tight">
                    {n}
                  </p>
                  <p className="mt-1 sm:mt-2 text-xs font-bold uppercase tracking-widest text-ink/70">
                    {l}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- TICKER ---------------- */
function Ticker() {
  const items = [
    "Featured in Financial Times",
    "Forbes Top 100 Advisors",
    "CFP® Board Member",
    "Barron's Distinguished Firm",
    "Bloomberg Wealth Quarterly",
  ];
  const row = [...items, ...items];
  return (
    <section className="py-6 sm:py-10 border-y-2 border-ink overflow-hidden">
      <div className="flex gap-6 sm:gap-12 animate-marquee whitespace-nowrap">
        {row.map((t, i) => (
          <span
            key={i}
            className="font-display font-black text-lg sm:text-2xl md:text-3xl tracking-tight"
          >
            {t}
            <span className="text-lime mx-3 sm:mx-6">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------------- VALUE / STORY ---------------- */
function ValueSection() {
  return (
    <section className="py-12 sm:py-20 md:py-28">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-brand-blue text-xs sm:text-sm">
              The story
            </p>
            <h2 className="mt-4 sm:mt-6 font-display text-3xl sm:text-5xl md:text-6xl tracking-[-0.04em] leading-[0.95]">
              Money decisions <br />
              shouldn't feel <br />
              <span className="bg-lime px-2 -rotate-1 inline-block text-paper">
                overwhelming.
              </span>
            </h2>
            <p className="mt-6 sm:mt-8 max-w-md text-sm sm:text-base text-ink/70 leading-relaxed">
              Scattered accounts. Conflicting advice. A surprise tax bill every
              April. Most people aren't bad with money — they're working with
              broken systems. We bring it all onto one calm plan.
            </p>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-semibold text-ink transition-all duration-300 ease-out hover:bg-ink hover:text-paper hover:scale-105 active:scale-95 mt-6 sm:mt-8"
            >
              Meet the team{" "}
              <ArrowRight className="h-3.5 sm:h-4 w-3.5 sm:w-4 transition-all duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Stagger className="lg:col-span-7 grid sm:grid-cols-2 gap-3 sm:gap-4">
            {[
              {
                c: "bg-peach",
                t: "Before",
                d: "Six accounts. Three advisors. No one looking at the whole picture.",
              },
              {
                c: "bg-mint",
                t: "After",
                d: "One plan, one team, one quarterly review that answers everything.",
              },
              {
                c: "bg-butter",
                t: "Before",
                d: "A tax bill that arrives like bad weather every spring.",
              },
              {
                c: "bg-brand-blue-soft",
                t: "After",
                d: "Tax modeled monthly. No April surprises — ever.",
              },
            ].map((b) => (
              <StaggerItem key={b.t + b.d}>
                <div className={`${b.c} block-card h-full`}>
                  <span className="chip text-xs">{b.t}</span>
                  <p className="mt-4 sm:mt-6 font-display text-lg sm:text-2xl tracking-tight leading-[1.05]">
                    {b.d}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SERVICES GRID ---------------- */
function ServicesGrid() {
  return (
    <section className="py-12 sm:py-20 md:py-28">
      <div className="container-x">
        <div className="flex items-end justify-between flex-wrap gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand-blue text-xs sm:text-sm">
              Services
            </p>
            <h2 className="mt-4 sm:mt-6 font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[-0.04em] leading-[0.92]">
              One app for all <br />
              your money things.
            </h2>
          </div>
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-semibold text-ink transition-all duration-300 ease-out hover:bg-ink hover:text-paper hover:scale-105 active:scale-95"
          >
            All services{" "}
            <ArrowUpRight className="h-3.5 sm:h-4 w-3.5 sm:w-4 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <Stagger className="mt-8 sm:mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className={`${s.color} block-card group block h-full transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl active:scale-95`}
                >
                  <div className="flex items-start justify-between">
                    <div className="h-10 sm:h-12 w-10 sm:w-12 rounded-2xl bg-ink text-paper grid place-items-center transition-all duration-300 group-hover:scale-110">
                      <Icon className="h-4 sm:h-5 w-4 sm:w-5" />
                    </div>
                    <ArrowUpRight className="h-4 sm:h-5 w-4 sm:w-5 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:translate-x-1.5" />
                  </div>
                  <h3 className="mt-12 sm:mt-20 font-display text-2xl sm:text-3xl tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm font-medium text-ink/70">
                    Friendly, transparent help — flat fees, fiduciary, always.
                  </p>
                  <div className="mt-4 sm:mt-6 inline-flex items-center gap-2 text-xs sm:text-sm font-bold transition-all duration-300 group-hover:gap-3">
                    Learn more{" "}
                    <ArrowRight className="h-3 sm:h-4 w-3 sm:w-4 transition-all duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------- BIG STAT BLOCK ---------------- */
function BigStatBlock() {
  return (
    <section className="py-8 sm:py-12">
      <div className="container-x">
        <div className="bg-ink text-paper rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-10 md:p-16 relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow text-sand text-xs sm:text-sm">
                By the numbers
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-paper/90 max-w-md">
                In the last 12 months, our clients saved or grew
              </p>
              <p className="mt-6 font-display font-black leading-[0.9] tracking-[-0.06em] break-words text-[clamp(3rem,12vw,6rem)]">
                <span className="text-paper">₹</span>{" "}
                <span className="text-sand">67,454,505</span>
              </p>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-paper/80 max-w-lg">
                After tax, after fees, after life. Sustainable wealth — built
                one careful decision at a time.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="mx-auto w-full max-w-[380px] lg:max-w-[420px] lg:ml-auto overflow-hidden rounded-[24px] sm:rounded-[32px] aspect-[4/5]">
                <img
                  src={couple}
                  alt="Happy clients"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- HOW IT WORKS ---------------- */
function HowItWorks() {
  const steps = [
    {
      n: "01",
      t: "Tell us where you are",
      d: "A free 45-min call. No spreadsheets needed — just a conversation about your life.",
    },
    {
      n: "02",
      t: "We build the plan",
      d: "Cash flow, tax, investing, retirement, estate — all woven into one calm strategy.",
    },
    {
      n: "03",
      t: "We do the work",
      d: "Quarterly reviews, quiet execution, and a senior advisor on call when you need us.",
    },
  ];
  return (
    <section className="py-20 md:py-28 bg-cloud">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow text-brand-blue text-xs sm:text-sm">
            How it works
          </p>
          <h2 className="mt-4 sm:mt-6 font-display text-3xl sm:text-5xl md:text-6xl tracking-[-0.04em] leading-[0.95]">
            Three steps. <br /> Zero stress.
          </h2>
        </div>

        <Stagger className="mt-8 sm:mt-14 grid md:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {steps.map((s) => (
            <StaggerItem key={s.n}>
              <div className="bg-paper block-card h-full">
                <p className="font-display text-4xl sm:text-5xl font-black text-brand-blue">
                  {s.n}
                </p>
                <h3 className="mt-6 sm:mt-10 font-display text-xl sm:text-2xl tracking-tight">
                  {s.t}
                </h3>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-ink/70">
                  {s.d}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
function Testimonials() {
  const items = [
    {
      q: "After fifteen years of changing advisors, we finally feel understood. A kind of peace we didn't know money could buy.",
      n: "Elena Marchetti",
      r: "Founder, Marchetti Studio",
      c: "bg-mint",
    },
    {
      q: "They restructured our tax position in ways our previous firm never considered. The plan paid for itself in a quarter.",
      n: "David Okafor",
      r: "Partner, North Reach",
      c: "bg-butter",
    },
    {
      q: "Sophisticated, calm, genuinely human. They explain everything, then quietly execute. Exactly what advice should feel like.",
      n: "Priya & Anand Rao",
      r: "Private clients",
      c: "bg-peach",
    },
  ];
  return (
    <section className="py-12 sm:py-20 md:py-28">
      <div className="container-x">
        <div className="flex items-end justify-between flex-wrap gap-4 sm:gap-6">
          <div>
            <p className="eyebrow text-brand-blue text-xs sm:text-sm">
              Client voices
            </p>
            <h2 className="mt-4 sm:mt-6 font-display text-3xl sm:text-5xl md:text-6xl tracking-[-0.04em] leading-[0.95]">
              Real people. <br /> Real plans.
            </h2>
          </div>
          <Link
            to="/about"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-semibold text-ink transition-all duration-300 ease-out hover:bg-ink hover:text-paper hover:scale-105 active:scale-95"
          >
            About us{" "}
            <ArrowUpRight className="h-3.5 sm:h-4 w-3.5 sm:w-4 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <Stagger className="mt-8 sm:mt-14 grid md:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {items.map((t) => (
            <StaggerItem key={t.n}>
              <figure className={`${t.c} block-card h-full flex flex-col`}>
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-ink text-ink" />
                  ))}
                </div>
                <blockquote className="mt-6 font-display text-xl tracking-tight leading-[1.15] flex-1">
                  "{t.q}"
                </blockquote>
                <figcaption className="mt-8 pt-6 border-t border-ink/15">
                  <p className="font-bold">{t.n}</p>
                  <p className="text-sm text-ink/70">{t.r}</p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function FAQ() {
  const faqs = [
    {
      q: "How do you charge for your services?",
      a: "Flat fees or assets-under-advisement. No commissions, no product sales, no hidden costs — ever.",
    },
    {
      q: "Do I need a minimum portfolio?",
      a: "Wealth advisory typically starts at ₹500K of investable assets. Standalone planning engagements have no minimum.",
    },
    {
      q: "Are you a fiduciary?",
      a: "Yes. As a Registered Investment Advisor, we're legally bound to act in your best interest at all times.",
    },
    {
      q: "Will I work with one advisor or a team?",
      a: "A dedicated senior advisor, supported by planning, tax and investment specialists.",
    },
    {
      q: "How does onboarding work?",
      a: "A complimentary call, then discovery, plan design and implementation — the first 90 days are about getting to know each other.",
    },
  ];
  return (
    <section className="py-12 sm:py-20 md:py-28">
      <div className="container-x grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <p className="eyebrow text-brand-blue">FAQ</p>
          <h2 className="mt-6 font-display text-5xl md:text-6xl tracking-[-0.04em] leading-[0.95]">
            Frequently asked <br /> questions.
          </h2>
          <p className="mt-6 text-ink/70">
            Still curious?{" "}
            <Link
              to="/contact"
              className="underline underline-offset-4 font-semibold"
            >
              Send us a note.
            </Link>
          </p>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group border-b-2 border-ink/10 py-6 first:border-t-2"
            >
              <summary className="flex justify-between items-center cursor-pointer list-none gap-6 transition-colors duration-300 hover:opacity-70">
                <span className="font-display text-lg sm:text-xl md:text-2xl tracking-tight transition-colors duration-300">
                  {f.q}
                </span>
                <span className="grid place-items-center h-10 w-10 rounded-full bg-ink text-paper shrink-0 transition-transform duration-300 group-open:rotate-45">
                  <Plus className="h-4 w-4 transition-transform duration-300" />
                </span>
              </summary>
              <p className="mt-4 text-ink/70 max-w-2xl leading-relaxed animate-in fade-in duration-300">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FINAL CTA ---------------- */
function FinalCTA() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="container-x">
        <div className="bg-lime rounded-[2.5rem] p-10 md:p-16 border-2 border-ink relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow text-paper/70 text-xs sm:text-sm">
                Ready when you are
              </p>
              <h2 className="mt-4 sm:mt-6 font-display text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[-0.045em] leading-[0.9]">
                Let's make your <br />
                money <span className="italic text-white">work harder.</span>
              </h2>
              <p className="mt-6 sm:mt-8 max-w-lg text-sm sm:text-base text-paper">
                A 45-minute conversation with a senior advisor. Honest, useful,
                and entirely free.
              </p>
              <div className="mt-6 sm:mt-8 flex flex-wrap gap-3">
                <Link
                  to="/book"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#081B33] px-4 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-black/20 transition-all duration-300 ease-out hover:bg-[#0A2342] hover:shadow-xl hover:shadow-black/30 hover:scale-105 active:scale-95"
                >
                  Book a free call
                  <ArrowUpRight className="h-3.5 sm:h-4 w-3.5 sm:w-4 transition-all duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
                </Link>

                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent px-4 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-semibold text-white transition-all duration-300 ease-out hover:border-white hover:bg-white/10 hover:scale-105 active:scale-95"
                >
                  See all services
                  <ArrowRight className="h-3.5 sm:h-4 w-3.5 sm:w-4 transition-all duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              <ul className="mt-6 sm:mt-10 flex flex-wrap gap-x-4 sm:gap-x-8 gap-y-2 sm:gap-y-3 text-xs sm:text-sm font-semibold text-paper">
                {["No obligation", "Fiduciary, always", "Flat fees"].map(
                  (b) => (
                    <li key={b} className="flex items-center gap-2">
                      <Check className="h-3.5 sm:h-4 w-3.5 sm:w-4" /> {b}
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl sm:rounded-[2rem] overflow-hidden aspect-square border-2 border-ink">
                <img
                  src={womanPhone}
                  alt="Smiling client"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
