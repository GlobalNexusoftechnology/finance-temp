import { useState } from "react";
import { ArrowUpRight, Check, Calendar, Shield, Clock } from "lucide-react";
import { Reveal } from "../../components/site/Reveal";
import { services } from "../Services";


export default function Book() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="pt-20 sm:pt-32 md:pt-40 pb-24 sm:pb-32 bg-cream min-h-screen">
      <div className="container-x grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Reveal><p className="eyebrow text-xs sm:text-sm">Book consultation</p></Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 sm:mt-8 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.0]">
              A conversation, <br />
              <span className="font-serif-italic text-gold">not a sales call.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 sm:mt-8 text-sm sm:text-base text-muted-foreground leading-relaxed">
              45 minutes with a senior advisor. Honest, useful, and entirely
              without obligation. You'll leave with at least one idea worth
              acting on — whether or not we work together.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 sm:mt-12 space-y-4 text-xs sm:text-sm">
              {[
                [Clock, "45 minutes by phone or video"],
                [Shield, "Confidential — no information shared"],
                [Calendar, "Usually scheduled within 48 hours"],
              ].map(([Ic, t]) => {
                const Icon = Ic as typeof Clock;
                return (
                  <div key={t as string} className="flex gap-3 items-center">
                    <Icon className="h-4 w-4 text-gold" />
                    <span>{t as string}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-7">
          <div className="bg-background rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 border border-border">
            {submitted ? (
              <div className="py-16 sm:py-20 text-center">
                <div className="mx-auto h-12 sm:h-14 w-12 sm:w-14 rounded-full bg-gold text-navy grid place-items-center">
                  <Check className="h-5 sm:h-6 w-5 sm:w-6" />
                </div>
                <h2 className="mt-6 sm:mt-8 font-display text-2xl sm:text-3xl tracking-tight">Thank you.</h2>
                <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
                  A senior advisor will reach out within one business day to
                  confirm your preferred time.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="grid sm:grid-cols-2 gap-4 sm:gap-5"
              >
                <Field label="Full name" name="name" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" type="tel" />
                <Field label="Preferred date" name="date" type="date" />
                <div className="sm:col-span-2">
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Service needed</label>
                  <select
                    required
                    className="mt-2 w-full bg-transparent border-b border-border py-3 outline-none focus:border-navy transition-colors duration-300"
                  >
                    <option value="">Select an area…</option>
                    {services.map((s) => (
                      <option key={s.slug}>{s.title}</option>
                    ))}
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Anything we should know?</label>
                  <textarea
                    rows={4}
                    className="mt-2 w-full bg-transparent border-b border-border py-3 outline-none focus:border-navy resize-none"
                    placeholder="A few sentences about where you are today."
                  />
                </div>
                <div className="sm:col-span-2 mt-4">
                  <button type="submit" className="btn-primary">
                    Request consultation <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <p className="mt-4 text-xs text-muted-foreground">
                    By submitting, you agree to our privacy policy. Your information stays with us — always.
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full bg-transparent border-b border-border py-3 outline-none focus:border-navy"
      />
    </div>
  );
}
