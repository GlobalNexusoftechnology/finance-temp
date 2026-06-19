
import { ChevronDown } from "lucide-react";
import { Reveal } from "../../components/site/Reveal";
import { Link } from "react-router-dom";

const groups = [
  {
    title: "About the firm",
    items: [
      ["Are you a fiduciary?", "Yes. Every advisor at Ashford & Vale is legally and ethically bound to act in your best interest at all times."],
      ["How long has the firm been around?", "We were founded in 2007 and have advised privately ever since — through three market cycles."],
      ["Are you independent?", "Fully. We are employee-owned, with no parent bank, brokerage or insurance affiliation."],
    ],
  },
  {
    title: "Pricing & engagement",
    items: [
      ["How do you charge?", "Flat fees or assets-under-advisement. No commissions, no product sales, no hidden costs."],
      ["Is there a minimum?", "Wealth advisory typically begins at $500K of investable assets. Standalone planning has no minimum."],
      ["Can I cancel anytime?", "Always. There are no lock-ins, no notice periods, no penalties — ever."],
    ],
  },
  {
    title: "Working together",
    items: [
      ["Will I have one advisor or a team?", "A dedicated senior advisor, backed by a planning, tax and investment team."],
      ["How often will we meet?", "Quarterly reviews are standard. Many clients want more touchpoints in year one; we adapt."],
      ["Do you work with my CPA and attorney?", "Yes — collaboration is the norm. We can also introduce trusted partners."],
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <section className="pt-20 sm:pt-32 md:pt-40 pb-16 sm:pb-20 bg-cream">
        <div className="container-x">
          <Reveal><p className="eyebrow text-xs sm:text-sm">FAQ</p></Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 sm:mt-8 font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.98]">
              Questions, <span className="font-serif-italic text-gold">answered.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 sm:pb-28 bg-cream">
        <div className="container-x grid lg:grid-cols-12 gap-8 sm:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-32 self-start space-y-2">
            {groups.map((g) => (
              <a key={g.title} href={`#${g.title}`} className="block text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors duration-300">
                {g.title}
              </a>
            ))}
            <Link to="/contact" className="mt-6 link-gold text-xs sm:text-sm inline-flex transition-colors duration-300 hover:opacity-70">Still need help?</Link>
          </div>

          <div className="lg:col-span-8 space-y-16">
            {groups.map((g) => (
              <div key={g.title} id={g.title}>
                <h2 className="font-display text-2xl md:text-3xl tracking-tight">{g.title}</h2>
                <div className="mt-6 divide-y divide-border border-y border-border">
                  {g.items.map(([q, a], i) => (
                    <details key={q} className="group py-6" open={i === 0}>
                      <summary className="flex justify-between cursor-pointer list-none">
                        <span className="font-display text-lg tracking-tight pr-6">{q}</span>
                        <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="mt-3 text-muted-foreground max-w-2xl">{a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
