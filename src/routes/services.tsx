import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { SERVICES, FAQ } from "@/data/site";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Repair Services — PixelFix" },
      { name: "description", content: "Screen, battery, water damage, logic board, camera and software repairs with a 12-month warranty." },
      { property: "og:title", content: "Repair Services — PixelFix" },
      { property: "og:description", content: "All phone repairs under one roof, warrantied for 12 months." },
    ],
  }),
  component: ServicesPage,
});

const CATS = ["All", "Repairs", "Diagnostics", "Advanced", "Software"] as const;

function ServicesPage() {
  const [cat, setCat] = useState<typeof CATS[number]>("All");
  const [open, setOpen] = useState<number | null>(0);
  const filtered = cat === "All" ? SERVICES : SERVICES.filter((s) => s.tag === cat);

  return (
    <div>
      <section className="border-b border-border bg-[var(--surface-gray)]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 lg:px-8" data-aos="fade-down">
          <nav className="flex items-center gap-1 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Services</span>
          </nav>
          <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">Our <span className="text-gradient-antigravity">Repair Services</span></h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">From cracked screens to micro-soldering, our certified team handles every fix with genuine parts and a 12-month warranty.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8">
        <div className="flex flex-wrap gap-2" data-aos="fade-up">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                cat === c
                  ? "bg-gradient-antigravity text-white shadow-card"
                  : "border border-border bg-card text-foreground hover:border-primary/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s, i) => (
            <article
              key={s.title}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className="rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-elevated"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-antigravity text-white">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
                <span className="font-semibold">{s.price}</span>
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">{s.tag}</span>
              </div>
              <Button asChild className="mt-5 w-full rounded-full bg-primary text-primary-foreground hover:bg-[var(--google-blue-dark)]">
                <Link to="/booking">Book This Repair</Link>
              </Button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--surface-gray)]">
        <div className="mx-auto max-w-3xl px-4 py-20 lg:px-8" data-aos="fade-up">
          <h2 className="heading-underline text-3xl font-bold md:text-4xl">Frequently Asked</h2>
          <div className="mt-10 space-y-3">
            {FAQ.map((f, i) => (
              <div key={f.q} data-aos="fade-up" data-aos-delay={i * 80} className="rounded-2xl border border-border bg-card shadow-card">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold"
                >
                  {f.q}
                  <ChevronDown className={`h-4 w-4 transition-transform ${open === i ? "rotate-180 text-primary" : ""}`} />
                </button>
                {open === i && <div className="border-t border-border px-5 py-4 text-sm text-muted-foreground">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
