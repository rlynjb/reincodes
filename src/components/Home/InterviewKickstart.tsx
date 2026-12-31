import SectionHeading, { sectionTones } from "./SectionHeading";
import PortfolioIcon from "./PortfolioIcon";

const courses = {
  foundations: {
    id: "engineering-education",
    heading: "foundations",
    context: "Front-End Software Engineer Program · Aug 2024 – Jun 2025",
    description: "Strengthening engineering fundamentals through structured study of data structures, algorithms, and system design.",
  },
  ai: {
    id: "applied-ai-education",
    heading: "applied AI education",
    context: "Applied Agentic AI Program · Aug–Nov 2025",
    description: "Studied agentic system architecture, retrieval-augmented generation, tool calling, prompt engineering, and multi-agent workflows.",
  },
} as const;

export default function InterviewKickstart({ course }: { course: keyof typeof courses }) {
  const item = courses[course];
  const titleId = item.id + "-title";
  return (
    <section id={item.id} className="scroll-mt-20" aria-labelledby={titleId}>
      <SectionHeading tone="learning" id={titleId} showAccent={false}>
        {item.heading}
      </SectionHeading>
      <div className={`rounded-xl border ${sectionTones.learning.border} ${sectionTones.learning.surface} p-3 sm:p-4`}>
        <div className="flex items-start gap-3">
          <PortfolioIcon name="graduation" />
          <div className="min-w-0 flex-1">
            <h3 className="break-words text-sm font-medium">Interview Kickstart</h3>
            <p className="mt-1 text-[11px] text-neutral-400">{item.context}</p>
            <p className="mt-2 text-xs leading-relaxed text-neutral-300">{item.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
