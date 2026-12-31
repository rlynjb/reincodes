import Hero from "@/components/Home/Hero";
import EngineeringFoundations from "@/components/Home/EngineeringFoundations";
import CommunityInvolvement from "@/components/Home/CommunityInvolvement";
import Concepts from "@/components/Home/Concepts";
import Implementations from "@/components/Home/Implementations";
import InterviewKickstart from "@/components/Home/InterviewKickstart";
import CareerExperience from "@/components/Home/CareerExperience";
import Timeline, { type TimelineEntry } from "@/components/Home/Timeline";
import PersonalProject from "@/components/Home/PersonalProject";

const entries: TimelineEntry[] = [
  {
    id: "dotskills",
    year: "2026",
    dateTime: "2026",
    detail: "present",
    tone: "projects",
    content: <PersonalProject project="dotskills" />,
  },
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
    id: "switch-fullstack-iii",
    year: "2026",
    dateTime: "2026-08",
    detail: "present",
    tone: "career",
    content: <CareerExperience role="switch-fullstack-iii" />,
  },
  {
    id: "loomiconnect",
    year: "2026",
    dateTime: "2026-05-28",
    detail: "May 28–Jun 4",
    tone: "projects",
    content: <PersonalProject project="loomiconnect" />,
    evidence: {
      href: "https://github.com/rlynjb/blooming_insights/commit/a635ee598681a9cbe0f29f2e8dd3e174d043c054",
      label: "May 27, 2026 · initial commit",
    },
  },
  {
    id: "ai-education",
    year: "2025",
    dateTime: "2025-08",
    detail: "Aug–Nov",
    tone: "learning",
    content: <InterviewKickstart course="ai" />,
  },
  {
    id: "visualizers",
    year: "2024",
    dateTime: "2024-08",
    detail: "Aug – Jun 2025",
    tone: "visualizers",
    content: <Concepts />,
    evidence: {
      href: "https://github.com/rlynjb/reincodes/commit/a51ee80217e1dbce7ed1214692308e2ad7c8b468",
      label: "Dec 30, 2024 · selection sort animation",
    },
  },
  {
    id: "implementations",
    year: "2024",
    dateTime: "2024-08",
    detail: "Aug – Jun 2025",
    tone: "implementations",
    content: <Implementations />,
    evidence: {
      href: "https://github.com/rlynjb/reincodes/commit/ffa5275abac61ce5c1c5d660ff54bec8528ccc1a",
      label: "Jan 21, 2025 · build tree data structure",
    },
  },
  {
    id: "foundations-education",
    year: "2024",
    dateTime: "2024-08",
    detail: "Aug – Jun 2025",
    tone: "learning",
    content: <InterviewKickstart course="foundations" />,
  },
  {
    id: "switch-frontend",
    year: "2017",
    dateTime: "2017-08",
    detail: "– 2026",
    tone: "career",
    content: <CareerExperience role="switch-frontend" />,
  },
  {
    id: "earlier-experience",
    year: "2012",
    dateTime: "2012",
    detail: "– 2017",
    tone: "career",
    content: <CareerExperience role="earlier-experience" />,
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
