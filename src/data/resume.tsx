import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

export const DATA = {
  name: "Waseem Abdalla",
  initials: "WA",
  url: "https://waseemabdalla.com",
  location: "Richmond, VA",
  locationLink: "https://www.google.com/maps/place/richmond+va",

  description:
    "Sales Engineer & Solutions Engineer — I turn complex software into clear, compelling business outcomes through discovery, demos, and automation.",

  summary:
    "Customer-facing Sales Engineer with a B.S. in Cybersecurity and hands-on experience across the full pre-sales lifecycle: discovery, solution mapping, demos, technical validation, and onboarding. I specialize in translating complex systems into plain language for non-technical stakeholders and tying features to outcomes like time saved, risk reduced, and revenue gained. I actively build and ship SaaS products, giving me strong technical depth alongside clear business communication.",

  avatarUrl: "/me.png",
  resumePdfUrl: "/resume.pdf",

  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "Go", icon: Golang },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "Java", icon: Java },
    { name: "C#", icon: Csharp },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],

  contact: {
    email: "waseemabdalla97@gmail.com",
    tel: "+16153202018",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/waseemabdalla",
        icon: Icons.github,
        navbar: false,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/waseem-abdalla-57848b333",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:waseemabdalla97@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Maximus",
      href: "https://maximus.com",
      location: "Richmond, VA",
      title: "Document Processing Administrator",
      logoUrl: "/maximus.png",
      start: "Jul 2025",
      end: "Present",
      description:
        "Operate and maintain high-volume document processing workflows with strict accuracy and compliance requirements. Perform root-cause analysis on data discrepancies, communicate findings clearly, and collaborate with technical teams to resolve issues and improve processing reliability.",
    },
    {
      company: "Globe Life Liberty National",
      href: "https://globelifeinsurance.com",
      location: "Richmond, VA",
      title: "Sales Agent → Supervisor",
      logoUrl: "/globe-life.png",
      start: "Jan 2024",
      end: "Jun 2025",
      description:
        "Delivered 10–20 customer-facing product demos per day, translating complex policy details into simple explanations. Ran discovery conversations, managed pipeline in CRM systems, and followed up through close. Promoted to Supervisor and trained new agents to improve demo clarity and close rates.",
    },
    {
      company: "Old Dominion University",
      href: "https://odu.edu",
      location: "Norfolk, VA",
      title: "IT Support Technician",
      logoUrl: "/odu.png",
      start: "Jan 2023",
      end: "Dec 2023",
      description:
        "Supported 100+ users weekly by diagnosing network, VPN, hardware, and software issues. Acted as the bridge between technical systems and non-technical users, ensuring clear communication and fast resolution.",
    },
  ],

  education: [
    {
      school: "Old Dominion University",
      href: "https://odu.edu",
      degree: "Bachelor of Science in Cybersecurity",
      logoUrl: "/odu.png",
      start: "2021",
      end: "2024",
    },
    {
      school: "Richard Bland College",
      href: "https://rbc.edu",
      degree: "Associate of Science in Computer Science",
      logoUrl: "/rbc.png",
      start: "2019",
      end: "2021",
    },
  ],

  projects: [
    {
      title: "RoomRoute",
      href: "https://roomroute.net/",
      dates: "2025 – Present",
      active: true,
      description:
        "Built and launched a production AI virtual staging platform that helps real estate agents transform empty or outdated rooms into buyer-ready listings in seconds. Agents upload listing photos, choose a style, and generate MLS-ready staged images instantly — reducing staging costs and turnaround time while helping listings stand out.",
      technologies: [
        "Next.js",
        "TypeScript",
        "AI Image Generation",
        "Cloud Storage",
        "TailwindCSS",
        "Stripe",
      ],
      links: [
        {
          type: "Website",
          href: "https://roomroute.net/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Dexava",
      href: "https://dexava.com",
      dates: "2024 – Present",
      active: true,
      description:
        "AI-powered proposal and invoice generator that helps service businesses create professional documents in minutes. Built with a focus on usability, conversion, and real-world customer feedback.",
      technologies: [
        "Next.js",
        "TypeScript",
        "AI/ML",
        "PDF Generation",
        "PostgreSQL",
        "TailwindCSS",
        "Stripe",
      ],
      links: [
        {
          type: "Website",
          href: "https://dexava.com",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/waseemabdalla/dexava",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "TradeJobHub",
      href: "https://tradejobhub.com",
      dates: "2024 – Present",
      active: true,
      description:
        "Niche job board SaaS connecting skilled trades professionals with employers actively hiring. Designed around real hiring pain points discovered through direct customer conversations.",
      technologies: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Stripe",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://tradejobhub.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],

  hackathons: [
    {
      title: "Background",
      description:
        "Before fully committing to tech, I pursued competitive soccer internationally — playing in Spain, Poland, Portugal, and New Zealand. That experience shaped how I work today: staying composed under pressure, adapting quickly to new environments, and communicating clearly across different cultures. The same mindset now carries into my work as a Sales Engineer — whether it’s handling live demos, navigating objections, or building trust with customers.",
    },
  ],
} as const;
