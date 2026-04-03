import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "../components/SocialIcons";
import { useScrollReveal } from "../hooks/useScrollReveal";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "pachelaxman22@gmail.com",
    href: "mailto:pachelaxman22@gmail.com",
    color:
      "bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9075873087",
    href: "tel:+919075873087",
    color:
      "bg-purple-50 text-accent-purple dark:bg-purple-900/30 dark:text-purple-400",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    href: null,
    color: "bg-pink-50 text-accent-pink dark:bg-pink-900/30 dark:text-pink-400",
  },
];

const socialLinks = [
  {
    icon: GithubIcon,
    label: "GitHub",
    href: "https://github.com/laxmanpache",
    color: "hover:border-gray-400",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/laxman-pache/",
    color: "hover:border-[#0077b5] hover:text-[#0077b5]",
  },
  {
    icon: YoutubeIcon,
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCUeWzeheVkI79Mzz4YoZiZA",
    color: "hover:border-red-500 hover:text-red-500",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:pachelaxman22@gmail.com",
    color: "hover:border-primary-500 hover:text-primary-500",
  },
];

export default function Contact() {
  const revealRef = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  function validate(form) {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    const errs = validate(data);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    const form = { name: "", email: "", message: "", [name]: value };
    const errs = validate(form);
    setErrors((prev) => {
      const updated = { ...prev };
      if (errs[name]) updated[name] = errs[name];
      else delete updated[name];
      return updated;
    });
  }

  return (
    <div ref={revealRef} className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      {/* Section header */}
      <div className="text-center">
        <p className="animate-on-scroll text-sm font-semibold uppercase tracking-widest text-primary-500">
          Get in touch
        </p>
        <h1 className="animate-on-scroll stagger-1 mt-3 font-heading text-4xl font-bold text-[var(--text-heading)] sm:text-5xl">
          Let&apos;s <span className="gradient-text">Connect</span>
        </h1>
        <p className="animate-on-scroll stagger-2 mx-auto mt-4 max-w-xl text-[var(--text)]">
          Have a project in mind or just want to say hi? I&apos;d love to hear
          from you.
        </p>
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-5">
        {/* Contact info & socials */}
        <div className="lg:col-span-2 space-y-6">
          {/* Info cards */}
          {contactInfo.map((item, i) => (
            <div
              key={item.label}
              className={`animate-on-scroll stagger-${i + 1} flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4 card-hover`}
            >
              <div className={`shrink-0 rounded-xl p-3 ${item.color}`}>
                <item.icon size={20} />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--text)]">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-sm font-semibold text-[var(--text-heading)] hover:text-primary-500 transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm font-semibold text-[var(--text-heading)]">
                    {item.value}
                  </p>
                )}
              </div>
            </div>
          ))}

          {/* Social links */}
          <div className="animate-on-scroll stagger-4">
            <p className="mb-3 text-sm font-semibold text-[var(--text-heading)]">
              Find me on
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-xl border border-[var(--border)] p-3 text-[var(--text)] transition-all duration-200 hover:bg-[var(--bg-secondary)] hover:-translate-y-1 ${s.color}`}
                  aria-label={s.label}
                >
                  <s.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div className="lg:col-span-3">
          <div className="animate-on-scroll stagger-2 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="rounded-full bg-accent-green/10 p-4">
                  <CheckCircle size={48} className="text-accent-green" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold text-[var(--text-heading)]">
                  Message Sent!
                </h3>
                <p className="mt-2 text-sm text-[var(--text)]">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  className="mt-6 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-heading)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[var(--text-heading)] mb-1.5"
                  >
                    Name <span className="text-accent-pink">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    onBlur={handleBlur}
                    className={`w-full rounded-xl border bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-heading)] outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 ${
                      errors.name ? "border-red-400" : "border-[var(--border)]"
                    }`}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[var(--text-heading)] mb-1.5"
                  >
                    Email <span className="text-accent-pink">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    onBlur={handleBlur}
                    className={`w-full rounded-xl border bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-heading)] outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 ${
                      errors.email ? "border-red-400" : "border-[var(--border)]"
                    }`}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[var(--text-heading)] mb-1.5"
                  >
                    Message <span className="text-accent-pink">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    onBlur={handleBlur}
                    className={`w-full resize-none rounded-xl border bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-heading)] outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 ${
                      errors.message
                        ? "border-red-400"
                        : "border-[var(--border)]"
                    }`}
                    placeholder="Tell me about your project or just say hello..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl gradient-bg px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
