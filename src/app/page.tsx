import { Header } from "@/components/header"
import { Item, SectionList } from "@/components/section-list"
import { LinksSection } from "@/components/links-section"
import { Highlight, HighlightsSection } from "@/components/highlights-section"

// Projects are deliberately not on the home page; they live on /projects.

const experienceItems: Item[] = [
  {
    title: "Algorized",
    role: "Software Engineer",
    period: "Aug 2025 – Present",
    description:
      "Edge inference for people-sensing AI that lets industrial robots anticipate human movement, from radar and Wi-Fi signal processing to models deployed on GPUs and NPUs.",
    href: "https://www.algorized.com/",
    image: "",
  },
  {
    title: "The Autoware Foundation",
    role: "Robotics Software Engineer",
    period: "Jun 2024 – Jul 2025",
    description:
      "Reduced 3D detection and HD-mapping latency by 32% with quantization and TensorRT, and built the multi-camera and lidar data pipeline behind real-time bird's-eye-view fusion.",
    href: "https://drive.google.com/file/d/17ixYnYU9M5p4Ik1FpNxfaQZZLl2gVb9n/view?usp=sharing",
    image: "/images/autoware/eve.gif",
  },
  {
    title: "xLab, University of Pennsylvania",
    role: "Research Assistant",
    period: "Jan 2024 – Jul 2025",
    description:
      "Learned vehicle dynamics with Koopman operators for fast model-predictive control, and built the planning for an autonomous go-kart that cut race time by 26%.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7203382940477575170/",
    image: "/images/penn/gokart.gif",
  },
  {
    title: "Banyan Intelligence",
    role: "Software Engineer",
    period: "Jun 2022 – May 2023",
    description:
      "Architected a RAN simulator with ML-driven handover, which helped secure a deal with a $2.8 billion company.",
    href: "https://www.fsid-iisc.in/incubatees/banyan-intelligence/",
    image: "/images/bi/bi.png",
  },
]

const highlights: Highlight[] = [
  {
    text: "Algorized's Predictive Safety Engine, shown with KUKA and Texas Instruments, named Best of CES 2026.",
    href: "https://www.algorized.com/",
  },
  {
    text: "1st place in both categories at the 2024 Autonomous Karting Series, Purdue, ahead of UC Berkeley and UCSD.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7203382940477575170/",
  },
  {
    text: "32% lower perception latency on autonomous vehicles through quantization and TensorRT.",
    href: "https://drive.google.com/file/d/17ixYnYU9M5p4Ik1FpNxfaQZZLl2gVb9n/view?usp=sharing",
  },
]

export default function HomePage() {
  return (
    <>
      <Header />
      <LinksSection />
      <SectionList title="experience" items={experienceItems} />
      <HighlightsSection items={highlights} />
    </>
  )
}
