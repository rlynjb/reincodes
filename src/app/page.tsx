import Hero from "@/components/Home/Hero";
import EngineeringFoundations from "@/components/Home/EngineeringFoundations";
import CommunityInvolvement from "@/components/Home/CommunityInvolvement";
import Concepts from "@/components/Home/Concepts";
import Implementations from "@/components/Home/Implementations";
import InterviewKickstart from "@/components/Home/InterviewKickstart";
import Timeline, { type TimelineEntry } from "@/components/Home/Timeline";

const entries: TimelineEntry[] = [
  {
    id: "continuous-learning",
    year: "2026",
    dateTime: "2026",
    detail: "present",
    tone: "learning",
    content: <EngineeringFoundations />,
  },
  {
    id: "community",
    year: "2026",
    dateTime: "2026",
    detail: "present",
    tone: "community",
    content: <CommunityInvolvement />,
  },
  {
    id: "ai-education",
    year: "2025",
    dateTime: "2025",
    tone: "learning",
    content: <InterviewKickstart course="ai" />,
  },
  {
    id: "visualizers",
    year: "2025",
    dateTime: "2025",
    detail: "since Dec 2024",
    tone: "visualizers",
    content: <Concepts />,
    evidence: {
      href: "https://github.com/rlynjb/reincodes/commit/a51ee80217e1dbce7ed1214692308e2ad7c8b468",
      label: "Dec 30, 2024 · selection sort animation",
    },
  },
  {
    id: "implementations",
    year: "2025",
    dateTime: "2025",
    detail: "early year",
    tone: "implementations",
    content: <Implementations />,
    evidence: {
      href: "https://github.com/rlynjb/reincodes/commit/ffa5275abac61ce5c1c5d660ff54bec8528ccc1a",
      label: "Jan 21, 2025 · build tree data structure",
    },
  },
  {
    id: "foundations-education",
    year: "Earlier",
    tone: "learning",
    content: <InterviewKickstart course="foundations" />,
  },
];

export default function Home() {
  return (
    <div className="max-w-[720px] mx-auto px-0 sm:px-6 py-6 text-left">
      <Hero />
      <Timeline entries={entries} />
    </div>
  );
}
