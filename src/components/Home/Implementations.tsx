import SectionHeading, { sectionTones } from "./SectionHeading";
import { IMPLEMENTATIONS } from "./conceptsData";

export default function Implementations() {
  return (
    <section id="from-scratch-implementations" className="scroll-mt-20">
      <SectionHeading tone="implementations" showAccent={false}>
        DSA implementations from scratch
      </SectionHeading>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {IMPLEMENTATIONS.map((impl) => (
          <a
            key={impl.href + impl.title}
            href={impl.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex flex-col gap-2 p-3 rounded-md border ${sectionTones.implementations.border} ${sectionTones.implementations.surface} hover:border-[#69B8DB] hover:bg-neutral-900 transition-colors group`}
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 shrink-0 bg-neutral-950 rounded-md border border-neutral-800 flex items-center justify-center font-mono text-[11px] text-neutral-500 group-hover:text-neutral-300 transition-colors">
                {"</>"}
              </div>
              {impl.wip ? (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-950 text-amber-400 font-medium">
                  wip
                </span>
              ) : (
                <span className="text-neutral-700 group-hover:text-neutral-400 transition-colors text-sm">↗</span>
              )}
            </div>
            <span className="break-words text-sm font-mono text-neutral-300">{impl.title}</span>
            {!impl.wip && (
              <span className="break-words text-[11px] text-neutral-400 font-mono">{impl.meta}</span>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
