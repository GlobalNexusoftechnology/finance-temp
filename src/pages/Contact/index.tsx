
import { useState } from "react";
import { ArrowUpRight, Mail, Phone, MapPin, Clock, Check } from "lucide-react";
import { Reveal } from "../../components/site/Reveal";


export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="pt-20 sm:pt-32 md:pt-40 pb-16 sm:pb-20 bg-cream">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-xs sm:text-sm">Contact</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 sm:mt-8 font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.98]">
                We'd love to <br />
                <span className="font-serif-italic text-gold">hear from you.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 sm:mt-8 max-w-lg text-sm sm:text-base text-muted-foreground leading-relaxed">
                Every message reaches a senior advisor. We respond within one business day — usually
                faster.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5 space-y-6">
            {[
              [Mail, "ashforde@gmail.com", "Email"],
              [Phone, "+91 8877665544", "Direct line"],
              [
                MapPin,
                "XRXG+9R9, Senapati Bapat Marg, Lower Parel, Mumbai, Maharashtra 400013",
                "Office",
              ],
              [Clock, "Monday – Friday · 9:00 – 18:00 ET", "Hours"],
            ].map(([Ic, t, label]) => {
              const Icon = Ic as typeof Mail;
              return (
                <div
                  key={label as string}
                  className="flex gap-4 items-start py-4 border-b border-border"
                >
                  <span className="grid place-items-center h-10 w-10 rounded-full border border-border">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="eyebrow text-[10px]">{label as string}</p>
                    <p className="mt-2">{t as string}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="pb-16 sm:pb-28 bg-cream">
        <div className="container-x grid lg:grid-cols-12 gap-8 sm:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="bg-background rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 border border-border">
              {sent ? (
                <div className="py-12 sm:py-16 text-center">
                  <div className="mx-auto h-12 sm:h-14 w-12 sm:w-14 rounded-full bg-gold text-navy grid place-items-center">
                    <Check className="h-5 sm:h-6 w-5 sm:w-6" />
                  </div>
                  <h2 className="mt-4 sm:mt-6 font-display text-xl sm:text-2xl">Message sent.</h2>
                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
                    We'll be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="grid sm:grid-cols-2 gap-4 sm:gap-5"
                >
                  <Field label="Name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Phone" name="phone" />
                  <Field label="Subject" name="subject" />
                  <div className="sm:col-span-2">
                    <label className="text-xs uppercase tracking-widest text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      className="mt-2 w-full bg-transparent border-b border-border py-3 outline-none focus:border-navy focus:transition-colors focus:duration-300 resize-none"
                    />
                  </div>
                  <div className="sm:col-span-2 mt-4">
                    <button className="btn-primary w-full sm:w-auto">
                      Send message <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-5">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/5] surface-navy grain-overlay relative">
              <iframe
                title="Office Location"
                src="https://maps.google.com/maps?q=XRXG%2B9R9%20Senapati%20Bapat%20Marg%20Lower%20Parel%20Mumbai&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 h-full w-full opacity-90"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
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
