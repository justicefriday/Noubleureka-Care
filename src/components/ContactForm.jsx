import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Loader2 } from "lucide-react";
import { site } from "../data/siteConfig";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().regex(/^\S+@\S+\.\S+$/, "Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || /^[\d\s().+-]{7,20}$/.test(v), "Please enter a valid phone number."),
  message: z.string().trim().min(10, "Please write at least a short message.").max(2000),
});

const inputClass =
  "w-full min-h-12 rounded-xl border-2 border-line bg-canvas px-4 py-2.5 text-ink outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/20";

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-sm text-red-600">
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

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
        body: JSON.stringify({ ...data, _subject: `Website message from ${data.name}` }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSent(true);
      reset();
    } catch {
      setSubmitError("Something went wrong. Please try again or call " + site.phone + ".");
    }
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-white p-8 text-center shadow-lg">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-accent text-navy">
          <Check size={32} strokeWidth={3} aria-hidden="true" />
        </div>
        <h2 className="font-heading text-2xl font-bold text-navy">Message sent</h2>
        <p className="mt-2 text-slate">Thank you. We’ll get back to you shortly.</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 min-h-12 rounded-xl border-2 border-primary px-6 font-semibold text-primary transition hover:bg-primary hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-3xl border border-line bg-white p-6 shadow-lg md:p-8"
    >
      <div>
        <label htmlFor="c-name" className="mb-1.5 block font-semibold text-navy">
          Full name
        </label>
        <input id="c-name" autoComplete="name" className={inputClass} {...register("name")} />
        <FieldError message={errors.name?.message} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-email" className="mb-1.5 block font-semibold text-navy">
            Email
          </label>
          <input
            id="c-email"
            type="email"
            autoComplete="email"
            className={inputClass}
            {...register("email")}
          />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-1.5 block font-semibold text-navy">
            Phone <span className="font-normal text-slate">(optional)</span>
          </label>
          <input
            id="c-phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="mb-1.5 block font-semibold text-navy">
          How can we help?
        </label>
        <textarea id="c-message" rows={5} className={inputClass} {...register("message")} />
        <FieldError message={errors.message?.message} />
      </div>

      {submitError && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary px-6 font-semibold text-white transition hover:border-navy hover:bg-navy disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          "Send message"
        )}
      </button>
    </form>
  );
}