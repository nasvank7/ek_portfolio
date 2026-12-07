"use client";

import { useState } from "react";
import { budgets, contactSchema, projectTypes, type ContactInput } from "@/lib/contact-schema";

type Errors = Partial<Record<keyof ContactInput, string>>;
type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

const empty = { name: "", email: "", projectType: "", budget: "", message: "", company: "" };

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k as keyof Errors]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error ?? "The message couldn't be sent. Try again in a minute.");
      setStatus({ state: "sent" });
      setValues(empty);
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "The message couldn't be sent." });
    }
  };

  if (status.state === "sent") {
    return (
      <div className="border border-line bg-ink-2 p-8 md:p-10" role="status">
        <p className="font-display text-3xl font-bold uppercase leading-none text-paper">Message sent.</p>
        <p className="mt-4 max-w-md text-mute">Thanks for reaching out. I’ll reply to the email you gave me.</p>
        <button type="button" onClick={() => setStatus({ state: "idle" })} className="mt-8 text-sm text-signal underline-offset-4 hover:underline">
          Send another message
        </button>
      </div>
    );
  }

  const field = "w-full border-0 border-b border-line bg-transparent px-0 py-3 text-lg text-paper placeholder:text-mute/60 focus:border-signal focus:outline-none focus:ring-0 transition-colors";
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-2 text-sm text-signal">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={submit} noValidate className="space-y-9" aria-describedby="form-status">
      <div className="grid gap-9 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="text-sm text-mute">
            Name
          </label>
          <input id="f-name" name="name" autoComplete="name" value={values.name} onChange={set("name")} className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="f-email" className="text-sm text-mute">
            Email
          </label>
          <input id="f-email" name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
          {err("email")}
        </div>
      </div>

      <fieldset aria-describedby={errors.projectType ? "e-projectType" : undefined}>
        <legend className="mb-3 text-sm text-mute">Project type</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((t, i) => {
            const on = values.projectType === t;
            return (
              <label
                key={t}
                className={`cursor-pointer border px-3.5 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal ${
                  on ? "border-signal bg-signal text-ink" : "border-line text-paper hover:border-paper/40"
                }`}
              >
                <input
                  id={i === 0 ? "f-projectType" : undefined}
                  type="radio"
                  name="projectType"
                  value={t}
                  checked={on}
                  onChange={set("projectType")}
                  className="sr-only"
                />
                {t}
              </label>
            );
          })}
        </div>
        {err("projectType")}
      </fieldset>

      <div>
        <label htmlFor="f-budget" className="text-sm text-mute">
          Estimated budget
        </label>
        <div className="relative">
          <select
            id="f-budget"
            name="budget"
            value={values.budget}
            onChange={set("budget")}
            className={`${field} appearance-none pr-8 ${values.budget ? "" : "text-mute/60"}`}
            aria-invalid={!!errors.budget}
            aria-describedby={errors.budget ? "e-budget" : undefined}
          >
            <option value="" disabled>
              Choose a range
            </option>
            {budgets.map((b) => (
              <option key={b} value={b} className="bg-ink text-paper">
                {b}
              </option>
            ))}
          </select>
          <svg className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" viewBox="0 0 24 24" aria-hidden>
            <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        {err("budget")}
      </div>

      <div>
        <label htmlFor="f-message" className="text-sm text-mute">
          Project description
        </label>
        <textarea
          id="f-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={set("message")}
          placeholder="What’s the video, who is it for, and when do you need it?"
          className={`${field} resize-y`}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "e-message" : undefined}
        />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="bg-signal px-8 py-4 text-base font-medium text-ink transition-colors hover:bg-paper disabled:cursor-wait disabled:opacity-70"
        >
          {status.state === "sending" ? "Sending…" : "Send message"}
        </button>
        <p id="form-status" role="status" aria-live="polite" className="text-sm text-signal">
          {status.state === "error" ? status.message : ""}
        </p>
      </div>
    </form>
  );
}
