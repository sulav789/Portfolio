"use client";

import {
  useRef,
  useState,
  useEffect,
  useCallback,
  type FormEvent,
} from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import LiquidGlassCard from "@/components/LiquidGlassCard";
import { siteConfig } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger);

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="ml-1 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 11L11 3M5 3H11V9"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function FooterLink({
  icon,
  title,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      className="group flex items-center gap-3 rounded-full border border-black/10 dark:border-white/[0.15] bg-white/[0.07] px-7 py-4 backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.12] hover:border-black/20 dark:hover:border-white/25 hover:-translate-y-1 max-sm:px-5 max-sm:py-3 max-sm:justify-center max-lg:px-5 max-lg:py-3 max-lg:justify-center"
    >
      {icon}
      <span className="font-clash-grotesk-semibold text-black/85 dark:text-white/85">
        {title}
      </span>
      <ArrowIcon />
    </a>
  );
}

type FieldName = "name" | "email" | "subject" | "message";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field: FieldName, value: string): string {
  const trimmed = value.trim();
  switch (field) {
    case "name":
      if (!trimmed) return "Please enter your name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      if (trimmed.length > 100) return "Name must be 100 characters or fewer.";
      return "";
    case "email":
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_RE.test(trimmed))
        return "Enter an email address in the format you@example.com.";
      return "";
    case "subject":
      if (!trimmed) return "Please enter a subject.";
      if (trimmed.length < 3) return "Subject must be at least 3 characters.";
      if (trimmed.length > 150)
        return "Subject must be 150 characters or fewer.";
      return "";
    case "message":
      if (!trimmed) return "Please enter a message.";
      if (trimmed.length < 10)
        return "Message must be at least 10 characters.";
      if (trimmed.length > 3000)
        return "Message must be 3000 characters or fewer.";
      return "";
  }
}

