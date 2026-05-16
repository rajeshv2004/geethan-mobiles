import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Smartphone, SlidersHorizontal } from "lucide-react";
import { PHONES } from "@/data/site";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Phones — New & Pre-owned | PixelFix" },
      { name: "description", content: "Browse new and pre-owned iPhones, Galaxy, Pixel and more. Warranty included on every device." },
      { property: "og:title", content: "Shop Phones — PixelFix" },
      { property: "og:description", content: "New & pre-owned smartphones with warranty." },
    ],
  }),
  component: ShopPage,
});

const TABS = ["All", "New", "Pre-owned"] as const;
const BRANDS = ["Apple", "Samsung", "Google", "OnePlus", "Xiaomi"] as const;
const STORAGES = ["128GB", "256GB", "512GB"] as const;

function ShopPage() {
  const [tab, setTab] = useState<typeof TABS[number]>("All");
  const [brands, setBrands] = useState<string[]>([]);
  const [storages, setStorages] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(2000);

  const toggle = (arr: string[], v: string, set: (a: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const filtered = useMemo(() =>
    PHONES.filter((p) =>
      (tab === "All" || p.condition === tab) &&
      (brands.length === 0 || brands.includes(p.brand)) &&
      (storages.length === 0 || storages.includes(p.storage)) &&
      p.price <= maxPrice
    ),
    [tab, brands, storages, maxPrice]
  );

  return (
    <div>
      <section className="border-b border-border bg-[var(--surface-gray)]">
        <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8" data-aos="fade-down">
          <h1 className="text-4xl font-extrabold md:text-5xl">Shop <span className="text-gradient-antigravity">Smartphones</span></h1>
          <p className="mt-3 text-muted-foreground">Hand-tested devices, warrantied and ready to go.</p>
          <div className="mt-6 inline-flex rounded-full border border-border bg-card p-1" data-aos="fade-up">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  tab === t ? "bg-gradient-antigravity text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "All" ? "All" : t === "New" ? "New Phones" : "Secondhand"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-8 px-4 py-12 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="rounded-2xl border border-border bg-card p-5 shadow-card lg:sticky lg:top-24 lg:h-fit" data-aos="fade-right">
          <h3 className="flex items-center gap-2 text-sm font-bold"><SlidersHorizontal className="h-4 w-4 text-primary" /> Filters</h3>

          <div className="mt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Brand</h4>
            <div className="mt-3 space-y-2">
              {BRANDS.map((b) => (
                <label key={b} className="flex cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" checked={brands.includes(b)} onChange={() => toggle(brands, b, setBrands)} className="h-4 w-4 rounded border-border text-primary focus:ring-primary" />
                  {b}
                </label>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Storage</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {STORAGES.map((s) => (
                <button key={s} onClick={() => toggle(storages, s, setStorages)} className={`rounded-full px-3 py-1 text-xs font-medium ${storages.includes(s) ? "bg-primary text-primary-foreground" : "border border-border bg-card text-foreground"}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Max price: <span className="text-foreground">${maxPrice}</span></h4>
            <input type="range" min={200} max={2000} step={50} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="mt-3 w-full accent-[var(--antigravity-purple)]" />
          </div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center" data-aos="zoom-in">
              <Smartphone className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-bold">No products found</h3>
              <p className="mt-1 text-sm text-muted-foreground">Try widening your filters.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p, i) => (
                <article key={p.id} data-aos="fade-up" data-aos-delay={i * 60} className="rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-1 hover:shadow-elevated">
                  <div className={`relative grid h-44 place-items-center rounded-xl bg-gradient-to-br ${p.hue}`}>
                    <Smartphone className="h-20 w-20 text-white/90" />
                    <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${p.condition === "New" ? "bg-card text-[var(--success)]" : "bg-card text-[var(--antigravity-purple)]"}`}>{p.condition}</span>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{p.brand} · {p.storage}</p>
                    <h3 className="text-base font-bold">{p.model}</h3>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-lg font-bold">${p.price}</span>
                      <Button asChild size="sm" className="rounded-full bg-primary text-primary-foreground hover:bg-[var(--google-blue-dark)]"><Link to="/contact">Enquire</Link></Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-10 flex items-center justify-center gap-2">
            {[1, 2, 3].map((n) => (
              <button key={n} className={`h-9 w-9 rounded-full text-sm font-semibold ${n === 1 ? "bg-gradient-antigravity text-white" : "border border-border bg-card text-foreground hover:border-primary"}`}>{n}</button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
