import SectionHeading, { sectionTones } from "./SectionHeading";
import PortfolioIcon from "./PortfolioIcon";

type LearningItem = {
  title: string;
  icon: "graduation" | "certificate" | "book";
  context: string;
  description: string;
};

const learning: LearningItem[] = [
  {
    title: "Model Context Protocol Associate (MCPA)",
    icon: "certificate",
    context: "Certification preparation in progress",
    description:
      "Studying MCP architecture, client-server interactions, security, and trust boundaries.",
  },
];

export default function EngineeringFoundations() {
  return (
    <section id="engineering-foundations" className="scroll-mt-20" aria-labelledby="engineering-foundations-title">
      <SectionHeading tone="learning" id="engineering-foundations-title" showAccent={false}>
        Linux Foundation · MCPA certification
      </SectionHeading>
      <div className={`rounded-xl border ${sectionTones.learning.border} ${sectionTones.learning.surface} p-3 sm:p-4`}>
        <div className="divide-y divide-neutral-800">
          {learning.map((item) => (
            <div key={item.title} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              <PortfolioIcon name={item.icon} />
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-sm font-medium">{item.title}</h3>
                <p className="mt-1 text-[11px] text-neutral-500">
                  {item.context}
                </p>
                <p className="mt-2 text-xs text-neutral-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
