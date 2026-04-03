import { useScrollReveal } from "../hooks/useScrollReveal";

const skillCategories = [
  {
    title: "Frontend",
    color: "from-primary-500 to-accent-cyan",
    borderColor: "border-primary-200 dark:border-primary-800",
    skills: [
      { name: "HTML", level: 90, color: "bg-orange-500" },
      { name: "CSS", level: 85, color: "bg-primary-500" },
      { name: "JavaScript", level: 88, color: "bg-yellow-500" },
      { name: "React JS", level: 92, color: "bg-accent-cyan" },
      { name: "Redux", level: 80, color: "bg-accent-purple" },
    ],
  },
  {
    title: "Backend",
    color: "from-accent-green to-accent-cyan",
    borderColor: "border-green-200 dark:border-green-800",
    skills: [
      { name: "Node JS", level: 85, color: "bg-accent-green" },
      { name: "Express JS", level: 82, color: "bg-gray-600" },
    ],
  },
  {
    title: "Database",
    color: "from-accent-green to-primary-500",
    borderColor: "border-emerald-200 dark:border-emerald-800",
    skills: [{ name: "MongoDB", level: 80, color: "bg-emerald-500" }],
  },
];

function SkillBar({ name, level, color, delay }) {
  return (
    <div className={`animate-on-scroll stagger-${delay}`}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-[var(--text-heading)]">
          {name}
        </span>
        <span className="text-xs font-semibold text-[var(--text)]">
          {level}%
        </span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-[var(--bg-secondary)] overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-1000 ease-out`}
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef} className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      {/* Section header */}
      <div className="text-center">
        <p className="animate-on-scroll text-sm font-semibold uppercase tracking-widest text-primary-500">
          What I work with
        </p>
        <h1 className="animate-on-scroll stagger-1 mt-3 font-heading text-4xl font-bold text-[var(--text-heading)] sm:text-5xl">
          My <span className="gradient-text">Skills</span>
        </h1>
        <p className="animate-on-scroll stagger-2 mx-auto mt-4 max-w-xl text-[var(--text)]">
          Technologies and tools I use to bring ideas to life.
        </p>
      </div>

      {/* Skill cards */}
      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        {skillCategories.map((category, catIdx) => (
          <div
            key={category.title}
            className={`animate-on-scroll stagger-${catIdx + 1} rounded-2xl border ${category.borderColor} bg-[var(--card-bg)] p-6 card-hover`}
          >
            {/* Category header */}
            <div className="mb-6">
              <div
                className={`inline-block rounded-lg bg-gradient-to-r ${category.color} px-3 py-1`}
              >
                <span className="text-xs font-bold uppercase tracking-wider text-white">
                  {category.title}
                </span>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-4">
              {category.skills.map((skill, skillIdx) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={skill.color}
                  delay={Math.min(skillIdx + 1, 6)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Additional skills bubbles */}
      <div className="animate-on-scroll mt-12 text-center">
        <h2 className="font-heading text-xl font-semibold text-[var(--text-heading)]">
          Also familiar with
        </h2>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {[
            "Git",
            "GitHub",
            "REST APIs",
            "Tailwind CSS",
            "Vite",
            "VS Code",
            "Postman",
            "Model Governance",
          ].map((tool, i) => (
            <span
              key={tool}
              className={`animate-on-scroll stagger-${(i % 6) + 1} inline-block rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-1.5 text-sm font-medium text-[var(--text-heading)] transition-all hover:border-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/20`}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
