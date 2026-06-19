import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../../components/site/Reveal";
import growthImg from "../../assets/growth.jpg";
import { Link, Route, useParams } from "react-router-dom";
import { services } from "../Services";

const benefits = [
  "A senior advisor as a single point of contact",
  "Quarterly strategy reviews and an annual deep planning sprint",
  "Tax-aware decisions baked into every recommendation",
  "Transparent flat-fee pricing — no commissions, ever",
  "Secure digital vault and concierge document handling",
];

const process = [
  [
    "Discovery",
    "A confidential 45-minute conversation about your life, not your assets.",
  ],
  [
    "Design",
    "We model scenarios, stress-test assumptions and draft a plan worth keeping.",
  ],
  [
    "Decide",
    "We present, you question. The plan only ships when it feels obviously right.",
  ],
  [
    "Deliver",
    "Implementation, monitoring, quarterly reviews — quietly, in the background.",
  ],
];

const faqs = [
  {
    q: "How long is a typical engagement?",
    a: "Most clients stay with us for life — but you're free to leave at any time, no notice or penalty.",
  },
  {
    q: "Do you work alongside my existing advisors?",
    a: "Always. We collaborate with your CPA, attorney and bankers — or introduce trusted partners.",
  },
  {
    q: "Can we start with just one service?",
    a: "Yes. Many clients begin with a single engagement and expand as trust is built.",
  },
];

export default function ServiceDetails() {
  const { slug } = useParams();
  const svc = services.find((service) => service.slug === slug);
  if (!svc) {
    return <div>Service not found</div>;
  }
  const Icon = svc.icon;
  return (
    <>
      <section className="pt-20 sm:pt-32 md:pt-40 pb-16 sm:pb-24 bg-cream">
        <div className="container-x">
          <Link
            to="/services"
            className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            ← All services
          </Link>
          <div className="mt-6 sm:mt-8 grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="h-12 sm:h-14 w-12 sm:w-14 rounded-full bg-navy text-cream grid place-items-center">
                  <Icon className="h-5 sm:h-6 w-5 sm:w-6" />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-6 sm:mt-8 font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.98]">
                  {svc.title.split(" ")[0]} <br />
                  <span className="font-serif-italic text-gold">
                    {svc.title.split(" ").slice(1).join(" ")}.
                  </span>
                </h1>
              </Reveal>
            </div>
            <Reveal delay={0.2} className="lg:col-span-4">
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {svc.overview}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden aspect-[5/4]">
              <img
                src={growthImg}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">Benefits</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
                What you actually{" "}
                <span className="font-serif-italic text-gold">get.</span>
              </h2>
            </Reveal>
            <Stagger className="mt-10 space-y-4">
              {benefits.map((b) => (
                <StaggerItem key={b}>
                  <div className="flex gap-4 items-start py-3 border-b border-border">
                    <span className="grid place-items-center h-6 w-6 rounded-full bg-gold text-navy-deep shrink-0 mt-0.5">
                      <Check className="h-3 w-3" />
                    </span>
                    <p className="text-foreground">{b}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Process</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-4xl md:text-5xl tracking-tight">
              How we work, in four chapters.
            </h2>
          </Reveal>
          <Stagger className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map(([t, d], i) => (
              <StaggerItem key={t}>
                <div className="bg-background rounded-3xl p-8 border border-border h-full">
                  <span className="font-serif-italic text-2xl text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-10 font-display text-2xl tracking-tight">
                    {t}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {d}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow">FAQ</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-3xl md:text-4xl tracking-tight">
                Common{" "}
                <span className="font-serif-italic text-gold">questions.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8 divide-y divide-border border-y border-border">
            {faqs.map((f, i) => (
              <details key={f.q} className="group py-6" open={i === 0}>
                <summary className="flex justify-between cursor-pointer list-none">
                  <span className="font-display text-xl tracking-tight pr-6">
                    {f.q}
                  </span>
                  <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-4 text-muted-foreground max-w-2xl">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[40px] bg-[#081B33] px-8 py-16 md:px-16 md:py-20">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-[#1A4A45]/20 blur-3xl" />

            <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              {/* Content */}
              <div className="max-w-4xl">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#7FA39A]">
                  NEXT STEP
                </p>

                <h2 className="text-4xl font-bold leading-tight text-white md:text-6xl">
                  Let's see if{" "}
                  <span className="bg-gradient-to-r from-[#4D8B7A] to-[#8CC7B5] bg-clip-text italic text-transparent">
                    {svc.title.toLowerCase()}
                  </span>{" "}
                  is right for you.
                </h2>

                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
                  Get clear answers, practical guidance, and a personalized
                  strategy tailored to your financial goals.
                </p>
              </div>

              {/* CTA */}
              <div className="shrink-0">
                <Link
                  to="/book"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#1A4A45] px-8 py-4 text-base font-semibold text-white transition-all duration-300 ease-out hover:bg-[#215A53] hover:shadow-lg hover:shadow-[#1A4A45]/30 hover:scale-105 active:scale-95"
                >
                  Book consultation
                  <ArrowUpRight className="h-5 w-5 transition-all duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
