import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { Mail, MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact PixelFix — Get in Touch" },
      { name: "description", content: "Call, message, or visit our store. We're here to help with quotes, repairs, and questions." },
      { property: "og:title", content: "Contact — PixelFix" },
      { property: "og:description", content: "Get a quote, book a repair, or stop by the store." },
    ],
  }),
  component: ContactPage,
});

type Form = { name: string; phone: string; email: string; service: string; message: string };

function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Form>();
  const [sent, setSent] = useState(false);

  const onSubmit = async (_data: Form) => {
    await new Promise((r) => setTimeout(r, 600));
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div>
      <section className="border-b border-border bg-[var(--surface-gray)]">
        <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8" data-aos="fade-down">
          <h1 className="text-4xl font-extrabold md:text-5xl">Get in <span className="text-gradient-antigravity">Touch</span></h1>
          <p className="mt-3 text-muted-foreground">We typically reply within an hour during business hours.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <form onSubmit={handleSubmit(onSubmit)} data-aos="fade-right" className="rounded-2xl border border-border bg-card p-8 shadow-card">
          <h2 className="text-xl font-bold">Send us a message</h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Name" error={errors.name?.message}>
              <input {...register("name", { required: "Required", maxLength: 100 })} className="input" />
            </Field>
            <Field label="Phone" error={errors.phone?.message}>
              <input {...register("phone", { required: "Required", maxLength: 30 })} className="input" />
            </Field>
          </div>

          <Field label="Email" error={errors.email?.message}>
            <input type="email" {...register("email", { required: "Required", pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" } })} className="input" />
          </Field>

          <Field label="Service Type" error={errors.service?.message}>
            <select {...register("service", { required: "Required" })} className="input">
              <option value="">Choose…</option>
              <option>Screen Replacement</option>
              <option>Battery</option>
              <option>Water Damage</option>
              <option>Buy Phone</option>
              <option>Other</option>
            </select>
          </Field>

          <Field label="Message" error={errors.message?.message}>
            <textarea rows={4} {...register("message", { required: "Required", maxLength: 1000 })} className="input resize-none" />
          </Field>

          <Button type="submit" disabled={isSubmitting} className="mt-5 w-full rounded-full bg-gradient-cta text-white hover:opacity-90">
            {isSubmitting ? "Sending…" : "Send Message"}
          </Button>
          {sent && <p className="mt-3 text-center text-sm font-medium text-[var(--success)]">Thanks! We'll be in touch soon.</p>}
        </form>

        <div className="space-y-5" data-aos="fade-left">
          <InfoCard icon={Phone}   c="var(--google-blue)"      title="Call us"     lines={["+64 9 555 0199"]} />
          <InfoCard icon={Mail}    c="var(--antigravity-purple)" title="Email"     lines={["hello@pixelfix.co"]} />
          <InfoCard icon={MapPin}  c="var(--antigravity-pink)" title="Visit"       lines={["12 Tech Lane", "Auckland 1010"]} />
          <InfoCard icon={Clock}   c="var(--antigravity-teal)" title="Hours"       lines={["Mon–Fri  9am – 7pm", "Sat  10am – 5pm", "Sun  Closed"]} />

          <a href="https://wa.me/6495550199" className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-antigravity p-5 text-white shadow-elevated transition-transform hover:scale-[1.02]">
            <MessageCircle className="h-5 w-5" />
            <span className="font-semibold">Message us on WhatsApp</span>
          </a>

          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <div className="grid h-56 place-items-center bg-[var(--surface-gray)]">
              <div className="text-center text-muted-foreground">
                <MapPin className="mx-auto h-10 w-10 text-primary" />
                <p className="mt-2 text-sm font-semibold">Google Maps</p>
                <p className="text-xs">Embed your business location here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .input { width: 100%; border-radius: 0.75rem; border: 1px solid var(--border); background: var(--bg-light); padding: 0.625rem 0.875rem; font-size: 0.875rem; outline: none; transition: all .15s; }
        .input:focus { border-color: var(--google-blue); box-shadow: 0 0 0 3px rgba(26,115,232,0.15); }
      `}</style>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="mt-4 block">
      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-[var(--error)]">{error}</span>}
    </label>
  );
}

function InfoCard({ icon: Icon, c, title, lines }: { icon: React.ComponentType<{ className?: string }>; c: string; title: string; lines: string[] }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: c }}>
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h3 className="text-sm font-bold">{title}</h3>
        {lines.map((l) => <p key={l} className="text-sm text-muted-foreground">{l}</p>)}
      </div>
    </div>
  );
}
