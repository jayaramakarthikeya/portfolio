import { ScrambleText } from "@/components/scramble-text"
import { ProjectsList } from "@/components/projects-list"
import { projects } from "@/lib/projects"
import { Metadata } from "next"

export default function ProjectsPage() {
  return (
    <main className="animate-fade-in-up relative">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 text-white">
        <span className="text-accent mr-2">*</span>
        <ScrambleText text="projects" />
      </h1>

      <p className="hidden sm:block text-sm text-gray-400 mb-8">
        press{" "}
        <kbd className="px-1 py-0.5 text-xs border border-gray-700 rounded">
          /
        </kbd>{" "}
        to search • use{" "}
        <kbd className="px-1 py-0.5 text-xs border border-gray-700 rounded">
          ctrl / ⌘ j
        </kbd>{" "}
        and{" "}
        <kbd className="px-1 py-0.5 text-xs border border-gray-700 rounded">
          ctrl / ⌘ k
        </kbd>{" "}
        or{" "}
        <kbd className="px-1 py-0.5 text-xs border border-gray-700 rounded">
          ↑
        </kbd>{" "}
        and{" "}
        <kbd className="px-1 py-0.5 text-xs border border-gray-700 rounded">
          ↓
        </kbd>{" "}
        to navigate
      </p>

      <ProjectsList projects={projects} />
    </main>
  )
}

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects in robotics, machine learning and inference: visual odometry, SLAM, state estimation, autonomous racing, distributed training and diffusion models.",
  openGraph: {
    images: [{ url: "/og/home?title=projects" }],
  },
}
