import { NavLink } from "react-router-dom";
import { Mail, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon, YoutubeIcon } from "./SocialIcons";

const socials = [
  { href: "https://github.com/laxmanpache", icon: GithubIcon, label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/laxman-pache/",
    icon: LinkedinIcon,
    label: "LinkedIn",
  },
  {
    href: "https://www.youtube.com/channel/UCUeWzeheVkI79Mzz4YoZiZA",
    icon: YoutubeIcon,
    label: "YouTube",
  },
];

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <span className="font-heading text-xl font-bold gradient-text">
              Laxman Pache
            </span>
            <p className="mt-1 text-sm text-[var(--text)]">
              MERN Stack Developer
            </p>
          </div>

          {/* Quick nav */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-4">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className="text-sm text-[var(--text)] hover:text-primary-500 transition-colors"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social icons */}
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-[var(--text)] hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                aria-label={s.label}
              >
                <s.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-[var(--border)] text-center text-sm text-[var(--text)]">
          <p className="flex items-center justify-center gap-1">
            &copy; {new Date().getFullYear()} Laxman Pache.
          </p>
        </div>
      </div>
    </footer>
  );
}
