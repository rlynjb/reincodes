import SectionHeading, { sectionTones } from "./SectionHeading";

const roles = {
  "switch-fullstack-iii": {
    company: "Switch",
    title: "Software Engineer III · Full-Stack",
    period: "Aug 2026 – present",
    location: "Las Vegas, NV",
    description: "Build full-stack features, develop AI-assisted engineering workflows, and improve requirements refinement, design validation, and implementation handoffs.",
    tech: "React · Vue · TypeScript · Go · REST APIs",
  },
  "switch-frontend": {
    company: "Switch",
    title: "Software Engineer I–III · Front-End",
    period: "Aug 2017 – Jul 2026",
    location: "Las Vegas, NV",
    description: "Contributed to the early Customer Portal, prototyped data center cabinet and facility management applications, and developed portal features that replaced manual, paper-based order intake with online workflows. Led front-end development and ongoing enhancements for an enterprise security access review application, collaborating with a backend engineer and stakeholders.",
    tech: "Vue.js · React · Next.js · TypeScript · Quasar · D3.js · Canvas · Electron",
  },
  "earlier-experience": {
    company: "Earlier experience",
    title: "Front-End & Web Development",
    period: "2012 – 2017",
    location: "",
    employers: "JS Products · Brydan Solution · Persopo.com · Galavantier.com",
    description: "Built customer-facing web experiences across e-commerce, content management, and web application development.",
    tech: "JavaScript · PHP · Laravel · WordPress · Ember.js · Drupal",
  },
} satisfies Record<string, {
  company: string;
  title: string;
  period: string;
  location: string;
  employers?: string;
  description: string;
  tech: string;
}>;

export type CareerRole = keyof typeof roles;

export default function CareerExperience({ role }: { role: CareerRole }) {
  const item = roles[role];
  const titleId = role + "-title";
  return (
    <section id={role} className="scroll-mt-20" aria-labelledby={titleId}>
      <SectionHeading tone="career" id={titleId} showAccent={false}>
        {item.company}
      </SectionHeading>
      <article className={`rounded-xl border ${sectionTones.career.border} ${sectionTones.career.surface} p-3 sm:p-4`}>
        <h3 className="break-words text-sm font-medium">{item.title}</h3>
        <p className="mt-1 text-[11px] text-neutral-400">
          {item.period}{item.location ? " · " + item.location : ""}
        </p>
        {"employers" in item && <p className="mt-1 text-[11px] text-neutral-400">{item.employers}</p>}
        <p className="mt-2 text-xs leading-relaxed text-neutral-300">{item.description}</p>
        <p className="mt-2 break-words font-mono text-[11px] text-neutral-400">{item.tech}</p>
      </article>
    </section>
  );
}
