import SectionHeading, { sectionTones } from "./SectionHeading";

type PersonalProjectDetails = {
  title: string;
  subtitle?: string;
  description: string;
  focus: string;
  links?: { label: string; href: string }[];
};

const projects: Record<"dotskills" | "loomiconnect", PersonalProjectDetails> = {
  dotskills: {
    title: "DotSkills",
    description:
      "An evolving collection of reusable AI skills and a personal learning project for applying engineering principles to agentic systems.",
    focus:
      "Skill engineering · Workflow engineering · Harness engineering · MCP integration · AI evaluation & reliability",
  },
  loomiconnect: {
    title: "LoomiConnect",
    subtitle: "Blooming Insights · AI-powered e-commerce analyst",
    description:
      "A hackathon project to gain hands-on experience building a multi-agent e-commerce system that monitors performance, diagnoses issues, and recommends actionable improvements.",
    focus: "Next.js · React · TypeScript · Anthropic Claude · MCP · Agent orchestration · AI evaluation",
    links: [
      { label: "Live app", href: "https://blooming-insights.vercel.app/" },
      { label: "GitHub repository", href: "https://github.com/rlynjb/blooming_insights" },
    ],
  },
};

export default function PersonalProject({ project }: { project: keyof typeof projects }) {
  const item = projects[project];
  const titleId = project + "-title";

  return (
    <section id={project} className="scroll-mt-20" aria-labelledby={titleId}>
      <SectionHeading tone="projects" id={titleId} showAccent={false}>
        {item.title}
      </SectionHeading>
      <article className={`rounded-xl border ${sectionTones.projects.border} ${sectionTones.projects.surface} p-3 sm:p-4`}>
        {item.subtitle && (
          <h3 className="break-words text-sm font-medium">{item.subtitle}</h3>
        )}
        <p className={`${item.subtitle ? "mt-2 " : ""}text-xs leading-relaxed text-neutral-300`}>{item.description}</p>
        <p className="mt-2 break-words font-mono text-[11px] text-neutral-400">{item.focus}</p>
        {item.links && (
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            {item.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#69B8DB] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69B8DB]"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </article>
    </section>
  );
}
