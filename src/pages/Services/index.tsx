import {
  ArrowUpRight,
  Compass,
  ChartLine,
  Scale,
  PiggyBank,
  TrendingUp,
  Landmark,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../../components/site/Reveal";
import { Link } from "react-router-dom";


export const services = [
  {
    slug: "financial-planning",
    title: "Financial Planning",
    icon: Compass,
    color: "bg-[#F6F2EA]",
    blurb:
      "Holistic strategies aligned with your life — built to evolve as you do.",
    overview:
      "A complete picture of cash flow, debt, insurance, education, philanthropy and lifestyle — woven into one living plan.",
  },
  {
    slug: "investment-advisory",
    title: "Investment Advisory",
    icon: ChartLine,
    color: "bg-[#EDF5FF]",
    blurb:
      "Globally diversified portfolios calibrated to your goals and risk.",
    overview:
      "Institutional-grade portfolio construction, calibrated to your time horizon, tax position and conviction.",
  },
  {
    slug: "tax-consultancy",
    title: "Tax Consultancy",
    icon: Scale,
    color: "bg-[#F0F8F3]",
    blurb:
      "Sophisticated, fully-legal tax optimization across income and assets.",
    overview:
      "Proactive year-round tax modeling, harvest planning, entity structuring and filing — all under one roof.",
  },
  {
    slug: "retirement-planning",
    title: "Retirement Planning",
    icon: PiggyBank,
    color: "bg-[#FFF4E8]",
    blurb:
      "Design a retirement that funds the life you actually want to live.",
    overview:
      "Income design, withdrawal sequencing, healthcare and lifestyle modeling for a retirement that doesn't worry.",
  },
  {
    slug: "wealth-management",
    title: "Wealth Management",
    icon: TrendingUp,
    color: "bg-[#F4F0FF]",
    blurb:
      "Unified oversight of every account, asset and obligation.",
    overview:
      "A single quarterback for every financial relationship — banking, lending, investing, insurance and beyond.",
  },
  {
    slug: "estate-planning",
    title: "Estate Planning",
    icon: Landmark,
    color: "bg-[#EEF7F7]",
    blurb:
      "Transfer wealth and values with structure, dignity and intention.",
    overview:
      "Trusts, gifting, philanthropy and legacy — designed in partnership with your attorneys and your family.",
  },
];


export default function Services() {
  return (
    <>
      <section className="pt-20 sm:pt-32 md:pt-40 pb-16 sm:pb-20 bg-cream">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-xs sm:text-sm">Services</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 sm:mt-8 font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.98] max-w-4xl">
              One firm for every{" "}
              <span className="font-serif-italic text-gold">
                financial chapter.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 sm:mt-8 text-base sm:text-lg text-muted-foreground max-w-2xl">
              From your first plan to your final estate — every discipline,
              every decision, considered together.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 sm:pb-28 bg-cream">
        <div className="container-x">
          <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl sm:rounded-3xl overflow-hidden">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <StaggerItem key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className={`${s.color} block-card group block h-full transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl active:scale-95`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="h-12 w-12 rounded-full border border-border grid place-items-center group-hover:bg-navy group-hover:border-navy group-hover:text-cream transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-gold group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="mt-16 font-display text-2xl tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {s.blurb}
                    </p>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
    </>
  );
}
