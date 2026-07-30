import { ArrowUpRight } from "lucide-react";
import { communityProfiles } from "@/data/portfolio";
import {
  GitHubIcon,
  LinkedInIcon,
  PowerBIIcon,
  TableauIcon,
} from "./icons";
import SectionHeading from "./SectionHeading";

const iconMap = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  powerbi: PowerBIIcon,
  tableau: TableauIcon,
};

const colorMap = {
  linkedin: "from-blue-500/10 to-blue-600/5 text-blue-600 dark:text-blue-400",
  github: "from-slate-500/10 to-slate-600/5 text-slate-700 dark:text-slate-300",
  powerbi: "from-amber-500/10 to-amber-600/5 text-amber-600 dark:text-amber-400",
  tableau: "from-indigo-500/10 to-indigo-600/5 text-indigo-600 dark:text-indigo-400",
};

export default function Profiles() {
  return (
    <section
      id="profiles"
      className="bg-slate-50 py-20 dark:bg-slate-900/30 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Community"
          title="Profiles & Contributions"
          description="Explore my work across professional networks and data visualization communities."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {communityProfiles.map((profile) => {
            const Icon = iconMap[profile.icon];
            const colors = colorMap[profile.icon];

            return (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-indigo-800"
              >
                <div
                  className={`absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${colors} opacity-60 blur-2xl transition-opacity group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${colors}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-500" />
                </div>

                <h3 className="relative mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {profile.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {profile.description}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
