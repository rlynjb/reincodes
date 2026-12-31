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
            <h3 className="break-words text-sm font-medium">AgentCon &amp; MCPCon 2026</h3>
            <p className="mt-1 text-[11px] text-neutral-400">
              <time dateTime="2026-10">October 2026</time> · San Jose, California
            </p>
            <p className="mt-2 text-xs leading-relaxed text-neutral-300">
              Conference attendance focused on agentic AI, MCP, and emerging AI engineering practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