export default function Footer() {
  const builtRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [errors, setErrors] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const formStartedAtRef = useRef<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  useGSAP(() => {
    if (!builtRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      builtRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: builtRef.current,
          start: "top 95%",
          end: "top 85%",
          scrub: 1,
        },
      },
    );
  }, []);

  const handleChange = useCallback(
    (field: FieldName, nextValue: string) => {
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (submitStatus.type !== "idle") {
        setSubmitStatus({ type: "idle", message: "" });
      }
      // Clear error immediately once fixed; avoid shouting before blur
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const nextErr = validateField(field, nextValue);
        return nextErr === "" ? { ...prev, [field]: "" } : prev;
      });
    },
    [submitStatus.type],
  );

  const handleBlur = useCallback(
    (field: FieldName) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      const err = validateField(field, values[field]);
      setErrors((prev) => ({ ...prev, [field]: err }));
    },
    [values],
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: Record<FieldName, string> = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      subject: validateField("subject", values.subject),
      message: validateField("message", values.message),
    };

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    const fieldOrder: Array<{
      key: FieldName;
      ref: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
    }> = [
      { key: "name", ref: nameRef },
      { key: "email", ref: emailRef },
      { key: "subject", ref: subjectRef },
      { key: "message", ref: messageRef },
    ];

    const firstInvalid = fieldOrder.find((item) => nextErrors[item.key] !== "");
    if (firstInvalid) {
      firstInvalid.ref.current?.focus();
      setSubmitStatus({
        type: "error",
        message: "Please review the highlighted fields before sending.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: "idle", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Partial<Record<FieldName, string>>;
      };

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...data.fieldErrors }));
        }
        setSubmitStatus({
          type: "error",
          message:
            data.error ||
            "Could not send your message. Please try again or email directly.",
        });
        return;
      }

      setValues(INITIAL_VALUES);
      setTouched({ name: false, email: false, subject: false, message: false });
      setErrors({ name: "", email: "", subject: "", message: "" });
      formStartedAtRef.current = Date.now();
      setSubmitStatus({
        type: "success",
        message:
          data.message || "Message sent! Thanks for reaching out.",
      });
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Network error while sending your message. Please check your connection or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      aria-label="Contact and Footer"
      className="relative flex items-center justify-center overflow-hidden pt-16 pb-24 max-sm:pt-8 max-sm:pb-24 max-lg:pt-8 max-lg:pb-24"
    >
      <LiquidGlassCard
        borderRadius={42}
        className="flex-col w-full px-14 lg:px-20 py-24 items-center justify-center max-sm:px-6 max-sm:py-12 max-lg:px-6 max-lg:py-12"
      >
        <div className="text-center">
          <p className="font-clash-grotesk-semibold tracking-[0.4em] uppercase text-black/80 dark:text-zinc-300 text-sm">
            Let&apos;s Build Something
          </p>

          <h2 className="mt-3 text-[8rem] leading-none font-panchang-bold uppercase text-black dark:text-white max-sm:text-4xl max-lg:text-4xl">
            Together
          </h2>

          <p className="font-clash-grotesk-regular mx-auto mt-8 max-w-2xl text-black/75 dark:text-zinc-300 text-lg leading-9 max-sm:text-base max-sm:leading-7 max-lg:text-base max-lg:leading-7">
            Have an idea, project, or collaboration in mind? Send me a message
            below or connect with me directly.
          </p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-label="Contact Sulav Thakur"
          className="mx-auto mt-12 w-full max-w-2xl rounded-[28px] border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.05] p-6 sm:p-8 backdrop-blur-xl"
        >
          {/* Honeypot field for spam protection */}
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.company}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, company: e.target.value }))
              }
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="font-clash-grotesk-semibold text-sm text-black dark:text-white"
              >
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                enterKeyHint="next"
                placeholder="Your name"
                value={values.name}
                onChange={(e) => handleChange("name", e.target.value)}
                onBlur={() => handleBlur("name")}
                aria-invalid={Boolean(touched.name && errors.name)}
                aria-describedby={
                  touched.name && errors.name ? "contact-name-error" : undefined
                }
                className={`contact-field-control w-full min-h-[48px] rounded-xl border bg-white/70 dark:bg-black/40 px-4 py-3 text-base font-clash-grotesk-regular text-black dark:text-white placeholder:text-neutral-500 transition-colors ${
                  touched.name && errors.name
                    ? "border-red-500 user-invalid-fallback"
                    : "border-black/15 dark:border-white/20"
                }`}
              />
              {touched.name && errors.name && (
                <p
                  id="contact-name-error"
                  className="text-xs font-clash-grotesk-regular text-red-600 dark:text-red-400"
                >
                  Error: {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="font-clash-grotesk-semibold text-sm text-black dark:text-white"
              >
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                inputMode="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                placeholder="you@example.com"
                value={values.email}
                onChange={(e) => handleChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                aria-invalid={Boolean(touched.email && errors.email)}
                aria-describedby={
                  touched.email && errors.email
                    ? "contact-email-error"
                    : undefined
                }
                className={`contact-field-control w-full min-h-[48px] rounded-xl border bg-white/70 dark:bg-black/40 px-4 py-3 text-base font-clash-grotesk-regular text-black dark:text-white placeholder:text-neutral-500 transition-colors ${
                  touched.email && errors.email
                    ? "border-red-500 user-invalid-fallback"
                    : "border-black/15 dark:border-white/20"
                }`}
              />
              {touched.email && errors.email && (
                <p
                  id="contact-email-error"
                  className="text-xs font-clash-grotesk-regular text-red-600 dark:text-red-400"
                >
                  Error: {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-1.5">
            <label
              htmlFor="contact-subject"
              className="font-clash-grotesk-semibold text-sm text-black dark:text-white"
            >
              Subject <span aria-hidden="true">*</span>
            </label>
            <input
              ref={subjectRef}
              id="contact-subject"
              name="subject"
              type="text"
              required
              minLength={3}
              maxLength={150}
              autoComplete="off"
              enterKeyHint="next"
              placeholder="What would you like to discuss?"
              value={values.subject}
              onChange={(e) => handleChange("subject", e.target.value)}
              onBlur={() => handleBlur("subject")}
              aria-invalid={Boolean(touched.subject && errors.subject)}
              aria-describedby={
                touched.subject && errors.subject
                  ? "contact-subject-error"
                  : undefined
              }
              className={`contact-field-control w-full min-h-[48px] rounded-xl border bg-white/70 dark:bg-black/40 px-4 py-3 text-base font-clash-grotesk-regular text-black dark:text-white placeholder:text-neutral-500 transition-colors ${
                touched.subject && errors.subject
                  ? "border-red-500 user-invalid-fallback"
                  : "border-black/15 dark:border-white/20"
              }`}
            />
            {touched.subject && errors.subject && (
              <p
                id="contact-subject-error"
                className="text-xs font-clash-grotesk-regular text-red-600 dark:text-red-400"
              >
                Error: {errors.subject}
              </p>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-1.5">
            <label
              htmlFor="contact-message"
              className="font-clash-grotesk-semibold text-sm text-black dark:text-white"
            >
              Message <span aria-hidden="true">*</span>
            </label>
            <textarea
              ref={messageRef}
              id="contact-message"
              name="message"
              rows={4}
              required
              minLength={10}
              maxLength={3000}
              placeholder="Tell me about your project or idea..."
              value={values.message}
              onChange={(e) => handleChange("message", e.target.value)}
              onBlur={() => handleBlur("message")}
              aria-invalid={Boolean(touched.message && errors.message)}
              aria-describedby={
                touched.message && errors.message
                  ? "contact-message-error"
                  : undefined
              }
              className={`contact-field-control w-full min-h-[120px] rounded-xl border bg-white/70 dark:bg-black/40 px-4 py-3 text-base font-clash-grotesk-regular text-black dark:text-white placeholder:text-neutral-500 transition-colors resize-y ${
                touched.message && errors.message
                  ? "border-red-500 user-invalid-fallback"
                  : "border-black/15 dark:border-white/20"
              }`}
            />
            {touched.message && errors.message && (
              <p
                id="contact-message-error"
                className="text-xs font-clash-grotesk-regular text-red-600 dark:text-red-400"
              >
                Error: {errors.message}
              </p>
            )}
          </div>

          <div
            role="status"
            aria-live="polite"
            className="mt-4 min-h-[24px]"
          >
            {submitStatus.type === "success" && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-clash-grotesk-regular text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{submitStatus.message}</span>
              </div>
            )}
            {submitStatus.type === "error" && (
              <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-clash-grotesk-regular text-red-700 dark:text-red-300">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{submitStatus.message}</span>
              </div>
            )}
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] rounded-full border border-black/15 dark:border-white/20 bg-black text-white dark:bg-white dark:text-black px-8 py-3 font-clash-grotesk-semibold text-sm transition-all duration-300 hover:opacity-90 disabled:opacity-60 cursor-pointer max-sm:w-full"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Social Links (No LinkedIn) */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-3 max-lg:flex-col max-lg:items-stretch max-lg:gap-3">
          <FooterLink
            icon={<MailIcon />}
            title="Email"
            href={`mailto:${siteConfig.socials.email}`}
          />
          <FooterLink
            icon={<GithubIcon />}
            title="GitHub"
            href={siteConfig.socials.github}
          />
          <FooterLink
            icon={<InstagramIcon />}
            title="Instagram"
            href={siteConfig.socials.instagram}
          />
          <FooterLink
            icon={<XIcon />}
            title="X"
            href={siteConfig.socials.x}
          />
          <FooterLink
            icon={<WhatsAppIcon />}
            title="WhatsApp"
            href={siteConfig.socials.whatsapp}
          />
        </div>

        <div className="mt-16 flex items-center gap-6">
          <div className="h-px flex-1 bg-black/10 dark:bg-white/10" />
          <div className="flex items-center justify-center size-8">
            <Image
              src="/icon.svg"
              alt=""
              width={32}
              height={32}
              unoptimized
              className="object-contain rounded-lg"
            />
          </div>
          <div className="h-px flex-1 bg-black/10 dark:bg-white/10" />
        </div>

        <p className="font-clash-grotesk-regular mt-8 text-center text-black/70 dark:text-zinc-400 max-sm:text-sm max-lg:text-sm">
          Thanks for making it to the end.
        </p>

        <div className="mt-16 flex justify-between text-sm text-black/60 dark:text-zinc-500 font-clash-grotesk-regular max-sm:mt-12 max-sm:flex-col max-sm:items-center max-sm:gap-1 max-lg:mt-12 max-lg:flex-col max-lg:items-center max-lg:gap-1">
          <span>&copy; 2026 {siteConfig.name}</span>
          <span ref={builtRef}>
            {siteConfig.location} &middot; Built with Next.js &amp; GSAP
          </span>
        </div>
      </LiquidGlassCard>
    </footer>
  );
}
