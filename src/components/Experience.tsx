 "use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface ExperienceItem {
  id: string;
  year: string;
  role: string;
  company: string;
  program?: string;
  date: string;
  duration?: string;
  location?: string;
  summary?: string;
  bullets?: string[];
  technologies?: string[];
  tags?: string[];
  isOpenSource?: boolean;
  isRecognition?: boolean;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "elite-winter-2027",
    year: "2026",
    role: "Contributor & Project Admin",
    company: "Elite Coders Winter of Code",
    date: "December 2026 – Present",
    location: "Maharashtra, India",
    isOpenSource: true,
    summary:
      "Selected as a Project Admin and Open-Source Contributor for Elite Coders Winter of Code. Supporting project coordination, contributor collaboration, and open-source development.",
    bullets: [
      "Support project coordination and contributor collaboration.",
      "Assist contributors with project-related queries and contribution workflows.",
      "Contribute code improvements, bug fixes, and documentation.",
      "Collaborate with developers and encourage community participation.",
    ],
    technologies: [
      "Open Source",
      "Git",
      "GitHub",
      "Project Coordination",
      "Code Review",
    ],
  },
  {
    id: "nsoc",
    year: "2026",
    role: "Open-Source Contributor",
    company: "Nexus Spring of Code",
    date: "November 2026 – Present",
    location: "Pune District, Maharashtra, India",
    isOpenSource: true,
    summary:
      "Selected for Nexus Spring of Code, an open-source development program focused on contributing to real-world software projects and collaborating with maintainers and developers.",
    bullets: [
      "Work with real-world software repositories.",
      "Collaborate with project maintainers and other developers.",
      "Practice collaborative development using Git and GitHub.",
      "Strengthen practical software development and problem-solving skills.",
    ],
    technologies: [
      "Open Source",
      "Git",
      "GitHub",
      "Repository Workflows",
      "Collaboration",
    ],
  },
  {
    id: "swoc",
    year: "2026",
    role: "Open-Source Contributor",
    company: "Social Winter of Code",
    program: "Season 7",
    date: "October 2026 – Present",
    location: "Pune District, Maharashtra, India",
    isOpenSource: true,
    summary:
      "Participating in Social Winter of Code Season 7 as an Open-Source Contributor, gaining practical experience in collaborative software development and industry-standard workflows.",
    bullets: [
      "Contribute to collaborative open-source development.",
      "Use Git and GitHub for version control and collaboration.",
      "Work with issue tracking, debugging, and contribution workflows.",
      "Strengthen problem-solving and teamwork skills.",
    ],
    technologies: [
      "Open Source",
      "Git",
      "GitHub",
      "Issue Tracking",
      "Debugging",
    ],
  },
  {
    id: "nexfellow",
    year: "2026",
    role: "Recognized Builder",
    company: "NexFellow",
    date: "October 2026 – November 2026",
    location: "Maharashtra, India",
    isRecognition: true,
    summary:
      "Recognized as a Builder by NexFellow.",
    technologies: ["Recognition", "Builder", "Developer Community"],
    tags: ["Recognized Builder"],
  },
  {
    id: "aaa-tech",
    year: "2026",
    role: "Frontend Developer Intern",
    company: "AAA Tech Solutions",
    date: "May 2026 – June 2026",
    duration: "2 months",
    location: "Remote",
    summary:
      "Contributed to the development of a full-stack web application, building responsive interfaces and integrating frontend features with backend services.",
    bullets: [
      "Developed responsive user interfaces using React.js and Vite.",
      "Built reusable components for navigation, courses, pricing, reviews, and enrollment.",
      "Integrated frontend applications with REST APIs using Node.js and Express.js.",
      "Worked with TiDB Cloud for database integration and data management.",
      "Implemented enrollment and contact form functionality.",
      "Contributed to admin authentication and protected dashboard features.",
      "Used Git and GitHub for version control and collaboration.",
      "Assisted with deployment and troubleshooting of API, CORS, database, and build issues.",
    ],
    technologies: [
      "React.js",
      "Vite",
      "Node.js",
      "Express.js",
      "REST APIs",
      "TiDB Cloud",
      "Git",
      "GitHub",
    ],
  },
  {
    id: "outlier",
    year: "2026",
    role: "Freelance",
    company: "Outlier",
    date: "September 2026",
    duration: "1 month",
    location: "Remote",
    summary:
      "Freelance engagement. Add a more detailed description here if you want to specify the exact work and responsibilities.",
    technologies: ["Freelance"],
  },
  {
    id: "webwide",
    year: "2026",
    role: "UI/UX & Web Development Intern",
    company: "Webwide IT Solutions LLP",
    date: "July 15, 2026 – September 15, 2026",
    duration: "2 months",
    location: "Pune District, Maharashtra, India",
    summary:
      "Gained practical experience in web development using JavaScript, React.js, Node.js, and MySQL, while working with APIs, authentication, databases, and collaborative development workflows.",
    bullets: [
      "Worked with JavaScript, React.js, and Node.js.",
      "Practiced building REST APIs and implementing authentication.",
      "Worked with MySQL and database management.",
      "Used Git and GitHub to collaborate and manage code.",
      "Debugged applications and strengthened problem-solving skills.",
    ],
    technologies: [
      "JavaScript",
      "React.js",
      "Node.js",
      "MySQL",
      "REST APIs",
      "Git",
      "GitHub",
    ],
  },
  {
    id: "elite-coders Summer Of Code-2026",
    year: "2026",
    role: "Contributor & Project Admin",
    company: "Elite Coders Summer Of Code-2026",
    date: "June 2026 – August 2026",
    duration: "3 months",
    location: "Remote",
    isOpenSource: true,
    summary:
      "Worked as a Project Admin and Open-Source Contributor, contributing to project development, repository maintenance, and community collaboration.",
    bullets: [
      "Managed project activities and maintained repositories.",
      "Reviewed and merged pull requests.",
      "Resolved issues and supported contributors.",
      "Contributed code to open-source projects.",
      "Collaborated with developers using version-control workflows.",
    ],
    technologies: [
      "Git",
      "GitHub",
      "Repository Management",
      "Pull Request Reviews",
      "Open Source",
    ],
  },
  {
    id: "omegasoft",
    year: "2026",
    role: "Full-Stack Intern",
    company: "Omegasoft Technologies Pvt. Ltd.",
    date: "January 2026 – February 2026",
    duration: "2 months",
    location: "Pune District, Maharashtra, India",
    summary:
      "Worked on frontend and backend development of web applications, including data handling, database integration, testing, and debugging.",
    bullets: [
      "Worked on frontend and backend application development.",
      "Implemented data handling and database functionality.",
      "Assisted with application testing and debugging.",
      "Helped improve application performance.",
    ],
    technologies: [
      "Frontend Development",
      "Backend Development",
      "Database Integration",
      "Testing",
      "Debugging",
    ],
  },
  {
    id: "tantrata",
    year: "2025",
    role: "Full-Stack Development Intern",
    company: "Tantrata Solution Pvt. Ltd.",
    date: "June 2025 – July 2025",
    duration: "1 month",
    location: "Pune District, Maharashtra, India",
    summary:
      "Completed a Full-Stack Development internship, gaining practical experience building web applications with HTML, CSS, JavaScript, Python Flask, and databases.",
    bullets: [
      "Developed responsive user interfaces.",
      "Worked on backend integration and database management.",
      "Practiced authentication, debugging, and REST API development.",
      "Collaborated with the development team on software projects.",
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python Flask",
      "Databases",
      "Authentication",
      "REST APIs",
    ],
  },
];

