import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, ShieldCheck, Clock, Award, Sparkles, MessageCircle, Smartphone } from "lucide-react";
import { SERVICES, WHY_US, PHONES, TESTIMONIALS } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PixelFix — Fast Mobile Phone Repairs, New & Pre-owned Phones" },
      { name: "description", content: "Cracked screen? Bad battery? Book a 30-minute repair with certified technicians, or shop new and pre-owned phones with warranty." },
      { property: "og:title", content: "PixelFix — Mobile Repair Experts" },
      { property: "og:description", content: "Fast. Reliable. Trusted Mobile Repairs." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(124,58,237,0.12),transparent_70%),radial-gradient(40%_40%_at_90%_30%,rgba(26,115,232,0.12),transparent_70%)]" />
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 pt-16 pb-20 lg:grid-cols-2 lg:items-center lg:px-8 lg:pt-24 lg:pb-28">
          <div data-aos="fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-card">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--antigravity-teal)]" />
              Walk-ins welcome · Open today till 7pm
            </span>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Fast. Reliable.{" "}
              <span className="text-gradient-antigravity">Trusted Mobile Repairs.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
              Expert phone repairs, new & pre-owned phones, and accessories — all under one roof, with a 12-month warranty.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full bg-primary px-6 text-primary-foreground hover:bg-[var(--google-blue-dark)]">
                <Link to="/booking">Book a Repair <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-[var(--antigravity-purple)] px-6 text-[var(--antigravity-purple)] hover:bg-[var(--antigravity-purple)]/10 hover:text-[var(--antigravity-purple)]">
                <Link to="/shop">Shop Now</Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2">
                {["#1A73E8","#7C3AED","#EC4899","#14B8A6"].map((c) => (
                  <span key={c} className="h-8 w-8 rounded-full border-2 border-card" style={{ background: c }} />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 text-foreground">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-[var(--google-yellow)] text-[var(--google-yellow)]" />)}
                  <span className="ml-1 font-semibold">4.9</span>
                </div>
                <p className="text-xs text-muted-foreground">Loved by 5,000+ customers</p>
              </div>
            </div>
          </div>

          <div className="relative h-[420px] lg:h-[520px]" data-aos="zoom-in" data-aos-delay="150">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-antigravity opacity-30 blur-3xl" />
            <div className="absolute left-1/2 top-1/2 h-[420px] w-[220px] -translate-x-1/2 -translate-y-1/2 animate-float-soft rounded-[44px] bg-gradient-to-br from-[#1A73E8] via-[#7C3AED] to-[#EC4899] p-1 shadow-elevated">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-[40px] bg-card text-center">
                <Smartphone className="h-16 w-16 text-[var(--antigravity-purple)]" />
                <p className="mt-4 text-sm font-semibold">Diagnostics in progress…</p>
                <p className="mt-1 text-xs text-muted-foreground">All systems nominal</p>
              </div>
            </div>
            {[
              { Icon: ShieldCheck, c: "var(--google-blue)",      pos: "top-[10%] left-[8%]",     d: 100 },
              { Icon: Clock,       c: "var(--antigravity-pink)", pos: "top-[20%] right-[6%]",    d: 200 },
              { Icon: Award,       c: "var(--antigravity-teal)", pos: "bottom-[16%] left-[4%]",  d: 300 },
              { Icon: Sparkles,    c: "var(--google-yellow)",    pos: "bottom-[8%] right-[10%]", d: 400 },
            ].map((b, i) => (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={b.d}
                className={`absolute grid h-14 w-14 place-items-center rounded-2xl bg-card shadow-elevated animate-float-soft ${b.pos}`}
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <b.Icon className="h-6 w-6" style={{ color: b.c }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section data-aos="fade-down" className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4 lg:px-8">
          {[
            { Icon: ShieldCheck, label: "Certified Technicians" },
            { Icon: Award, label: "12-Month Warranty" },
            { Icon: Clock, label: "30-Min Express" },
            { Icon: Sparkles, label: "Genuine Parts" },
          ].map((b, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <b.Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold">{b.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div data-aos="fade-up">
            <p className="text-sm font-medium text-[var(--antigravity-purple)]">What we do</p>
            <h2 className="heading-underline mt-2 text-3xl font-bold md:text-4xl">Our Repair Services</h2>
          </div>
          <Link to="/services" className="text-sm font-semibold text-primary hover:underline">View all services →</Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-elevated"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-antigravity text-white">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
                <span className="font-semibold text-foreground">{s.price}</span>
                <Link to="/services" className="font-medium text-primary group-hover:underline">Learn more →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[var(--surface-gray)]">
        <div className="mx-auto max-w-[1280px] px-4 py-20 lg:px-8">
          <div className="text-center" data-aos="fade-up">
            <h2 className="heading-underline text-3xl font-bold md:text-4xl">Why Choose PixelFix</h2>
            <p className="mx-auto mt-6 max-w-xl text-muted-foreground">Built on craftsmanship, transparency, and parts you can trust.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((w, i) => (
              <div
                key={w.title}
                data-aos="zoom-in"
                data-aos-delay={i * 100}
                className="rounded-2xl bg-card p-6 text-center shadow-card"
              >
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: w.color }}>
                  <w.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-base font-bold">{w.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PHONES */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 lg:px-8">
        <div className="flex items-end justify-between" data-aos="fade-right">
          <div>
            <p className="text-sm font-medium text-[var(--antigravity-pink)]">In stock now</p>
            <h2 className="heading-underline mt-2 text-3xl font-bold md:text-4xl">Featured Smartphones</h2>
          </div>
          <Link to="/shop" className="hidden text-sm font-semibold text-primary hover:underline md:block">Shop all →</Link>
        </div>
        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {PHONES.slice(0, 6).map((p, i) => (
            <article
              key={p.id}
              data-aos="fade-right"
              data-aos-delay={i * 80}
              className="min-w-[260px] snap-start rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-1 hover:shadow-elevated lg:min-w-0"
            >
              <div className={`relative grid h-44 place-items-center rounded-xl bg-gradient-to-br ${p.hue}`}>
                <Smartphone className="h-20 w-20 text-white/90" />
                <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${p.condition === "New" ? "bg-card text-[var(--success)]" : "bg-card text-[var(--antigravity-purple)]"}`}>
                  {p.condition}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{p.brand}</p>
                <h3 className="text-base font-bold">{p.model}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg font-bold">${p.price}</span>
                  <Link to="/shop" className="text-sm font-semibold text-primary hover:underline">View →</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[var(--surface-gray)]">
        <div className="mx-auto max-w-[1280px] px-4 py-20 lg:px-8">
          <div className="text-center" data-aos="fade-left">
            <h2 className="heading-underline text-3xl font-bold md:text-4xl">What Customers Say</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <figure
                key={t.name}
                data-aos="fade-left"
                data-aos-delay={i * 120}
                className="relative rounded-2xl bg-card p-7 shadow-card"
              >
                <span className="absolute -top-4 left-6 grid h-9 w-9 place-items-center rounded-full bg-gradient-antigravity text-lg font-bold text-white">“</span>
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-[var(--google-yellow)] text-[var(--google-yellow)]" />)}
                </div>
                <blockquote className="mt-3 text-sm text-foreground/90">{t.text}</blockquote>
                <figcaption className="mt-5 text-sm font-semibold">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 lg:px-8" data-aos="zoom-in-up">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { n: "5,000+", l: "Repairs done", c: "var(--google-blue)" },
            { n: "98%",    l: "Satisfaction", c: "var(--antigravity-purple)" },
            { n: "24h",    l: "Turnaround",   c: "var(--antigravity-pink)" },
            { n: "10+",    l: "Years",        c: "var(--antigravity-teal)" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-card p-6 text-center shadow-card">
              <div className="text-4xl font-extrabold tracking-tight" style={{ color: s.c }}>{s.n}</div>
              <p className="mt-1 text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mx-auto max-w-[1280px] px-4 pb-24 lg:px-8" data-aos="flip-up">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-cta p-10 text-center text-white md:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <h2 className="relative text-3xl font-extrabold md:text-4xl">Ready to fix your phone?</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-white/85">Book online in 60 seconds or message us on WhatsApp for an instant quote.</p>
          <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="rounded-full bg-white px-6 text-primary hover:bg-white/90">
              <Link to="/booking">Book Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/60 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white">
              <a href="https://wa.me/6495550199"><MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Us</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
