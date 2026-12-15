"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface CertificationItem {
  title: string;
  role?: string;
  badge: string;
  category: "Certification" | "Recognition" | "Open Source" | "Hackathon";
  date?: string;
}

const CERTIFICATIONS: CertificationItem[] = [
  // Technical certifications listed in the LinkedIn profile PDF
  {
    title: "AI Tools Workshop",
    badge: "Workshop",
    category: "Certification",
  },
  {
    title: "Mastering C++ in 13 Hours",
    badge: "Programming",
    category: "Certification",
  },
  {
    title: "Introduction to Agents",
    badge: "Artificial Intelligence",
    category: "Certification",
  },
  {
    title: "Introduction to IoT",
    badge: "Internet of Things",
    category: "Certification",
  },

  // Recognition
  {
    title: "NexFellow",
    role: "Recognized Builder",
    badge: "Builder",
    category: "Recognition",
    date: "October – November 2026",
  },

  // Open-source selections and roles
  {
    title: "Elite Coders Winter of Code",
    role: "Contributor & Project Admin",
    badge: "Current",
    category: "Open Source",
    date: "December 2026 – Present",
  },
  {
    title: "Nexus Spring of Code (NSOC)",
    role: "Selected Contributor",
    badge: "Selected",
    category: "Open Source",
    date: "November 2026 – Present",
  },
  {
    title: "Social Winter of Code (SWOC)",
    role: "Season 7 Contributor",
    badge: "Contributor",
    category: "Open Source",
    date: "October 2026 – Present",
  },
  {
    title: "Elite Coders-2026",
    role: "Contributor & Project Admin",
    badge: "Completed",
    category: "Open Source",
    date: "June – August 2026",
  },

  // Hackathon
  {
    title: "International Level Hackathon 360° 4.0",
    badge: "Hackathon",
    category: "Hackathon",
  },
];

const CATEGORY_STYLES: Record<CertificationItem["category"], string> = {
  Certification:
    "border-[var(--color-accent)]/30 text-[var(--color-accent)]",
  Recognition:
    "border-[var(--color-accent-secondary)]/40 text-[var(--color-accent-secondary)]",
  "Open Source":
    "border-[var(--color-accent-secondary)]/40 text-[var(--color-accent-secondary)]",
  Hackathon:
    "border-[var(--color-border)] text-[var(--color-text-secondary)]",
};

export default function Certifications() {
  const ref = useScrollReveal();

  return (
    <section
      id="certifications"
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
              06
            </span>
            <span className="w-3 h-px bg-[var(--color-border)] inline-block" />
            <span className="text-[12px] font-medium tracking-[0.15em] uppercase text-[var(--color-text-secondary)]">
              Certifications &amp; Achievements
            </span>
          </div>
          <p className="mt-3 text-[13px] text-[var(--color-text-secondary)] max-w-[180px] hidden md:block leading-relaxed">
            Technical learning, developer recognition, open-source programs,
            and hackathon participation.
          </p>
        </div>

        {/* List */}
        <div className="space-y-10">
          {(
            [
              "Certification",
              "Recognition",
              "Open Source",
              "Hackathon",
            ] as const
          ).map((category, categoryIndex) => {
            const items = CERTIFICATIONS.filter(
              (cert) => cert.category === category
            );

            if (items.length === 0) return null;

            return (
              <div key={category}>
                <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-secondary)]">
                  {category === "Certification"
                    ? "Technical Certifications"
                    : category === "Recognition"
                      ? "Recognition"
                      : category === "Open Source"
                        ? "Open-Source Programs"
                        : "Hackathons"}
                </h3>

                <div className="space-y-5">
                  {items.map((cert, i) => (
                    <article
                      key={`${cert.title}-${cert.role || ""}`}
                      className={`reveal-child reveal-child-${Math.min(
                        5,
                        ((categoryIndex + i) % 5) + 1
                      )} pb-5 border-b border-[var(--color-border)]/50 last:border-b-0 group`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-[1.08rem] font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors duration-200 leading-snug">
                            {cert.title}
                          </h4>

                          {cert.role && (
                            <p className="mt-1 text-[13px] text-[var(--color-accent)]">
                              {cert.role}
                            </p>
                          )}

                          {cert.date && (
                            <p className="mt-1 text-[12px] text-[var(--color-text-secondary)]">
                              {cert.date}
                            </p>
                          )}
                        </div>

                        <span
                          className={`text-[10px] font-mono uppercase tracking-[0.12em] px-2 py-1 rounded border w-fit shrink-0 ${
                            CATEGORY_STYLES[cert.category]
                          }`}
                        >
                          {cert.badge}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
