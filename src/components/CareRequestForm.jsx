import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2, Lock } from "lucide-react";
import Button from "./Button";
import { services } from "../data/services";
import { site } from "../data/siteConfig";
import { whoOptions, timingOptions } from "../data/requestOptions";

const schema = z.object({
  who: z.string().min(1, "Please choose one option."),
  services: z.array(z.string()).min(1, "Please choose at least one service."),
  timing: z.string().min(1, "Please choose one option."),
  name: z.string().trim().min(2, "Please enter your full name."),
  phone: z
    .string()
    .trim()
    .regex(/^[\d\s().+-]{7,20}$/, "Please enter a valid phone number."),
  email: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\S+@\S+\.\S+$/.test(v), "Please enter a valid email address."),
  notes: z.string().max(1000, "Please keep this under 1000 characters.").optional(),
});

const stepTitles = ["Who needs care?", "Which services?", "When do you need it?", "Your details"];
const stepFields = [["who"], ["services"], ["timing"], ["name", "phone", "email", "notes"]];

const inputClass =
  "w-full min-h-12 rounded-xl border-2 border-line bg-canvas px-4 py-2.5 text-ink outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/20";

function Chip({ selected, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-11 rounded-full border-2 px-5 py-2 text-left font-medium transition ${
        selected
          ? "border-primary bg-primary text-white"
          : "border-line bg-white text-ink hover:border-primary"
      }`}
    >
      {children}
    </button>
  );
}

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-sm text-red-600">
      {message}
    </p>
  );
}

export default function CareRequestForm() {
  const [params] = useSearchParams();
  const preselected = services.find((s) => s.slug === params.get("service"));

  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      who: "",
      services: preselected ? [preselected.title] : [],
      timing: "",
      name: "",
      phone: "",
      email: "",
      notes: "",
    },
  });

  const who = watch("who");
  const chosen = watch("services");
  const timing = watch("timing");

  const pick = (field, value) => setValue(field, value, { shouldValidate: true });

  const toggleService = (title) => {
    const next = chosen.includes(title) ? chosen.filter((t) => t !== title) : [...chosen, title];
    setValue("services", next, { shouldValidate: true });
  };

  async function next() {
    const ok = await trigger(stepFields[step]);
    if (ok) setStep((s) => s + 1);
  }

  async function onSubmit(data) {
    setSubmitError("");
    const formId = import.meta.env.VITE_FORMSPREE_ID;

    if (!formId) {
      setSubmitError("The form isn’t connected yet. Please call us on " + site.phone + ".");
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          services: data.services.join(", "),
          _subject: `New care request from ${data.name}`,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSent(true);
    } catch {
      setSubmitError("Something went wrong sending your request. Please try again or call " + site.phone + ".");
    }
  }

  // Enter key moves to the next step instead of submitting early
  function onFormSubmit(e) {
    if (step < 3) {
      e.preventDefault();
      next();
    } else {
      handleSubmit(onSubmit)(e);
    }
  }

  function startOver() {
    reset();
    setStep(0);
    setSent(false);
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-white p-8 text-center shadow-lg md:p-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-accent text-navy"
        >
          <Check size={40} strokeWidth={3} aria-hidden="true" />
        </motion.div>
        <h2 className="font-heading text-2xl font-bold text-navy">Thank you, your request is in</h2>
        <p className="mx-auto mt-3 max-w-md text-slate">
          A member of our team will contact you shortly to arrange your free assessment. If it’s
          urgent, call us on{" "}
          <a href={site.phoneHref} className="font-semibold text-primary underline">
            {site.phone}
          </a>
          .
        </p>
        <Button variant="outline" onClick={startOver} className="mt-8">
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onFormSubmit}
      noValidate
      className="rounded-3xl border border-line bg-white p-6 shadow-lg md:p-10"
    >
      {/* Progress */}
      <div
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={4}
        aria-valuenow={step + 1}
        aria-label="Form progress"
        className="h-2 overflow-hidden rounded-full bg-mist"
      >
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${(step + 1) * 25}%` }}
        />
      </div>
      <p className="mb-6 mt-3 text-sm text-slate">
        Step {step + 1} of 4
      </p>
      <h2 className="mb-6 font-heading text-2xl font-bold text-navy">{stepTitles[step]}</h2>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.2 }}
        >
          {step === 0 && (
            <>
              <div className="flex flex-wrap gap-3">
                {whoOptions.map((o) => (
                  <Chip key={o} selected={who === o} onClick={() => pick("who", o)}>
                    {o}
                  </Chip>
                ))}
              </div>
              <FieldError message={errors.who?.message} />
            </>
          )}

          {step === 1 && (
            <>
              <p className="mb-4 text-slate">Select everything that applies.</p>
              <div className="flex flex-wrap gap-3">
                {services.map((s) => (
                  <Chip
                    key={s.slug}
                    selected={chosen.includes(s.title)}
                    onClick={() => toggleService(s.title)}
                  >
                    {s.title}
                  </Chip>
                ))}
              </div>
              <FieldError message={errors.services?.message} />
            </>
          )}

          {step === 2 && (
            <>
              <div className="flex flex-wrap gap-3">
                {timingOptions.map((o) => (
                  <Chip key={o} selected={timing === o} onClick={() => pick("timing", o)}>
                    {o}
                  </Chip>
                ))}
              </div>
              <FieldError message={errors.timing?.message} />
            </>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-1.5 block font-semibold text-navy">
                  Full name
                </label>
                <input id="name" autoComplete="name" className={inputClass} {...register("name")} />
                <FieldError message={errors.name?.message} />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-1.5 block font-semibold text-navy">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputClass}
                    {...register("phone")}
                  />
                  <FieldError message={errors.phone?.message} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block font-semibold text-navy">
                    Email <span className="font-normal text-slate">(optional)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className={inputClass}
                    {...register("email")}
                  />
                  <FieldError message={errors.email?.message} />
                </div>
              </div>

              <div>
                <label htmlFor="notes" className="mb-1.5 block font-semibold text-navy">
                  Anything we should know? <span className="font-normal text-slate">(optional)</span>
                </label>
                <textarea id="notes" rows={4} className={inputClass} {...register("notes")} />
                <FieldError message={errors.notes?.message} />
              </div>

              <p className="flex items-start gap-2 text-sm text-slate">
                <Lock size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                Please don’t include sensitive medical details here. We’ll discuss those privately
                during your assessment.
              </p>

              {submitError && (
                <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                  {submitError}
                </p>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="mt-8 flex items-center justify-between gap-3">
        <Button
          variant="outline"
          onClick={() => setStep((s) => s - 1)}
          className={step === 0 ? "invisible" : ""}
          disabled={step === 0}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back
        </Button>

        {step < 3 ? (
          <Button onClick={next}>
            Continue
            <ArrowRight size={18} aria-hidden="true" />
          </Button>
        ) : (
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary px-6 font-semibold text-white transition hover:border-navy hover:bg-navy disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              "Send request"
            )}
          </button>
        )}
      </div>
    </form>
  );
}