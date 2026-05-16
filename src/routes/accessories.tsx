import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ShoppingBag, Package } from "lucide-react";
import { ACCESSORIES } from "@/data/site";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/accessories")({
  head: () => ({
    meta: [
      { title: "Phone Accessories — Cases, Chargers, Cables | PixelFix" },
      { name: "description", content: "Cases, screen protectors, chargers, earphones, cables and power banks at honest prices." },
      { property: "og:title", content: "Accessories — PixelFix" },
      { property: "og:description", content: "Quality phone accessories at honest prices." },
    ],
  }),
  component: AccessoriesPage,
});

const CATS = ["All", "Cases", "Screen Protectors", "Chargers", "Earphones", "Cables", "Power Banks"] as const;

function AccessoriesPage() {
  const [cat, setCat] = useState<typeof CATS[number]>("All");
  const [maxPrice, setMaxPrice] = useState(150);

  const filtered = useMemo(
    () => ACCESSORIES.filter((a) => (cat === "All" || a.cat === cat) && a.price <= maxPrice),
    [cat, maxPrice]
  );

  return (
    <div>
      <section className="border-b border-border bg-[var(--surface-gray)]">
        <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8" data-aos="fade-down">
          <h1 className="text-4xl font-extrabold md:text-5xl"><span className="text-gradient-antigravity">Accessories</span> for every device</h1>
          <p className="mt-3 text-muted-foreground">Curated essentials that protect, power, and elevate your phone.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8">
        <div className="flex flex-wrap items-center gap-2" data-aos="fade-up">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                cat === c ? "bg-gradient-antigravity text-white shadow-card" : "border border-border bg-card text-foreground hover:border-primary/40"
              }`}
            >
              {c}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-3 text-sm">
            <span className="text-muted-foreground">Max ${maxPrice}</span>
            <input type="range" min={20} max={150} step={5} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-40 accent-[var(--antigravity-purple)]" />
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a, i) => (
            <article key={a.id} data-aos="fade-up" data-aos-delay={i * 70} className="rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-1 hover:shadow-elevated">
              <div className={`grid h-40 place-items-center rounded-xl bg-gradient-to-br ${a.hue}`}>
                <Package className="h-16 w-16 text-white/90" />
              </div>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{a.cat}</p>
                <h3 className="text-base font-bold">{a.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg font-bold">${a.price}</span>
                  <Button size="sm" className="rounded-full bg-primary text-primary-foreground hover:bg-[var(--google-blue-dark)]">
                    <ShoppingBag className="mr-1 h-4 w-4" /> Add
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
