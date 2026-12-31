import type { ReactNode } from "react";
import { sectionTones, type SectionTone } from "./SectionHeading";

export type TimelineEntry = {
  id: string;
  year: string;
  dateTime?: string;
  detail?: string;
  tone: SectionTone;
  content: ReactNode;
  evidence?: { href: string; label: string };
};

const legend: { tone: SectionTone; label: string }[] = [
  { tone: "career", label: "career experience" },
  { tone: "projects", label: "personal projects" },
  { tone: "learning", label: "education & learning" },
  { tone: "community", label: "community involvement" },
];

// The same outline icon identifies each category in the legend and timeline.
function categoryTone(tone: SectionTone) {
  return tone === "visualizers" || tone === "implementations" ? "projects" : tone;
}

function CategoryIcon({ tone, className, solid = false }: { tone: SectionTone; className: string; solid?: boolean }) {
  const category = categoryTone(tone);

  return (
    <svg
      aria-hidden="true"
      className={`${className} ${solid ? "text-black" : sectionTones[tone].text}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {category === "career" && (
        <>
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12a22 22 0 0 0 18 0M10 13h4v2h-4z" />
        </>
      )}
      {category === "projects" && (
        <>
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="8" rx="1.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
          <path d="m16 13 5 3-3 5-5-3 3-5Z" />
        </>
      )}
      {category === "learning" && (
        <>
          <path d="m2 9 10-5 10 5-10 5L2 9ZM6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
        </>
      )}
      {category === "community" && (
        <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1" />
        </>
      )}
    </svg>
  );
}

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <>
      <ul aria-label="Timeline category legend" role="list" className="mb-12 flex list-none flex-wrap items-center justify-center gap-x-1.5 gap-y-2 p-0 text-center font-mono text-[10px] sm:mb-14 sm:text-[11px]">
        {legend.map(({ tone, label }) => (
          <li key={tone} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border ${sectionTones[tone].border} ${sectionTones[tone].surface} px-2 py-1`}>
            <CategoryIcon tone={tone} className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
            <span className={sectionTones[tone].text}>{label}</span>
          </li>
        ))}
      </ul>
      <ol aria-label="Career and engineering journey, recent milestones first" className="m-0 list-none p-0">
        {entries.map((entry, index) => {
          const last = index === entries.length - 1;
          return (
            <li
              key={entry.id}
              className="grid grid-cols-[43px_28px_minmax(0,1fr)] items-start gap-x-2 sm:grid-cols-[66px_32px_minmax(0,1fr)] sm:gap-x-3"
            >
              <div className="pt-0.5 text-right leading-tight">
                {entry.dateTime ? (
                  <time dateTime={entry.dateTime} className="font-mono text-[11px] font-medium text-neutral-300 sm:text-sm">
                    {entry.year}
                  </time>
                ) : (
                  <span className="font-mono text-[10px] text-neutral-400 sm:text-xs">{entry.year}</span>
                )}
                {entry.detail && (
                  <p className="mt-1 break-words text-[10px] leading-snug text-neutral-400 sm:text-[11px]">
                    {entry.detail}
                  </p>
                )}
              </div>
              <div aria-hidden="true" className="relative self-stretch">
                {!last && (
                  <span className="absolute bottom-2 left-1/2 top-[27px] w-px -translate-x-1/2 bg-neutral-700 sm:top-[30px]" />
                )}
                <span className={`absolute -top-1 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full ${sectionTones[entry.tone].accent} sm:-top-[6px] sm:h-8 sm:w-8`}>
                  <CategoryIcon tone={entry.tone} solid className="h-[17px] w-[17px] sm:h-[19px] sm:w-[19px]" />
                </span>
              </div>
              <div className={`min-w-0 ${last ? "" : "pb-10 sm:pb-12"}`}>
                <span className="sr-only">{legend.find(({ tone }) => tone === categoryTone(entry.tone))?.label}</span>
                {entry.content}
                {entry.evidence && (
                  <a
                    href={entry.evidence.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block break-words font-mono text-[11px] text-neutral-400 underline underline-offset-4 hover:text-white"
                  >
                    {entry.evidence.label} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
