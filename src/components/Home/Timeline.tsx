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

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <>
      <hr className="mb-12 border-0 border-t border-neutral-800 sm:mb-[72px]" />
      <ul aria-label="Timeline color legend" role="list" className="mb-12 flex list-none flex-wrap items-center gap-x-4 gap-y-2.5 p-0 font-mono text-[11px] sm:mb-14 sm:gap-x-5">
        {legend.map(({ tone, label }) => (
          <li key={tone} className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${sectionTones[tone].accent}`} />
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
              className="grid grid-cols-[43px_12px_minmax(0,1fr)] items-start gap-x-2 sm:grid-cols-[66px_18px_minmax(0,1fr)] sm:gap-x-3"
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
                  <span className="absolute -bottom-[9px] left-1/2 top-[9px] w-px -translate-x-1/2 bg-neutral-700" />
                )}
                <span className={`absolute left-1/2 top-[4px] h-[11px] w-[11px] -translate-x-1/2 rounded-full ${sectionTones[entry.tone].accent} ${index === 0 ? "ring-4 ring-[#A193EB]/20" : "ring-2 ring-black"}`} />
              </div>
              <div className={`min-w-0 ${last ? "" : "pb-10 sm:pb-12"}`}>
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
