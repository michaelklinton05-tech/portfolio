"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";
import { SectionLabel, SplitReveal, Reveal, Magnetic } from "../ui/Primitives";

const EASE = [0.16, 1, 0.3, 1] as const;
const topics = ["Website", "Product / App", "3D & WebGL", "AI experience", "Something else"];
const budgets = ["< $5k", "$5–15k", "$15–40k", "$40k+"];

type Status = "idle" | "sending" | "sent" | "error";

function Field({
  id,
  label,
  type = "text",
  textarea,
  error,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
  error?: string;
  autoComplete?: string;
}) {
  const cls =
    "peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-7 text-lg text-bone placeholder-transparent outline-none transition-colors focus:ring-0 " +
    (error ? "border-ember" : "border-white/20 focus:border-acid");
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={id} rows={4} placeholder={label} className={`${cls} resize-none`} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
      ) : (
        <input id={id} name={id} type={type} placeholder={label} autoComplete={autoComplete} className={cls} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
      )}
      <label
        htmlFor={id}
        className="label pointer-events-none absolute left-0 top-1 text-[0.65rem] text-mute transition-[top,font-size,letter-spacing,color] duration-300 peer-placeholder-shown:top-7 peer-placeholder-shown:text-base peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1 peer-focus:text-[0.65rem] peer-focus:uppercase peer-focus:tracking-[0.22em] peer-focus:text-acid"
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-err`} className="mt-2 text-sm text-ember">
          {error}
        </p>
      )}
    </div>
  );
}

function Chips({ name, options, value, onChange, legend }: { name: string; options: string[]; value: string; onChange: (v: string) => void; legend: string }) {
  return (
    <fieldset>
      <legend className="label mb-4 text-[0.65rem] text-mute">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o;
          return (
            <label key={o} className={`relative cursor-pointer overflow-hidden rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${on ? "border-transparent text-ink" : "border-white/20 text-bone/75 hover:border-white/50"}`}>
              <input type="radio" name={name} value={o} checked={on} onChange={() => onChange(o)} className="sr-only" />
              {on && <motion.span layoutId={`chip-${name}`} className="absolute inset-0 -z-0 rounded-full bg-acid" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              <span className="relative">{o}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [topic, setTopic] = useState(topics[0]);
  const [budget, setBudget] = useState(budgets[1]);
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = "Please tell me your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) next.email = "That email doesn't look quite right.";
    if ((data.message ?? "").trim().length < 10) next.message = "A little more detail, please (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, topic, budget }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden py-32 sm:py-44" aria-labelledby="contact-title">
      {/* Animated background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <motion.div
          className="absolute left-1/2 top-1/3 h-[50rem] w-[50rem] -translate-x-1/2 rounded-full opacity-30 blur-[160px]"
          style={{ background: "conic-gradient(from 0deg, #4d6bff, #9b5cff, #ff6a2b, #4d6bff)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
        <div className="spin-slow absolute -right-40 top-20 h-[36rem] w-[36rem] rounded-full border border-dashed border-white/10" />
        <div className="spin-slow absolute -left-20 bottom-10 h-[22rem] w-[22rem] rounded-full border border-white/5 [animation-direction:reverse]" />
      </div>

      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <SectionLabel n="06" text="Let's collaborate" />
        <h2 id="contact-title" className="mt-10 font-display text-[clamp(1.2rem,5.8vw,9rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.04em]">
          <SplitReveal text="Let's make" />
          <br />
          <SplitReveal text="something" wordClassName="text-outline" delay={0.1} />
          <br />
          <SplitReveal text="unforgettable" wordClassName="text-gradient" delay={0.2} />
        </h2>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-xl leading-relaxed text-bone/70">
                Have a project, a wild idea or just want to say hi? I reply to every message within 48 hours.
              </p>
              <div className="mt-10">
                <p className="label text-[0.65rem] text-mute">Email</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${site.email}`} className="font-display text-[clamp(1.3rem,2vw,1.8rem)] font-bold underline decoration-white/20 underline-offset-8 transition-colors hover:text-acid hover:decoration-acid">
                    {site.email}
                  </a>
                  <button type="button" onClick={copyEmail} className="label rounded-full border border-white/20 px-3 py-1.5 text-[0.6rem] transition-colors hover:border-acid hover:text-acid" aria-live="polite">
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              </div>
              <div className="mt-10">
                <p className="label text-[0.65rem] text-mute">Call</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a href={`tel:${site.phone.tel}`} className="font-display text-[clamp(1.3rem,2vw,1.8rem)] font-bold underline decoration-white/20 underline-offset-8 transition-colors hover:text-acid hover:decoration-acid">
                    {site.phone.display}
                  </a>
                </div>
              </div>
              <div className="mt-10">
                <p className="label text-[0.65rem] text-mute">WhatsApp</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a href={site.whatsapp.href} target="_blank" rel="noreferrer" className="font-display text-[clamp(1.3rem,2vw,1.8rem)] font-bold underline decoration-white/20 underline-offset-8 transition-colors hover:text-acid hover:decoration-acid">
                    {site.whatsapp.display}
                  </a>
                  <a href={site.whatsapp.href} target="_blank" rel="noreferrer" className="label rounded-full border border-white/20 px-3 py-1.5 text-[0.6rem] transition-colors hover:border-acid hover:text-acid">
                    Chat ↗
                  </a>
                </div>
              </div>
              <div className="mt-10">
                <p className="label text-[0.65rem] text-mute">Elsewhere</p>
                <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
                  {site.socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between py-4 font-display text-xl font-semibold">
                        <span className="transition-transform duration-500 group-hover:translate-x-3">{s.label}</span>
                        <span aria-hidden className="transition-[rotate,color] duration-500 group-hover:-rotate-45 group-hover:text-acid">
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.1}>
            <div className="glass relative overflow-hidden rounded-[32px] p-7 sm:p-12">
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <motion.div
                      className="grid h-24 w-24 place-items-center rounded-full text-4xl text-ink"
                      style={{ background: "var(--grad)" }}
                      initial={{ rotate: -90, scale: 0 }}
                      animate={{ rotate: 0, scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                    >
                      ✓
                    </motion.div>
                    <h3 className="mt-8 font-display text-4xl font-extrabold">Message received!</h3>
                    <p className="mt-3 max-w-sm text-bone/65">Thanks for reaching out — I&apos;ll get back to you within 48 hours.</p>
                    <button type="button" onClick={() => setStatus("idle")} className="label mt-8 text-acid underline underline-offset-4">
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, y: -20 }} className="space-y-9">
                    <div className="grid gap-9 sm:grid-cols-2">
                      <Field id="name" label="Your name" error={errors.name} autoComplete="name" />
                      <Field id="email" label="Email address" type="email" error={errors.email} autoComplete="email" />
                    </div>
                    <Chips name="topic" legend="I'm interested in" options={topics} value={topic} onChange={setTopic} />
                    <Chips name="budget" legend="Project budget" options={budgets} value={budget} onChange={setBudget} />
                    <Field id="message" label="Tell me about your project" textarea error={errors.message} />
                    <div className="flex flex-wrap items-center justify-between gap-6">
                      <p className="max-w-xs text-sm text-mute" role={status === "error" ? "alert" : undefined}>
                        {status === "error" ? (
                          <span className="text-ember">Something went wrong. Please email me directly instead.</span>
                        ) : (
                          "No spam, no newsletters. Just a reply from me."
                        )}
                      </p>
                      <Magnetic>
                        <button
                          type="submit"
                          disabled={status === "sending"}
                          className="group relative grid h-36 w-36 place-items-center overflow-hidden rounded-full bg-bone font-display text-base font-bold text-ink transition-transform disabled:opacity-60"
                        >
                          <span aria-hidden className="absolute inset-0 translate-y-full rounded-full transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" style={{ background: "var(--grad)" }} />
                          <span className="relative flex flex-col items-center gap-1 transition-colors group-hover:text-white">
                            {status === "sending" ? (
                              <>
                                <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                Sending
                              </>
                            ) : (
                              <>
                                Send it
                                <span aria-hidden className="text-2xl transition-transform duration-500 group-hover:-rotate-45">
                                  →
                                </span>
                              </>
                            )}
                          </span>
                        </button>
                      </Magnetic>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
