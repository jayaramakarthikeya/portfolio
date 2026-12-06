import { Header } from "@/components/header"
import { Item, SectionList } from "@/components/section-list"
import { LinksSection } from "@/components/links-section"
import { Highlight, HighlightsSection } from "@/components/highlights-section"

// Projects are deliberately not on the home page; they live on /projects.

const experienceItems: Item[] = [
  {
    title: "Algorized",
    role: "Software Engineer",
    description: "Software engineering at Algorized in Campbell, California.",
    href: "https://www.algorized.com/",
    image: "",
  },
  {
    title: "The Autoware Foundation",
    role: "Robotics Software Engineer",
    period: "May 2024 – Present",
    description:
      "Scaling end-to-end driving with bird's-eye-view perception, and improving localization with GNSS + IMU fusion in the open-source Autoware stack.",
    href: "https://drive.google.com/file/d/17ixYnYU9M5p4Ik1FpNxfaQZZLl2gVb9n/view?usp=sharing",
    image: "/images/autoware/eve.gif",
  },
  {
    title: "Safe Autonomy Lab",
    role: "Research Assistant",
    period: "Jan 2024 – May 2024",
    description:
      "Learned vehicle dynamics with the Koopman operator framework, and built trajectory planning and the full software stack for an autonomous go-kart that took 1st place at the autonomous go-kart competition at Purdue, ahead of UC Berkeley, UCSD and UMich.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7203382940477575170/",
    image: "/images/penn/gokart.gif",
  },
  {
    title: "Banyan Intelligence",
    role: "Software Engineer",
    period: "Jun 2022 – May 2023",
    description:
      "Built a distributed Radio Access Network simulation pipeline to 3GPP standards that secured a deal with a $2.8 billion company, and a diagnostic tool for a Qualcomm SoC that secured $1.2 million in funding.",
    href: "https://www.fsid-iisc.in/incubatees/banyan-intelligence/",
    image: "/images/bi/bi.png",
  },
]

const highlights: Highlight[] = [
  {
    text: "1st place, autonomous go-kart competition at Purdue, ahead of UC Berkeley, UCSD and UMich.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7203382940477575170/",
  },
  {
    text: "Built the 3GPP Radio Access Network simulator that secured Banyan Intelligence a deal with a $2.8 billion company.",
    href: "https://www.fsid-iisc.in/incubatees/banyan-intelligence/",
  },
  {
    text: "Built a Qualcomm SoC diagnostic tool that secured $1.2 million in funding.",
    href: "https://www.fsid-iisc.in/incubatees/banyan-intelligence/",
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
