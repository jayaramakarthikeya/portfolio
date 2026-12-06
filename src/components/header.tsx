import { ScrambleText } from "@/components/scramble-text"
import { MapPin, Building2 } from "lucide-react"

export function Header() {
  return (
    <header className="mb-8 space-y-4">
      <h1 className="text-3xl sm:text-4xl font-bold mb-4 animate-fade-in text-white break-words">
        <span className="inline-block">
          <ScrambleText text="Karthikeya Jayarama" />
        </span>
      </h1>
      <div className="flex flex-col gap-2 text-sm sm:text-base text-gray-400">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 shrink-0" />
          Campbell, California
        </div>
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 shrink-0" />
          Software Engineer @ Algorized
        </div>
      </div>
      <div className="space-y-4 leading-relaxed animate-fade-in-up break-words">
        <p>
          I&apos;m a software engineer building inference for machines that
          share space with people. At Algorized, I develop real-time perception
          that helps industrial robots sense and anticipate the humans around
          them.
        </p>
        <p>
          Before that, I worked on perception and localization for autonomous
          vehicles at the Autoware Foundation and on learned vehicle dynamics at
          Penn&apos;s xLab. I hold an MS in Electrical and Systems Engineering
          from the University of Pennsylvania.
        </p>
        <p className="text-gray-400">
          Off the clock, I&apos;m usually exploring a new city, losing at video
          games or catching a stand-up set: three things no model has managed
          to predict about me yet.
        </p>
      </div>
    </header>
  )
}
