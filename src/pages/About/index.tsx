
import { ArrowUpRight } from "lucide-react";
import teamImg from "../../assets/team.jpg";
import growthImg from "../../assets/growth.jpg";
import { Reveal, Stagger, StaggerItem } from "../../components/site/Reveal";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <section className="pt-20 sm:pt-32 md:pt-40 pb-16 sm:pb-24 bg-cream">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <Reveal><p className="eyebrow text-xs sm:text-sm">About the firm</p></Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 sm:mt-8 font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.98] tracking-tight">
                A boutique advisory <br />
                <span className="font-serif-italic text-gold">built for the long view.</span>
              </h1>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Ashford &amp; Vale was founded on a simple belief: that the best
              financial advice is quiet, considered, and entirely free of
              conflict. Two decades on, we still pick up the phone ourselves.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x">
          <div className="aspect-[21/9] w-full overflow-hidden rounded-2xl sm:rounded-3xl -mt-8 sm:-mt-10">
            <img src={teamImg} alt="Our advisory team" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="py-28 bg-background">
        <div className="container-x grid md:grid-cols-3 gap-12">
          {[
            ["Mission", "To help thoughtful individuals and families make calmer, smarter financial decisions across every season of life."],
            ["Vision", "A world where personal finance feels less like a burden and more like a creative discipline — quietly powerful."],
            ["Values", "Independence. Discretion. Patience. Honesty above optimism. Craft above scale. People above products."],
          ].map(([t, b]) => (
            <Reveal key={t}>
              <p className="eyebrow text-gold">{t}</p>
              <p className="mt-6 font-display text-2xl leading-snug tracking-tight">{b}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-28 bg-cream">
        <div className="container-x">
          <Reveal><p className="eyebrow">The journey</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-4xl md:text-5xl tracking-tight">Eighteen years, one philosophy.</h2>
          </Reveal>
          <Stagger className="mt-16 divide-y divide-border border-y border-border">
            {[
              ["2007", "Founded in Manhattan by three former private bankers."],
              ["2012", "Became a fully independent Registered Investment Advisor."],
              ["2016", "Crossed $1B in assets under advisement."],
              ["2020", "Opened a dedicated tax &amp; estate desk."],
              ["2024", "Recognized as a Barron's Distinguished Firm."],
            ].map(([y, d]) => (
              <StaggerItem key={y}>
                <div className="py-8 grid md:grid-cols-12 gap-6 items-baseline">
                  <span className="md:col-span-2 font-serif-italic text-3xl text-gold">{y}</span>
                  <p className="md:col-span-10 font-display text-xl tracking-tight" dangerouslySetInnerHTML={{__html: d}} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-28 bg-background">
        <div className="container-x grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden aspect-[5/4]">
              <img src={growthImg} alt="" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          <div className="lg:col-span-6">
            <Reveal><p className="eyebrow">Why clients choose us</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl md:text-5xl leading-[1.05] tracking-tight">
                Because the work <span className="font-serif-italic text-gold">speaks quietly,</span> and lasts.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-muted-foreground max-w-lg leading-relaxed">
                The average Ashford client has been with us for nine years.
                That isn't a stat we engineered — it's the natural outcome of
                doing careful work for people we genuinely like.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link to="/book" className="btn-primary mt-10">
                Start a conversation <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
