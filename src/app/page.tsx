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
      "Building real-time perception and signal-processing pipelines for people sensing: GPU-accelerated, multimodal radar and Wi-Fi systems optimized for low-latency deployment on edge GPUs and NPUs, so industrial robots can anticipate the people around them.",
    href: "https://www.algorized.com/",
    image: "",
  },
  {
    title: "The Autoware Foundation",
    role: "Robotics Software Engineer",
    period: "Jun 2024 – Jul 2025",
    description:
      "Reduced 3D detection and HD-mapping latency by 32% with quantization and TensorRT, and built the multi-camera and lidar data pipeline behind real-time bird's-eye-view fusion.",
    href: "https://www.youtube.com/watch?v=0vtvaOf4Hbo",
    image: "",
  },
  {
    title: "xLab, University of Pennsylvania",
    role: "Research Assistant",
    period: "Jan 2024 – Jul 2025",
    description:
      "Learned vehicle dynamics with Koopman operators for fast model-predictive control, and built the planning for an autonomous go-kart that cut race time by 26%.",
    href: "https://www.youtube.com/watch?v=pdBTIgp2APQ",
    image: "",
  },
  {
    title: "Banyan Intelligence",
    role: "Software Engineer",
    period: "Jun 2022 – May 2023",
    description:
      "Designed a radio access network simulator from scratch for ML-driven handover: E2 node simulation connected to a near-real-time RIC with a 1 ms control loop, used to test handover algorithms across NS-3 network scenarios, which helped secure a deal with a $2.8 billion company.",
    href: "https://www.fsid-iisc.in/incubatees/banyan-intelligence/",
    image: "",
  },
]

const highlights: Highlight[] = [
  {
    text: "Best of CES 2026: Algorized's Predictive Safety Engine, showcased with KUKA and Texas Instruments.",
    image: "/images/algorized/ces-2026.jpg",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7414968801550794752/",
  },
  {
    text: "Demonstrated learning-enabled multi-camera and lidar BEV fusion to the president of TIER IV North America at Penn's Autoware Center of Excellence.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7318785614647070720/",
    video: "/videos/bev-fusion.mp4",
    image: "/images/autoware/bev-fusion.jpg",
  },
  {
    text: "1st place in both the Open and Reactive categories at the 2024 National Autonomous Go\u2011Karting Series.",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7201225126917328897/",
    image: "/images/penn/gokart.gif",
  },
  {
    text: "GNSS alone is noisy and an IMU alone drifts, so I fused them with an Extended Kalman Filter in ROS\u00a02, giving the Autoware vehicle accurate localization for autonomous navigation.",
    href: "https://www.youtube.com/watch?v=0vtvaOf4Hbo",
    image: "/images/autoware/eve.gif",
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
