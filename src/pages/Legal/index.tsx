import { Reveal } from "../../components/site/Reveal";

export default function Legal({ title }: { title: string }) {
    
  return (
    <section className="pt-20 sm:pt-32 md:pt-40 pb-16 sm:pb-32 bg-cream">
      <div className="container-x max-w-3xl">
        <Reveal><p className="eyebrow text-xs sm:text-sm">Legal</p></Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-4 sm:mt-6 font-display text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.0]">{title}</h1>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-8 sm:mt-12 prose prose-sm sm:prose-base md:prose-lg max-w-none text-muted-foreground space-y-6 leading-relaxed">
            <p>Last updated: {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}.</p>
            <p>
              Ashford &amp; Vale ("we", "our") respects your privacy. This page outlines
              the information we collect, how we use it, and the rights you have over it.
            </p>
            <h2 className="font-display text-lg sm:text-2xl text-foreground tracking-tight mt-8 sm:mt-12">Information we collect</h2>
            <p>We collect only what is necessary to advise you well — typically name, contact details, financial information you share with us, and basic usage data on this website.</p>
            <h2 className="font-display text-lg sm:text-2xl text-foreground tracking-tight mt-8 sm:mt-12">How we use it</h2>
            <p>Your information is used to deliver our advisory services, comply with regulation, and improve our work. We never sell or rent client data, ever.</p>
            <h2 className="font-display text-lg sm:text-2xl text-foreground tracking-tight mt-8 sm:mt-12">Your rights</h2>
            <p>You may request access, correction or deletion of your personal information at any time by writing to hello@ashfordvale.com.</p>
            <h2 className="font-display text-lg sm:text-2xl text-foreground tracking-tight mt-8 sm:mt-12">Contact</h2>
            <p>Questions about this policy? Email us at hello@ashfordvale.com.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}