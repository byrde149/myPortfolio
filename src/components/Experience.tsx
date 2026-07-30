"use client";

import { Briefcase, MapPin } from "lucide-react";
import { useState } from "react";
import { experiences } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const [activeId, setActiveId] = useState(experiences[0].id);

  return (
    <section
      id="experience"
      className="bg-slate-50 py-20 dark:bg-slate-900/30 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career"
          title="Work Experience"
          description="A track record of delivering quantifiable impact through data and analytics."
        />

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <div className="flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {experiences.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => setActiveId(exp.id)}
                className={`shrink-0 rounded-xl border px-4 py-3 text-left transition-all lg:w-full ${
                  activeId === exp.id
                    ? "border-indigo-500 bg-indigo-50 shadow-sm dark:border-indigo-500 dark:bg-indigo-950/50"
                    : "border-slate-200 bg-white hover:border-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-indigo-800"
                }`}
              >
                <p
                  className={`text-sm font-semibold ${
                    activeId === exp.id
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  {exp.period}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {exp.company}
                </p>
              </button>
            ))}
          </div>

          <div className="relative">
            <div className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-indigo-500 via-indigo-300 to-transparent lg:block" />

            {experiences.map((exp) =>
              activeId === exp.id ? (
                <div
                  key={exp.id}
                  className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:ml-8 lg:p-8"
                >
                  <div className="flex flex-wrap items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.title}
                      </h3>
                      <p className="mt-1 font-medium text-indigo-600 dark:text-indigo-400">
                        {exp.company}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                        <span>{exp.period}</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {exp.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-slate-600 dark:text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
