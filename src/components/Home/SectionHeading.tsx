import type { ReactNode } from "react";

export type SectionTone = "projects" | "career" | "learning" | "community" | "visualizers" | "implementations";

// Use the same color families as the badges in "Inside This Portfolio."
// Small brighter accents stay visible on black without adding large colored panels.
export const sectionTones: Record<SectionTone, { accent: string; text: string; border: string }> = {
  projects: { accent: "bg-[#69B8DB]", text: "text-[#69B8DB]", border: "border-[#69B8DB]/60" },
  career: { accent: "bg-[#E6C75A]", text: "text-[#E6C75A]", border: "border-[#E6C75A]/60" },
  learning: { accent: "bg-[#A193EB]", text: "text-[#A193EB]", border: "border-[#A193EB]/60" },
  community: { accent: "bg-[#59C8A4]", text: "text-[#59C8A4]", border: "border-[#59C8A4]/60" },
  visualizers: { accent: "bg-[#69B8DB]", text: "text-[#69B8DB]", border: "border-[#69B8DB]/60" },
  implementations: { accent: "bg-[#69B8DB]", text: "text-[#69B8DB]", border: "border-[#69B8DB]/60" },
};

export default function SectionHeading({
  tone,
  id,
  children,
  showAccent = true,
}: {
  tone: SectionTone;
  showAccent?: boolean;
  id?: string;
  children: ReactNode;
}) {
  const style = sectionTones[tone];

  return (
    <h2
      id={id}
      className={`${showAccent ? "mb-6 flex items-center gap-2.5" : "mb-4"} text-[12px] font-semibold uppercase tracking-wider break-words`}
    >
      {showAccent && (
        <span
          aria-hidden="true"
          className={`h-3.5 w-1 shrink-0 rounded-full ${style.accent}`}
        />
      )}
      <span className={style.text}>{children}</span>
    </h2>
  );
}
