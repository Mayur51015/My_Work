"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface OpenSourceItem {
  title: string;
  role: string;
  date: string;
  description: string;
  tags: string[];
  status?: "Current" | "Completed" | "Selected";
}

const OPEN_SOURCE_ITEMS: OpenSourceItem[] = [
  {
    title: "Elite Coders Winter of Code-2027",
    role: "Contributor & Project Admin",
    date: "December 2026 – Present",
    status: "Current",
    description:
      "Selected as a Project Admin and Open-Source Contributor for Elite Coders Winter of Code. Supporting project coordination and contributor collaboration throughout the program while contributing to open-source development.",
    tags: [
      "Project Coordination",
      "Contributor Support",
      "Open-Source Contributions",
      "Bug Fixes",
      "Documentation",
      "Git & GitHub",
    ],
  },
  {
    title: "Nexus Spring of Code (NSOC)",
    role: "Contributor",
    date: "November 2026 – Present",
    status: "Current",
    description:
      "Selected for Nexus Spring of Code, an open-source development program focused on contributing to real-world software projects. The program provides opportunities to collaborate with maintainers and developers, work with real-world repositories, and strengthen collaborative development skills using Git and GitHub.",
    tags: [
      "Selected Contributor",
      "Real-World Repositories",
      "Git & GitHub",
      "Maintainer Collaboration",
    ],
  },
  {
    title: "Social Winter of Code (SWOC)",
    role: "Season 7 Contributor",
    date: "October 2026 – Present",
    status: "Current",
    description:
      "Participating in Social Winter of Code Season 7 as an Open-Source Contributor. Building experience in collaborative software development and industry-standard practices through Git, GitHub, issue tracking, debugging, and contribution workflows.",
    tags: [
      "Season 7",
      "Open Source",
      "Issue Tracking",
      "Debugging",
      "Git & GitHub",
      "Teamwork",
    ],
  },
  {
    title: "Elite Coders Summer Of Code-2026",
    role: "Contributor & Project Admin",
    date: "June 2026 – August 2026",
    status: "Completed",
    description:
      "Worked as a Project Admin and Open-Source Contributor, contributing to project development and community collaboration. Responsibilities included managing project activities, reviewing and merging pull requests, resolving issues, supporting contributors, maintaining project repositories, and contributing code to open-source solutions.",
    tags: [
      "Project Administration",
      "Pull Request Reviews",
      "Repository Management",
      "Issue Resolution",
      "Contributor Support",
      "Git & GitHub",
    ],
  },
];

export default function OpenSource() {
  const ref = useScrollReveal();

  return (
    <section
      id="opensource"
      className="section-divider py-24 px-6 scroll-mt-20"
    >
      <div
        ref={ref}
        className="reveal max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 md:gap-16"
      >
        {/* Section label */}
        <div className="pt-1">
          <div className="reveal-number inline-flex items-center gap-2">
            <span className="text-[12px] font-semibold tracking-[0.18em] text-[var(--color-accent)]">
              05
            </span>
            <span className="w-3 h-px bg-[var(--color-border)] inline-block" />
            <span className="text-[12px] font-medium tracking-[0.15em] uppercase text-[var(--color-text-secondary)]">
              Open Source
            </span>
          </div>
          <p className="mt-3 text-[13px] text-[var(--color-text-secondary)] max-w-[180px] hidden md:block leading-relaxed">
            Open-source contributions, project administration, and collaboration
            with developer communities.
          </p>
        </div>

        {/* Open-source program list */}
        <div className="space-y-8">
          {OPEN_SOURCE_ITEMS.map((item, i) => (
            <article
              key={item.title}
              className={`reveal-child reveal-child-${Math.min(
                5,
                i + 1
              )} pb-6 border-b border-[var(--color-border)]/50 last:border-b-0 group`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-[1.12rem] font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[var(--color-accent)]">
                    {item.role}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <span className="text-[12px] text-[var(--color-text-secondary)]">
                    {item.date}
                  </span>
                  {item.status && (
                    <span
                      className={`inline-block text-[10px] tracking-[0.12em] uppercase px-2 py-0.5 rounded border font-medium ${
                        item.status === "Current"
                          ? "border-[var(--color-accent-secondary)]/40 text-[var(--color-accent-secondary)] bg-[var(--color-accent-secondary)]/10"
                          : "border-[var(--color-border)] text-[var(--color-text-secondary)]"
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-[15px] text-[var(--color-text-secondary)] leading-relaxed max-w-[680px] mb-3">
                {item.description}
              </p>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono tracking-wide px-2 py-0.5 rounded bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] border border-[var(--color-border)]/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
