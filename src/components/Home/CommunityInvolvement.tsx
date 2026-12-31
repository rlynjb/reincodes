import Image from "next/image";
import SectionHeading, { sectionTones } from "./SectionHeading";

const basePath = process.env.NODE_ENV === "production" ? "/reincodes" : "";

const conferencePhotos = [
  {
    src: "/community/agntcon-mcpcon-2026-expo.webp",
    alt: "Attendees on the AGNTCon and MCPCon conference expo floor",
    width: 1536,
    height: 1024,
    position: "50% 50%",
  },
  {
    src: "/community/agntcon-mcpcon-2026-book-signing.webp",
    alt: "Conference attendees posing with the AI Agents in Kubernetes book at a signing table",
    width: 1152,
    height: 1536,
    position: "50% 28%",
  },
  {
    src: "/community/agntcon-mcpcon-2026-drawing-robot.webp",
    alt: "A robotic arm drawing a conference-themed caricature at AGNTCon and MCPCon",
    width: 863,
    height: 1536,
    position: "50% 68%",
  },
  {
    src: "/community/agntcon-mcpcon-2026-humanoid-robot.webp",
    alt: "A conference attendee posing with a humanoid robot on the AGNTCon and MCPCon expo floor",
    width: 1152,
    height: 1536,
    position: "50% 45%",
  },
];

export default function CommunityInvolvement() {
  return (
    <section id="community-involvement" className="scroll-mt-20" aria-labelledby="community-involvement-title">
      <SectionHeading tone="community" id="community-involvement-title" showAccent={false}>
        Linux Foundation · AGNTCon + MCPCon conference
      </SectionHeading>
      <div className={`rounded-xl border ${sectionTones.community.border} ${sectionTones.community.surface} p-3 sm:p-4`}>
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="break-words text-sm font-medium">
              <a href="https://aaif.io/" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59C8A4]">Agentic AI Foundation (AAIF)</a>
            </h3>
            <span className="text-[11px] text-neutral-500">2026 – present</span>
          </div>
          <p className="mt-1 text-[11px] text-neutral-500">
            Technical Working Group Participant · Linux Foundation
          </p>
        </div>
        <p className="mt-3 text-xs text-neutral-300 leading-relaxed">
          Attend public technical working-group meetings to learn how agentic
          AI standards, interoperability guidance, and community proposals are
          developed.
        </p>
      </div>
      <div className={`mt-3 rounded-xl border ${sectionTones.community.border} ${sectionTones.community.surface} p-3 sm:p-4`}>
        <div className="min-w-0">
          <h3 className="break-words text-sm font-medium">
              <a href="https://events.linuxfoundation.org/archive/2026/agntcon-mcpcon-north-america/" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59C8A4]">AGNTCon + MCPCon North America 2026</a>
            </h3>
          <p className="mt-1 text-[11px] text-neutral-400">
            Conference Attendee · <time dateTime="2026-10-22">Oct 22</time>–<time dateTime="2026-10-23">23, 2026</time> · San Jose, California
          </p>
          <p className="mt-2 text-xs leading-relaxed text-neutral-300">
            Attended the conference to explore agentic engineering, MCP, multi-agent systems, evaluation, and interoperability.
          </p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2" aria-label="Conference photographs">
          {conferencePhotos.map((photo) => (
            <a
              key={photo.src}
              href={`${basePath}${photo.src}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View full photograph: ${photo.alt} (opens in a new tab)`}
              className="group block aspect-[4/3] min-w-0 overflow-hidden rounded-md border border-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59C8A4]"
            >
              <Image
                src={`${basePath}${photo.src}`}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                className="h-full w-full object-cover transition group-hover:opacity-90"
                style={{ objectPosition: photo.position }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
