import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const cols = [
  {
    title: "Services",
    items: [
      ["Financial Planning", "/services/financial-planning"],
      ["Investment Advisory", "/services/investment-advisory"],
      ["Tax Consultancy", "/services/tax-consultancy"],
      ["Retirement Planning", "/services/retirement-planning"],
      ["Wealth Management", "/services/wealth-management"],
      ["Estate Planning", "/services/estate-planning"],
    ],
  },
  {
    title: "Firm",
    items: [
      ["About", "/about"],
      ["Pricing", "/pricing"],
      ["Insights", "/resources"],
      ["FAQ", "/faq"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Legal",
    items: [
      ["Privacy Policy", "/privacy"],
      ["Terms & Conditions", "/terms"],
      ["Disclaimer", "/disclaimer"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#081B33] text-white">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-[#1A4A45]/10 blur-[120px]" />

      <div className="container-x relative z-10 pt-24 pb-10">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Left Side */}
          <div className="lg:col-span-5">
            <p className="text-[#C8A96B] text-xs font-semibold tracking-[0.3em] uppercase">
              ASHFORD WEALTH
            </p>

            <h2 className="mt-6 text-5xl md:text-7xl font-bold leading-[0.9] tracking-tight">
              Building wealth.
              <br />
              Preserving legacy.
            </h2>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
              Independent financial planning and wealth advisory for professionals, founders,
              executives and families seeking long-term financial clarity.
            </p>

            <Link
              to="/book"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#1A4A45] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#23645C] hover:shadow-lg hover:shadow-[#1A4A45]/20"
            >
              Book a Free Consultation
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            {/* Contact */}
            <div className="mt-14 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">Office</p>

                <div className="mt-3 text-sm leading-relaxed text-white/75">
                  <p>Senapati Bapat Marg</p>
                  <p>Lower Parel</p>
                  <p>Mumbai, Maharashtra 400013</p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">Contact</p>

                <div className="mt-3 space-y-2 text-sm text-white/75">
                  <p>+91 98765 43210</p>
                  <p>ashfordwealth@gmail.com</p>
                  <p className="pt-1 text-white/50">Mon–Fri · 9:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="lg:col-span-7 grid gap-10 sm:grid-cols-3">
            {cols.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
                  {col.title}
                </p>

                <ul className="mt-6 space-y-4">
                  {col.items.map(([label, to]) => (
                    <li key={to}>
                      <Link
                        to={to}
                        className="group inline-flex items-center text-sm text-white/75 transition-all duration-300 hover:text-white"
                      >
                        <span className="mr-2 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                          →
                        </span>

                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Statement */}
        <div className="mt-20 border-t border-white/10 pt-8">
          <p className="text-center text-sm text-white/40 tracking-wide">
            Trusted by professionals, entrepreneurs and families seeking thoughtful financial
            guidance and long-term wealth creation.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row text-sm text-white/40">
          <p>© {new Date().getFullYear()} Ashford Wealth. All rights reserved.</p>

          <p className="uppercase tracking-wider">Designed & Managed by Giga Nexus Technology</p>
        </div>        
      </div>
    </footer>
  );
};
