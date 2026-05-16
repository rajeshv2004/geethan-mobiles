import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { CheckCircle2, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Book a Repair — PixelFix" },
      { name: "description", content: "Book a phone repair in under 60 seconds. Choose your device, issue, date and time." },
      { property: "og:title", content: "Book a Repair — PixelFix" },
      { property: "og:description", content: "Reserve your repair slot online." },
    ],
  }),
  component: BookingPage,
});

type Form = {
  name: string; phone: string; email?: string;
  brand: string; model: string; issue: string;
  date: string; slot: string;
};

const BRANDS = ["Apple", "Samsung", "Google", "OnePlus", "Xiaomi", "Other"];
const SLOTS = ["9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"];

function BookingPage() {
  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm<Form>();
  const [done, setDone] = useState<Form | null>(null);
  const slot = watch("slot");

  const onSubmit = async (data: Form) => {
    await new Promise((r) => setTimeout(r, 700));
    setDone(data);
    reset();
  };

  return (
    <div>
      <section className="border-b border-border bg-[var(--surface-gray)]">
        <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8" data-aos="fade-down">
          <h1 className="text-4xl font-extrabold md:text-5xl">Book a <span className="text-gradient-antigravity">Repair</span></h1>
          <p className="mt-3 text-muted-foreground">Fill in a few details — we'll confirm by SMS within minutes.</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
        <form onSubmit={handleSubmit(onSubmit)} data-aos="zoom-in" className="space-y-6 rounded-3xl border border-border bg-card p-8 shadow-elevated md:p-10">
          <Group title="1 · Your details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.name?.message}>
                <input {...register("name", { required: "Required", maxLength: 100 })} className="input" />
              </Field>
              <Field label="Phone number" error={errors.phone?.message}>
                <input {...register("phone", { required: "Required", maxLength: 30 })} className="input" />
              </Field>
            </div>
            <Field label="Email (optional)" error={errors.email?.message}>
              <input type="email" {...register("email", { pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" } })} className="input" />
            </Field>
          </Group>

          <Group title="2 · Your device">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Brand" error={errors.brand?.message}>
                <select {...register("brand", { required: "Required" })} className="input">
                  <option value="">Choose…</option>
                  {BRANDS.map((b) => <option key={b}>{b}</option>)}
                </select>
              </Field>
              <Field label="Model" error={errors.model?.message}>
                <input placeholder="e.g. iPhone 14 Pro" {...register("model", { required: "Required", maxLength: 80 })} className="input" />
              </Field>
            </div>
            <Field label="What's the issue?" error={errors.issue?.message}>
              <textarea rows={4} placeholder="Cracked screen, won't charge, water damage…" {...register("issue", { required: "Required", maxLength: 1000 })} className="input resize-none" />
            </Field>
          </Group>

          <Group title="3 · Preferred time">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Preferred date" error={errors.date?.message}>
                <input type="date" {...register("date", { required: "Required" })} className="input" />
              </Field>
              <Field label="Time slot" error={errors.slot?.message}>
                <div className="flex flex-wrap gap-2">
                  {SLOTS.map((s) => (
                    <label key={s} className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${slot === s ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/50"}`}>
                      <input type="radio" value={s} {...register("slot", { required: "Required" })} className="sr-only" />
                      {s}
                    </label>
                  ))}
                </div>
              </Field>
            </div>
          </Group>

          <Button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-gradient-cta py-6 text-base font-semibold text-white hover:opacity-90">
            <CalendarCheck className="mr-2 h-5 w-5" />
            {isSubmitting ? "Booking…" : "Confirm Booking"}
          </Button>
        </form>
      </section>

      {done && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setDone(null)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-3xl bg-card p-8 text-center shadow-elevated" data-aos="zoom-in">
            <CheckCircle2 className="mx-auto h-14 w-14 text-[var(--success)]" />
            <h3 className="mt-4 text-2xl font-bold">Booking confirmed!</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Thanks {done.name}. We've reserved your slot for <span className="font-semibold text-foreground">{done.date} at {done.slot}</span>. A confirmation SMS is on its way.
            </p>
            <Button onClick={() => setDone(null)} className="mt-6 w-full rounded-full bg-primary text-primary-foreground">Done</Button>
          </div>
        </div>
      )}

      <style>{`
        .input { width: 100%; border-radius: 0.75rem; border: 1px solid var(--border); background: var(--bg-light); padding: 0.625rem 0.875rem; font-size: 0.875rem; outline: none; transition: all .15s; }
        .input:focus { border-color: var(--google-blue); box-shadow: 0 0 0 3px rgba(26,115,232,0.15); }
      `}</style>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-4 text-sm font-bold uppercase tracking-wide text-[var(--antigravity-purple)]">{title}</legend>
      <div className="space-y-4">{children}</div>
    </fieldset>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-[var(--error)]">{error}</span>}
    </label>
  );
}
