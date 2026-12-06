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
        I&apos;m a software engineer at Algorized, working where robotics,
        machine learning and inference meet: taking models that learn from the
        real world and making them run reliably on real machines. Along the way
        I&apos;ve worked on end-to-end driving and GNSS + IMU localization at the
        Autoware Foundation, learned vehicle dynamics and built the software for
        a prize-winning autonomous go-kart at the Safe Autonomy Lab, and built
        radio network simulation and SoC diagnostic tooling at Banyan
        Intelligence. I studied robotics at the University of Pennsylvania. Off
        the clock I travel, mostly to test my own localization without GPS.
      </p>
    </header>
  )
}
