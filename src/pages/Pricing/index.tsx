
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../../components/site/Reveal";
import { Link } from "react-router-dom";

const tiers = [
  {
    name: "Initial Consultation",
    price: "Complimentary",
    isConsultation: true,
    sub: "45-minute conversation · no obligation",
    features: [
      "Meet directly with a senior advisor",
      "Determine whether we're a good fit",
      "Receive personalized next-step recommendations",
      "No pressure, no sales pitch",
    ],
    cta: "Book a Call",
  },
  {
    name: "Financial Planning",
    price: "From $4,800",
    sub: "Comprehensive one-time engagement",
    features: [
      "Complete cash-flow & net-worth analysis",
      "Retirement, insurance & education planning",
      "Personalized implementation roadmap",
      "90-day advisor support",
    ],
    cta: "Start Planning",
    featured: true,
  },
  {
    name: "Wealth Advisory",
    price: "0.65% / year",
    sub: "Long-term partnership",
    features: [
      "Everything included in Financial Planning",
      "Portfolio management & rebalancing",
      "Tax-efficient investment strategies",
      "Quarterly reviews and ongoing support",
    ],
    cta: "Speak to an Advisor",
  },
];

const compare = [
  ["Dedicated senior advisor", true, true, true],
  ["Personal financial plan", false, true, true],
  ["Investment management", false, false, true],
  ["Tax optimization", false, true, true],
  ["Quarterly reviews", false, false, true],
  ["Estate & legacy planning", false, false, true],
];

export default function Pricing() {
  return (
    <>
      <section className="pt-20 sm:pt-32 md:pt-40 pb-16 sm:pb-20 bg-cream">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-xs sm:text-sm">Pricing</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 sm:mt-8 font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.98] max-w-4xl">
              Considered advice,{" "}
              <span className="font-serif-italic text-gold">priced honestly.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg text-muted-foreground">
              We charge transparent, flat fees — no commissions, no kickbacks, no product sales. The
              price you see is the price you pay.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 sm:pb-28 bg-cream">
        <div className="container-x">
          {/* Section Header */}
          <div className="mx-auto mb-12 sm:mb-16 max-w-3xl text-center">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[#1A4A45]">
              HOW WE WORK
            </p>

            <h2 className="mt-3 sm:mt-4 text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#081B33]">
              Advice designed around your stage of life.
            </h2>

            <p className="mt-6 text-lg text-slate-600">
              Whether you're getting started, building a plan, or managing significant wealth, we
              provide guidance tailored to your goals.
            </p>
          </div>

          <Stagger className="grid gap-5 md:grid-cols-3">
            {tiers.map((t) => (
              <StaggerItem key={t.name}>
                <div
                  className={[
                    "group flex h-full flex-col rounded-[28px] border p-6 sm:p-8 transition-all duration-300",
                    "hover:-translate-y-2 hover:shadow-2xl",
                    t.featured
                      ? "bg-gradient-to-br from-[#081B33] via-[#0B2240] to-[#102C52] text-white border-[#081B33]"
                      : "bg-white border-neutral-200 hover:border-[#081B33]/20",
                  ].join(" ")}
                >
                  {/* Badge */}
                  {t.featured && (
                    <div className="mb-5">
                      <span className="inline-flex rounded-full bg-[#1A4A45] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                        Most Popular
                      </span>
                    </div>
                  )}

                  {/* Plan */}
                  <p
                    className={[
                      "text-[11px] font-semibold uppercase tracking-[0.25em]",
                      t.featured ? "text-[#7FA39A]" : "text-[#081B33]",
                    ].join(" ")}
                  >
                    {t.name}
                  </p>

                  {/* Price */}
                  <h3
                    className={
                      t.isConsultation
                        ? "mt-5 text-3xl sm:text-4xl font-semibold tracking-tight"
                        : "mt-5 text-5xl sm:text-6xl font-semibold tracking-tight"
                    }
                  >
                    {t.price}
                  </h3>

                  {/* Subtitle */}
                  <p
                    className={[
                      "mt-3 text-sm sm:text-base leading-relaxed",
                      t.featured ? "text-white/70" : "text-slate-500",
                    ].join(" ")}
                  >
                    {t.sub}
                  </p>

                  {/* Features */}
                  <ul className="mt-8 flex-1 space-y-4">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check
                          className={[
                            "mt-1 h-4 w-4 shrink-0",
                            t.featured ? "text-[#4D8B7A]" : "text-[#081B33]",
                          ].join(" ")}
                        />

                        <span
                          className={[
                            "text-sm leading-relaxed",
                            t.featured ? "text-white/90" : "text-slate-700",
                          ].join(" ")}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    to="/book"
                    className={[
                      "group/btn mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all duration-300",
                      t.featured
                        ? "bg-[#1A4A45] text-white hover:bg-[#23645C]"
                        : "bg-[#081B33] text-white hover:bg-[#0D2444]",
                    ].join(" ")}
                  >
                    {t.cta}

                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-x">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight">
              A side-by-side look.
            </h2>
          </Reveal>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-4 font-normal text-muted-foreground text-sm">
                    What's included
                  </th>
                  {tiers.map((t) => (
                    <th key={t.name} className="py-4 font-display text-lg">
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.map((row, i) => (
                  <tr key={i} className="border-b border-border">
                    <td className="py-4 text-sm">{row[0] as string}</td>
                    {(row.slice(1) as boolean[]).map((v, j) => (
                      <td key={j} className="py-4">
                        {v ? (
                          <Check className="h-4 w-4 text-gold" />
                        ) : (
                          <span className="text-muted-foreground/40">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="container-x text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl tracking-tight">
            Need something <span className="font-serif-italic text-gold">bespoke?</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Family offices, complex estates and multi-entity structures are quoted on engagement.
            Let's talk.
          </p>
          <Link to="/contact" className="btn-primary mt-8">
            Request a custom proposal <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
