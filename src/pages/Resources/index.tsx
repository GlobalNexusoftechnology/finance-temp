import { ArrowUpRight, Search } from "lucide-react";

import { Reveal, Stagger, StaggerItem } from "../../components/site/Reveal";
import growthImg from "../../assets/growth.jpg";
import {useState } from "react";
import { Link } from "react-router-dom";

const categories = ["All", "Investment", "Tax", "Planning", "Retirement"];

const articles = [
  {
    tag: "Investment",
    title: "Why time in the market still beats timing it",
    read: "6 min",
    date: "May 2026",
  },
  {
    tag: "Tax",
    title: "Seven tax moves to make before December 31st",
    read: "8 min",
    date: "Apr 2026",
  },
  {
    tag: "Retirement",
    title: "Designing the income stream of your second act",
    read: "11 min",
    date: "Mar 2026",
  },
  {
    tag: "Planning",
    title: "The financial plan as a living document",
    read: "5 min",
    date: "Mar 2026",
  },
  {
    tag: "Investment",
    title: "Concentrated stock: when to hold, when to diversify",
    read: "9 min",
    date: "Feb 2026",
  },
  { tag: "Tax", title: "Roth conversions in a low-income year", read: "7 min", date: "Jan 2026" },
];

export default function Resources() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const filtered = articles.filter(
    (a) => (cat === "All" || a.tag === cat) && a.title.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <section className="pt-20 sm:pt-32 md:pt-40 pb-12 sm:pb-16 bg-cream">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-xs sm:text-sm">Insights</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 sm:mt-8 font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.98] max-w-4xl">
              Thinking <span className="font-serif-italic text-gold">worth</span> your time.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 bg-cream">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6 border-y border-border py-4 sm:py-5">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={[
                    "rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300",
                    cat === c
                      ? "bg-[#081B33] text-white shadow-md"
                      : "text-slate-500 hover:text-[#081B33] hover:bg-slate-100",
                  ].join(" ")}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 border-b border-border focus-within:border-navy">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search insights"
                className="bg-transparent py-2 outline-none text-sm"
              />
            </div>
          </div>

          <Stagger key={`${cat}-${q}`} className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a) => (
              <StaggerItem key={`${a.tag}-${a.title}`}>
                <article className="group rounded-3xl overflow-hidden border border-border h-full flex flex-col bg-background">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={growthImg}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <p className="eyebrow text-[10px] text-gold">{a.tag}</p>
                    <h3 className="mt-4 font-display text-xl leading-snug tracking-tight flex-1">
                      {a.title}
                    </h3>
                    <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {a.date} · {a.read}
                      </span>
                      <ArrowUpRight className="h-4 w-4 group-hover:text-gold transition-colors" />
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          {filtered.length === 0 && (
            <p className="text-center py-20 text-muted-foreground">
              No insights match that search.
            </p>
          )}
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-x text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl tracking-tight">
            Get our <span className="font-serif-italic text-gold">monthly letter.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            A single, careful email each month. No tracking, no fluff.
          </p>
          <Link to="/contact" className="btn-primary mt-8">
            Subscribe
          </Link>
        </div>
      </section>
    </>
  );
}
