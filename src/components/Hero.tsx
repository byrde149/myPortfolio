import { ArrowDown, BarChart3, Download, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import {
  GitHubIcon,
  LinkedInIcon,
  PowerBIIcon,
  TableauIcon,
} from "./icons";

const socialLinks = [
  {
    href: personalInfo.social.linkedin,
    label: "LinkedIn",
    icon: LinkedInIcon,
  },
  {
    href: personalInfo.social.github,
    label: "GitHub",
    icon: GitHubIcon,
  },
  {
    href: personalInfo.social.powerBi,
    label: "Power BI Community",
    icon: PowerBIIcon,
  },
  {
    href: personalInfo.social.tableau,
    label: "Tableau Public",
    icon: TableauIcon,
  },
  {
    href: `mailto:${personalInfo.email}`,
    label: "Email",
    icon: Mail,
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/20" />
        <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-500/15" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300">
            <BarChart3 className="h-4 w-4" />
            Available for new opportunities
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            {personalInfo.name}
          </h1>

          <p className="mt-4 text-xl font-semibold text-indigo-600 dark:text-indigo-400 sm:text-2xl">
            {personalInfo.title}
          </p>

          <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400 sm:text-xl">
            {personalInfo.subtitle}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/40 sm:w-auto"
            >
              Explore Projects
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-8 py-3.5 text-base font-semibold text-slate-700 transition-all hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-400 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-indigo-500 dark:hover:bg-indigo-950 dark:hover:text-indigo-400"
              >
                <Icon className="h-5 w-5 transition-transform group-hover:scale-110" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