export default function Experience() {
  const ref = useScrollReveal();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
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
              03
            </span>
            <span className="w-3 h-px bg-[var(--color-border)] inline-block" />
            <span className="text-[12px] font-medium tracking-[0.15em] uppercase text-[var(--color-text-secondary)]">
              Experience
            </span>
          </div>
          <p className="mt-3 text-[13px] text-[var(--color-text-secondary)] max-w-[180px] hidden md:block leading-relaxed">
            My journey across internships, full-stack development, open-source
            programs, and developer communities.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="timeline-line absolute left-0 top-2 bottom-4 w-px bg-[var(--color-border)]"
          />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, i) => {
              const isExpanded = expandedId === exp.id;
              const hasBullets = Boolean(exp.bullets?.length);
              const tags = exp.technologies || exp.tags;

              return (
                <article
                  key={exp.id}
                  className={`timeline-entry reveal-child reveal-child-${Math.min(
                    5,
                    (i % 5) + 1
                  )} relative group`}
                >
                  {/* Timeline node */}
                  <div
                    aria-hidden="true"
                    className={`timeline-dot absolute -left-[27px] sm:-left-[35px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-[var(--color-bg)] ${
                      exp.isOpenSource
                        ? "bg-[var(--color-accent-secondary)]"
                        : exp.isRecognition
                          ? "bg-[var(--color-accent)]"
                          : "bg-[var(--color-border)]"
                    }`}
                  />

                  {/* Organization and year */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 mb-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-[1.12rem] font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors duration-200 inline-flex flex-wrap items-center gap-1.5 leading-snug">
                        {exp.company}
                      </h3>

                      {exp.isOpenSource && (
                        <span className="text-[10px] uppercase tracking-[0.14em] font-medium px-2 py-0.5 rounded border border-[var(--color-accent-secondary)]/40 text-[var(--color-accent-secondary)] bg-[var(--color-accent-secondary)]/10">
                          Open Source
                        </span>
                      )}

                      {exp.isRecognition && (
                        <span className="text-[10px] uppercase tracking-[0.14em] font-medium px-2 py-0.5 rounded border border-[var(--color-accent)]/40 text-[var(--color-accent)] bg-[var(--color-accent)]/10">
                          Recognition
                        </span>
                      )}
                    </div>

                    <span className="text-[13px] font-medium tracking-[0.1em] text-[var(--color-text)] shrink-0">
                      {exp.year}
                    </span>
                  </div>

                  {/* Role and metadata */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[var(--color-text-secondary)] mb-3 leading-relaxed">
                    <span className="font-medium text-[var(--color-accent)]">
                      {exp.role}
                    </span>

                    {exp.program && (
                      <>
                        <span className="text-[var(--color-border)]">·</span>
                        <span>{exp.program}</span>
                      </>
                    )}

                    <span className="text-[var(--color-border)]">·</span>
                    <span>{exp.date}</span>

                    {exp.duration && (
                      <>
                        <span className="text-[var(--color-border)]">·</span>
                        <span>{exp.duration}</span>
                      </>
                    )}

                    {exp.location && (
                      <>
                        <span className="text-[var(--color-border)]">·</span>
                        <span>{exp.location}</span>
                      </>
                    )}
                  </div>

                  {/* Summary */}
                  {exp.summary && (
                    <p className="text-[15px] text-[var(--color-text-secondary)] leading-relaxed max-w-[620px] mb-3">
                      {exp.summary}
                    </p>
                  )}

                  {/* Expandable details */}
                  {hasBullets && (
                    <div className="mb-3">
                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.08em] uppercase text-[var(--color-accent)] hover:underline cursor-pointer transition-colors py-1"
                        aria-expanded={isExpanded}
                        aria-controls={`experience-details-${exp.id}`}
                      >
                        <span>
                          {isExpanded ? "Hide details" : "View details"}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-block transition-transform duration-200 ${
                            isExpanded ? "-rotate-90" : "translate-x-0.5"
                          }`}
                        >
                          {isExpanded ? "←" : "→"}
                        </span>
                      </button>

                      {isExpanded && (
                        <ul
                          id={`experience-details-${exp.id}`}
                          className="mt-3 space-y-2 border-l border-[var(--color-border)] pl-4 max-w-[620px] animate-fadeIn"
                        >
                          {exp.bullets?.map((bullet) => (
                            <li
                              key={bullet}
                              className="text-[14px] text-[var(--color-text-secondary)] leading-relaxed flex items-start gap-2"
                            >
                              <span className="text-[var(--color-accent)] mt-1.5 text-[10px]">
                                •
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {/* Technologies and tags */}
                  {tags && tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {tags.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono tracking-wide px-2 py-0.5 rounded bg-[var(--color-border-subtle)] text-[var(--color-text-secondary)] border border-[var(--color-border)]/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
