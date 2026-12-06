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
      <p className="leading-relaxed animate-fade-in-up break-words">
        I build inference for machines that share space with people. At
        Algorized I work on edge AI that gives industrial robots awareness of
        the humans around them. Previously I worked on perception and
        localization for autonomous vehicles at the Autoware Foundation and on
        learned dynamics at Penn&apos;s xLab. MS in Electrical and Systems
        Engineering, University of Pennsylvania. Off the clock I travel, mostly
        to test my own localization without GPS.
      </p>
    </header>
  )
}
