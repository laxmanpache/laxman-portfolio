import { GraduationCap, Briefcase, Heart, Code } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import profileImg from "../assets/Laxman_profile.png";

const highlights = [
  {
    icon: Briefcase,
    title: "Experience",
    description:
      "Nearly 4 years working as a professional MERN Stack Developer, building robust web applications.",
    color:
      "bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400",
    border: "border-primary-200 dark:border-primary-800",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Bachelor's degree in Computer Science, providing a strong foundation in algorithms, data structures, and software engineering.",
    color:
      "bg-purple-50 text-accent-purple dark:bg-purple-900/30 dark:text-purple-400",
    border: "border-purple-200 dark:border-purple-800",
  },
  {
    icon: Code,
    title: "Specialization",
    description:
      "Expert in React.js with strong knowledge of the full MERN stack. Experienced in Redux state management and RESTful API design.",
    color: "bg-cyan-50 text-accent-cyan dark:bg-cyan-900/30 dark:text-cyan-400",
    border: "border-cyan-200 dark:border-cyan-800",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "A technology enthusiast always interested in learning new things. Good knowledge of model governance and best practices.",
    color: "bg-pink-50 text-accent-pink dark:bg-pink-900/30 dark:text-pink-400",
    border: "border-pink-200 dark:border-pink-800",
  },
];

export default function About() {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef} className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      {/* Section header */}
      <div className="text-center">
        <p className="animate-on-scroll text-sm font-semibold uppercase tracking-widest text-primary-500">
          Get to know me
        </p>
        <h1 className="animate-on-scroll stagger-1 mt-3 font-heading text-4xl font-bold text-[var(--text-heading)] sm:text-5xl">
          About <span className="gradient-text">Me</span>
        </h1>
      </div>

      {/* Bio */}
      <div className="animate-on-scroll stagger-2 mx-auto mt-12 max-w-3xl">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-8 sm:p-10">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            {/* Avatar */}
            <div className="shrink-0">
              <div className="h-24 w-24 rounded-2xl gradient-bg p-0.5">
                <img
                  src={profileImg}
                  alt="Laxman Pache"
                  className="h-full w-full rounded-2xl object-cover"
                />
              </div>
            </div>
            {/* Text */}
            <div className="text-center sm:text-left">
              <h2 className="font-heading text-2xl font-bold text-[var(--text-heading)]">
                Laxman Pache
              </h2>
              <p className="mt-1 text-sm font-medium text-primary-500">
                MERN Stack Developer &middot; ~4 Years Experience
              </p>
              <p className="mt-4 leading-relaxed text-[var(--text)]">
                Hi! I hold a Bachelor&apos;s degree in Computer Science. I am a
                MERN stack developer and a technology enthusiast who is always
                interested in learning new things. I have a good command on
                React.js and good knowledge of model governance. I love building
                clean, performant web applications that solve real-world
                problems.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Highlight cards */}
      <div className="mt-16 grid gap-6 sm:grid-cols-2">
        {highlights.map((item, i) => (
          <div
            key={item.title}
            className={`animate-on-scroll stagger-${i + 1} group rounded-2xl border ${item.border} bg-[var(--card-bg)] p-6 card-hover`}
          >
            <div className={`inline-flex rounded-xl p-3 ${item.color}`}>
              <item.icon size={24} />
            </div>
            <h3 className="mt-4 font-heading text-lg font-semibold text-[var(--text-heading)]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
