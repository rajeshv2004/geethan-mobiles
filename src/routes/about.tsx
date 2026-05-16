import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Heart, Lightbulb, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About PixelFix — Our Story & Team" },
      { name: "description", content: "Meet the certified technicians behind 10+ years of trusted phone repairs." },
      { property: "og:title", content: "About — PixelFix" },
      { property: "og:description", content: "10+ years of trusted phone repairs by certified technicians." },
    ],
  }),
  component: AboutPage,
});

const TEAM = [
  { name: "Leo Tane",    role: "Founder & Master Tech", c: "from-[#1A73E8] to-[#7C3AED]", initials: "LT" },
  { name: "Mia Chen",    role: "Board-Level Specialist", c: "from-[#7C3AED] to-[#EC4899]", initials: "MC" },
  { name: "Ravi Patel",  role: "Diagnostics Lead",       c: "from-[#14B8A6] to-[#1A73E8]", initials: "RP" },
  { name: "Sara Okafor", role: "Customer Experience",    c: "from-[#EC4899] to-[#FBBC04]", initials: "SO" },
];

const VALUES = [
  { icon: ShieldCheck, title: "Integrity",  desc: "Honest quotes, transparent diagnostics, no surprise fees.", c: "var(--google-blue)" },
  { icon: Heart,       title: "Care",       desc: "Your device is treated like our own — every single time.",  c: "var(--antigravity-pink)" },
  { icon: Lightbulb,   title: "Mastery",    desc: "Continual training in the latest devices and techniques.",  c: "var(--antigravity-purple)" },
  { icon: Users,       title: "Community",  desc: "Locally owned and committed to the people we serve.",       c: "var(--antigravity-teal)" },
];

function AboutPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-[1280px] gap-10 px-4 py-20 lg:grid-cols-2 lg:items-center lg:px-8">
        <div data-aos="fade-right">
          <p className="text-sm font-medium text-[var(--antigravity-purple)]">Our story</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">A small repair bench, a <span className="text-gradient-antigravity">big obsession</span> with quality.</h1>
          <p className="mt-5 text-muted-foreground">
            PixelFix started in 2014 as a single workbench in a back alley. A decade later we've completed
            over 5,000 repairs, refurbished thousands of devices, and earned the trust of customers across the city.
          </p>
          <p className="mt-4 text-muted-foreground">
            We believe phones are personal — they hold your photos, your messages, your work. That's why we treat
            every device with care, use genuine parts, and back every fix with a 12-month warranty.
          </p>
        </div>
        <div className="relative h-[400px]" data-aos="zoom-in" data-aos-delay="150">
          <div className="absolute inset-0 rounded-3xl bg-gradient-antigravity opacity-20 blur-3xl" />
          <div className="relative grid h-full grid-cols-2 gap-4">
            {[
              { n: "5K+", l: "Repairs", c: "var(--google-blue)" },
              { n: "98%", l: "Happy",   c: "var(--antigravity-purple)" },
              { n: "24h", l: "Avg fix", c: "var(--antigravity-pink)" },
              { n: "10+", l: "Years",   c: "var(--antigravity-teal)" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="text-4xl font-extrabold" style={{ color: s.c }}>{s.n}</div>
                <p className="mt-1 text-sm text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface-gray)]">
        <div className="mx-auto max-w-[1280px] px-4 py-20 lg:px-8">
          <div className="text-center" data-aos="fade-up">
            <h2 className="heading-underline text-3xl font-bold md:text-4xl">Meet the Team</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((t, i) => (
              <div key={t.name} data-aos="fade-up" data-aos-delay={i * 100} className="rounded-2xl bg-card p-6 text-center shadow-card">
                <div className={`mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br ${t.c} text-2xl font-bold text-white`}>{t.initials}</div>
                <h3 className="mt-5 text-base font-bold">{t.name}</h3>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-20 lg:px-8">
        <div className="text-center" data-aos="fade-up">
          <h2 className="heading-underline text-3xl font-bold md:text-4xl">Mission & Values</h2>
          <p className="mx-auto mt-6 max-w-xl text-muted-foreground">Built on the four principles that have guided every repair since day one.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <div key={v.title} data-aos="zoom-in" data-aos-delay={i * 100} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <span className="grid h-12 w-12 place-items-center rounded-xl text-white" style={{ background: v.c }}>
                <v.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-base font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-4" data-aos="fade-up">
          {["Apple Certified", "Samsung Pro", "ISO 9001", "5-Star Google"].map((b) => (
            <span key={b} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground shadow-card">{b}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
