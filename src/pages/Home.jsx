import { Mail, ArrowRight, Download, Sparkles } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "../components/SocialIcons";
import { Link } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";
import profileImg from "../assets/Laxman_profile.png";

const socials = [
  {
    href: "https://github.com/laxmanpache",
    icon: GithubIcon,
    label: "GitHub",
    color: "hover:text-[#333] dark:hover:text-white",
  },
  {
    href: "https://www.linkedin.com/in/laxman-pache/",
    icon: LinkedinIcon,
    label: "LinkedIn",
    color: "hover:text-[#0077b5]",
  },
  {
    href: "https://www.youtube.com/channel/UCUeWzeheVkI79Mzz4YoZiZA",
    icon: YoutubeIcon,
    label: "YouTube",
    color: "hover:text-[#ff0000]",
  },
];

export default function Home() {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef}>
      {/* Hero Section */}
      <section className="relative min-h-[calc(100dvh-5rem)] flex items-center justify-center overflow-hidden px-6">
        {/* Animated background blobs */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary-400/20 blur-3xl animate-float" />
          <div
            className="absolute top-1/3 -right-32 h-80 w-80 rounded-full bg-accent-purple/20 blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-accent-pink/15 blur-3xl animate-float"
            style={{ animationDelay: "4s" }}
          />
          <div
            className="absolute top-1/4 left-1/2 h-64 w-64 rounded-full bg-accent-cyan/10 blur-3xl animate-float"
            style={{ animationDelay: "3s" }}
          />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          {/* Avatar placeholder */}
          <div className="animate-on-scroll mx-auto mb-8 inline-flex">
            <div className="relative">
              <div className="h-32 w-32 rounded-full gradient-bg p-1 animate-glow">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--bg)] text-4xl font-bold font-heading text-primary-600">
                  <img
                    src={profileImg}
                    alt="Laxman Pache"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -right-2 -bottom-1 rounded-full bg-accent-green p-1.5 ring-4 ring-[var(--bg)]">
                <Sparkles size={14} className="text-white" />
              </div>
            </div>
          </div>

          {/* Heading */}
          <h1 className="animate-on-scroll stagger-2 mt-4 font-heading text-4xl font-extrabold leading-tight tracking-tight text-[var(--text-heading)] sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="gradient-text">Laxman Pache</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-on-scroll stagger-3 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text)] sm:text-xl">
            A passionate{" "}
            <span className="font-semibold text-[var(--text-heading)]">
              MERN Stack Developer
            </span>{" "}
            with nearly{" "}
            <span className="font-semibold text-primary-500">4 years</span> of
            experience building web applications. Technology enthusiast who
            loves learning new things.
          </p>

          {/* CTA Buttons */}
          <div className="animate-on-scroll stagger-4 mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-xl gradient-bg px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 cursor-pointer"
            >
              View Projects
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-6 py-3 text-sm font-semibold text-[var(--text-heading)] transition-all duration-200 hover:border-primary-300 hover:bg-primary-50 hover:-translate-y-0.5 cursor-pointer dark:hover:bg-primary-900/20"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>

          {/* Social links */}
          <div className="animate-on-scroll stagger-5 mt-10 flex items-center justify-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-xl text-[var(--text)] transition-all duration-200 hover:bg-[var(--bg-secondary)] hover:-translate-y-1 ${s.color}`}
                aria-label={s.label}
              >
                <s.icon size={22} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            {
              value: "~4",
              label: "Years Experience",
              color: "text-primary-500",
            },
            {
              value: "MERN",
              label: "Stack Expertise",
              color: "text-accent-purple",
            },
            {
              value: "BE",
              label: "Computer Science",
              color: "text-accent-cyan",
            },
            { value: "∞", label: "Curiosity", color: "text-accent-pink" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`animate-on-scroll stagger-${i + 1} rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-6 text-center card-hover`}
            >
              <div className={`font-heading text-3xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-[var(--text)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
