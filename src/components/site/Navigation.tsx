import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ashfordLogo from "../../assets/logo.jpg";

const links = [
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/resources", label: "Insights" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-4 inset-x-0 z-50">
      <div className="container-x">
        <div
          className={[
            "rounded-full border transition-all duration-300",
            scrolled
              ? "bg-white/95 backdrop-blur-xl border-black/5 shadow-[0_20px_60px_-20px_rgba(8,27,51,0.18)]"
              : "bg-white/90 backdrop-blur-lg border-black/5",
          ].join(" ")}
        >
          <div className="flex h-[60px] sm:h-[72px] items-center justify-between px-4 sm:px-5">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-4 shrink-0">
              <img
                src={ashfordLogo}
                alt="Ashford"
                className=" w-50 object-contain"
              />
              {/* // <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md border border-slate-200 overflow-hidden">
              //   <img
              //     src={ashfordLogo}
              //     alt="Ashford"
              //     className="h-10 w-10 object-contain"
              //   />
              // </div>

              // <div className="hidden sm:block">
              //   <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500 font-medium">
              //     Wealth Advisory
              //   </p>

              //   <h1 className="text-2xl font-bold tracking-tight text-[#081B33]">
              //     Ashford
              //   </h1>
              // </div> */}
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-10">
              {links.map((link) => {
                const active =
                  pathname === link.to || pathname.startsWith(`${link.to}/`);

                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={[
                      "relative text-[15px] font-medium transition-all duration-300",
                      active
                        ? "text-[#081B33]"
                        : "text-slate-500 hover:text-[#081B33]",
                    ].join(" ")}
                  >
                    {link.label}

                    {active && (
                      <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#1A4A45]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center">
              <Link
                to="/book"
                className="group inline-flex items-center gap-2 rounded-full bg-[#081B33] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#081B33]/20 transition-all duration-300 ease-out hover:bg-[#0E2748] hover:shadow-xl hover:shadow-[#081B33]/30 active:scale-95"
              >
                Book a call
                <ArrowUpRight className="h-4 w-4 transition-all duration-300 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              aria-label="Toggle Menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 transition-all duration-300 hover:border-slate-400 hover:shadow-md active:scale-95"
            >
              {open ? (
                <X className="h-5 w-5 animate-in fade-in duration-300 rotate-90" />
              ) : (
                <Menu className="h-5 w-5 animate-in fade-in duration-300" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {open && (
            <div className="border-t border-slate-100 bg-white p-4 sm:p-6 lg:hidden animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex flex-col gap-3 sm:gap-5">
                {links.map((link, i) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-lg font-semibold text-[#081B33] transition-all duration-300 hover:text-blue-600 hover:translate-x-1 active:scale-95 animate-in fade-in slide-in-from-left duration-300"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    {link.label}
                  </Link>
                ))}

                <Link
                  to="/book"
                  className="group mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#081B33] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#081B33]/20 transition-all duration-300 hover:bg-[#0E2748] hover:shadow-xl hover:shadow-[#081B33]/30 active:scale-95"
                >
                  Book a call
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
