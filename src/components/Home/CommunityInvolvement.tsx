import SectionHeading from "./SectionHeading";
import PortfolioIcon from "./PortfolioIcon";

export default function CommunityInvolvement() {
  return (
    <section id="community-involvement" className="scroll-mt-20" aria-labelledby="community-involvement-title">
      <SectionHeading tone="community" id="community-involvement-title" showAccent={false}>
        community involvement
      </SectionHeading>
      <div className="rounded-xl border border-neutral-800 bg-black p-3 sm:p-4">
        <div className="flex items-start gap-3">
          <PortfolioIcon name="community" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="break-words text-sm font-medium">Agentic AI Foundation (AAIF)</h3>
              <span className="text-[11px] text-neutral-500">2026 – present</span>
            </div>
            <p className="mt-1 text-[11px] text-neutral-500">
              Technical Working Group Participant · Linux Foundation
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs text-neutral-300 leading-relaxed">
          Attend public technical working-group meetings to learn how agentic
          AI standards, interoperability guidance, and community proposals are
          developed.
        </p>
        <a
          href="https://aaif.io/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-xs text-neutral-400 underline underline-offset-4 hover:text-white"
        >
          About AAIF <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="mt-3 rounded-xl border border-neutral-800 bg-black p-3 sm:p-4">
        <div className="flex items-start gap-3">
          <PortfolioIcon name="community" />
          <div className="min-w-0 flex-1">
            <h3 className="break-words text-sm font-medium">AGNTCon + MCPCon North America 2026</h3>
            <p className="mt-1 text-[11px] text-neutral-400">
              <time dateTime="2026-10-22">Oct 22</time>–<time dateTime="2026-10-23">23, 2026</time> · San Jose, California
            </p>
            <p className="mt-2 text-xs leading-relaxed text-neutral-300">
              Attended the conference to explore agentic engineering, MCP, multi-agent systems, evaluation, and interoperability.
            </p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2" aria-label="Conference photographs">
          {[1, 2].map((photo) => (
            <div
              key={photo}
              role="img"
              aria-label={`Conference photo ${photo} placeholder`}
              className="flex aspect-[4/3] min-w-0 items-center justify-center rounded-md border border-dashed border-neutral-700 bg-neutral-900 px-1 text-center font-mono text-[10px] text-neutral-400 sm:text-xs"
            >
              photo {photo}
            </div>
          ))}
        </div>
        <a
          href="https://events.linuxfoundation.org/archive/2026/agntcon-mcpcon-north-america/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-xs text-neutral-400 underline underline-offset-4 hover:text-white"
        >
          Conference website <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
