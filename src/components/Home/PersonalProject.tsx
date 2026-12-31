import SectionHeading, { sectionTones } from "./SectionHeading";

type PersonalProjectDetails = {
  title: string;
  subtitle: string;
  description: string;
  focus: string;
  links?: { label: string; href: string }[];
};

const projects: Record<"dotskills" | "loomiconnect", PersonalProjectDetails> = {
  dotskills: {
    title: "DotSkills",
    subtitle: "Ongoing personal project · Private repository",
    description:
      "A private, evolving collection of reusable AI skills and a personal learning project for applying engineering principles to agentic systems.",
    focus:
      "Skill engineering · Workflow engineering · Harness engineering · MCP integration · AI evaluation & reliability",
  },
  loomiconnect: {
    title: "LoomiConnect",
    subtitle: "Blooming Insights · AI-powered e-commerce analyst",
    description:
      "Started as a hackathon project and evolved into a multi-agent e-commerce analyst that monitors performance, diagnoses issues, and recommends actionable improvements. Presents evidence-backed insights and was extended with MCP integration, evaluation, and reliability controls.",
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
      <article className={`rounded-xl border ${sectionTones.projects.border} bg-black p-3 sm:p-4`}>
        <h3 className="break-words text-sm font-medium">{item.subtitle}</h3>
        <p className="mt-2 text-xs leading-relaxed text-neutral-300">{item.description}</p>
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
