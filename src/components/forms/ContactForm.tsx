"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { subjects, validateContact, type ContactErrors, type ContactInput, type SubjectKey } from "@/lib/contact";
import { Button } from "@/components/ui/Button";
import { business } from "@/content/site";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

const empty: ContactInput = { name: "", phone: "", email: "", subject: "", message: "", company: "" };

const errorMessages: Record<string, string> = {
  rate_limited: "U heeft kort na elkaar meerdere berichten verstuurd. Probeer het over enkele minuten opnieuw.",
  default: "Uw bericht kon helaas niet worden verzonden. Probeer het later opnieuw of neem rechtstreeks contact met ons op.",
};

function Field({
  id,
  label,
  error,
  optional,
  children,
  className,
}: {
  className?: string;
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("group relative", className)}>
      <label htmlFor={id} className="eyebrow flex items-center justify-between text-mist">
        <span>{label}</span>
        {optional && <span className="text-[0.6rem] tracking-[0.18em] text-mist/70">Optioneel</span>}
      </label>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "absolute bottom-0 left-0 h-px w-full origin-left transition-transform duration-500 ease-out-expo",
          error ? "scale-x-100 bg-red" : "scale-x-0 bg-white group-focus-within:scale-x-100",
        )}
      />
      {error && (
        <p id={`${id}-error`} className="absolute -bottom-6 left-0 text-xs text-red">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls =
  "mt-2 block w-full border-0 border-b border-white/15 bg-transparent px-0 py-3 text-lg text-white placeholder:text-white/25 focus:border-white/15 focus:ring-0 focus:outline-none";

export function ContactForm() {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Pre-select the subject from ?onderwerp=… links
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("onderwerp");
    if (param && param in subjects) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the URL once on mount
      setValues((v) => (v.subject ? v : { ...v, subject: param as SubjectKey }));
    }
  }, []);

  function update<K extends keyof ContactInput>(key: K, value: ContactInput[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("success");
        setValues(empty);
      } else {
        if (data.errors) setErrors(data.errors);
        setServerError(errorMessages[data.error] ?? errorMessages.default);
        setStatus("error");
      }
    } catch {
      setServerError(errorMessages.default);
      setStatus("error");
    }
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  const describedBy = (k: keyof ContactInput) => (errors[k] ? `${id(k)}-error` : undefined);

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            ref={resultRef}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[420px] flex-col justify-center outline-none"
          >
            <span className="grid h-14 w-14 place-items-center bg-red">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            <h3 className="mt-8 font-display text-h3">Bedankt voor uw aanvraag.</h3>
            <p className="mt-4 max-w-md text-silver">
              Uw bericht is verzonden. Wij nemen zo snel mogelijk contact met u op.
            </p>
            <div className="mt-8">
              <Button variant="ghost" icon="none" onClick={() => setStatus("idle")} still>
                Nieuw bericht
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-x-10 gap-y-12 md:grid-cols-2"
            aria-describedby={status === "error" ? id("server-error") : undefined}
          >
            <Field id={id("name")} label="Naam" error={errors.name}>
              <input
                id={id("name")}
                name="name"
                autoComplete="name"
                required
                value={values.name}
                onChange={(e) => update("name", e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={describedBy("name")}
                className={inputCls}
                placeholder="Uw naam"
              />
            </Field>
            <Field id={id("phone")} label="Telefoonnummer" error={errors.phone} optional>
              <input
                id={id("phone")}
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={describedBy("phone")}
                className={inputCls}
                placeholder="06 12 34 56 78"
              />
            </Field>
            <Field id={id("email")} label="E-mailadres" error={errors.email} className="md:col-span-2">
              <input
                id={id("email")}
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={describedBy("email")}
                className={inputCls}
                placeholder="naam@voorbeeld.nl"
              />
            </Field>

            <fieldset className="relative md:col-span-2" aria-describedby={describedBy("subject")}>
              <legend className="eyebrow text-mist">Waarmee kunnen wij u helpen?</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {(Object.entries(subjects) as [SubjectKey, string][]).map(([key, label]) => (
                  <label
                    key={key}
                    className={cn(
                      "relative flex min-h-14 cursor-pointer items-center gap-3 px-4 py-3 ring-1 transition-colors ring-inset has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-red",
                      values.subject === key ? "bg-white text-ink ring-white" : "text-silver ring-white/15 hover:ring-white/40",
                    )}
                  >
                    <input
                      type="radio"
                      name="subject"
                      value={key}
                      checked={values.subject === key}
                      onChange={() => update("subject", key)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid h-4 w-4 place-items-center rounded-full ring-1",
                        values.subject === key ? "ring-ink" : "ring-white/40",
                      )}
                    >
                      {values.subject === key && <span className="h-2 w-2 rounded-full bg-red" />}
                    </span>
                    <span className="font-mono text-[0.72rem] tracking-[0.14em] uppercase">{label}</span>
                  </label>
                ))}
              </div>
              {errors.subject && (
                <p id={`${id("subject")}-error`} className="mt-2 text-xs text-red">
                  {errors.subject}
                </p>
              )}
            </fieldset>

            <Field id={id("message")} label="Bericht" error={errors.message} className="md:col-span-2">
              <textarea
                id={id("message")}
                name="message"
                rows={4}
                required
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={describedBy("message")}
                className={cn(inputCls, "resize-none")}
                placeholder="Bijvoorbeeld: merk en type auto, bandenmaat of uw vraag."
              />
            </Field>

            {/* Honeypot */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Bedrijf
                <input tabIndex={-1} autoComplete="off" name="company" value={values.company} onChange={(e) => update("company", e.target.value)} />
              </label>
            </div>

            <div className="flex flex-col gap-6 md:col-span-2 md:flex-row md:items-center md:justify-between">
              <p className="max-w-md text-xs leading-relaxed text-mist">
                Wij gebruiken uw gegevens alleen om uw aanvraag te beantwoorden. Lees onze{" "}
                <a href="/privacyverklaring" className="underline underline-offset-4 hover:text-white">
                  privacyverklaring
                </a>
                .
              </p>
              <Button type="submit" disabled={status === "submitting"} className="w-full md:w-auto">
                {status === "submitting" ? "Bezig met verzenden…" : "Verstuur aanvraag"}
              </Button>
            </div>

            {status === "error" && (
              <div
                ref={resultRef}
                id={id("server-error")}
                tabIndex={-1}
                role="alert"
                className="border-l-2 border-red bg-red/10 px-5 py-4 text-sm text-white outline-none md:col-span-2"
              >
                {serverError}
                {(business.phoneE164 || business.email) && (
                  <span className="mt-2 block text-silver">
                    {business.phoneE164 && (
                      <>
                        Bel ons:{" "}
                        <a className="underline" href={`tel:${business.phoneE164}`}>
                          {business.phone}
                        </a>
                      </>
                    )}
                    {business.phoneE164 && business.email && " · "}
                    {business.email && (
                      <>
                        Mail:{" "}
                        <a className="underline" href={`mailto:${business.email}`}>
                          {business.email}
                        </a>
                      </>
                    )}
                  </span>
                )}
              </div>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
