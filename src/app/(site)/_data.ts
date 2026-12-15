// Content for the portfolio pages. Edit here; the pages read from this file.
import desktop from "../../../public/images/desktop.webp";
import dotmotion from "../../../public/images/dotmotion.webp";
import frs from "../../../public/images/frs.jpg";
import kayan from "../../../public/images/kayan-login-dashboard.png";
import nkOverview from "../../../public/images/nk-overview.webp";
import nkStat from "../../../public/images/nk-stat.webp";
import bot from "../../../public/images/bot.jpg";
import insurance from "../../../public/images/work.png";
export { experiences, getYearsOfExperience } from "@/utils/experienceData";
export { resumeUrl } from "@/utils/constants";

export const EMAIL = "umarsuhail112@gmail.com";
export const PHONE = "+971 551 912 074";
export const WHATSAPP = "https://wa.me/971568323258";

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/umar-suhail/" },
  { label: "GitHub", href: "https://github.com/umarsuhail" },
  { label: "Instagram", href: "https://www.instagram.com/umar_suhail_/" },
];

export const stats = [
  { value: 7, suffix: "+", label: "years building for the web" },
  { value: 6, suffix: "+", label: "products delivered" },
  { value: 1, suffix: "M+", label: "transactions monitored" },
  { value: 50, suffix: "+", label: "tenant configurations" },
];

export const companies = ["Emirates Face Recognition", "Epixel Solutions", "Aspire Systems", "Uvionics Tech", "GetLife Insurance", "Kayan Travel & Tourism"];

export type Project = {
  name: string;
  tag: string;
  summary: string;
  image: typeof frs;
  stack: string[];
  href?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Transaction & revenue monitoring dashboard",
    tag: "Emirates Face Recognition",
    summary:
      "Led the move of a legacy Angular, multi-tenant operations dashboard to Next.js and TypeScript: tenant-aware configuration, role and permission access, and real-time transaction monitoring for biometric services.",
    image: frs,
    stack: ["Next.js", "TypeScript", "Redux", "Docker"],
    featured: true,
  },
  {
    name: "native-kit",
    tag: "Open-source UI library",
    summary:
      "My component library for Next.js and Expo: 57 components, 16 themes including gradient themes, glass materials, a CLI and docs. This site is built with it.",
    image: nkOverview,
    stack: ["React 19", "Tailwind 4", "Expo", "CLI"],
    href: "https://github.com/umarsuhail/macos-app-workspace",
    featured: true,
  },
  {
    name: "Dotmotion",
    tag: "Animation builder",
    summary: "A dot-matrix and particle animation editor that exports React, React Native, SVG, Lottie, GIF and video.",
    image: dotmotion,
    stack: ["Next.js", "Canvas", "Lottie"],
    href: "https://github.com/umarsuhail/macos-app-workspace",
  },
  {
    name: "macOS-style web workspace",
    tag: "Personal project",
    summary: "A desktop in the browser: windows, a dock, a launcher and a set of apps, built on Next.js.",
    image: desktop,
    stack: ["Next.js", "React 19", "Drizzle"],
    href: "https://github.com/umarsuhail/macos-app-workspace",
  },
  {
    name: "Component explorer",
    tag: "Docs & DX",
    summary: "Live examples, code, props tables and ⌘K search for every native-kit component.",
    image: nkStat,
    stack: ["React", "Design systems"],
  },
  {
    name: "Kayan travel platform",
    tag: "Travel & tourism",
    summary: "Web platform and B2B admin for a UAE travel agency.",
    image: kayan,
    stack: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    name: "Insurance web platform",
    tag: "GetLife & a U.S. insurer",
    summary: "Dynamic UI components and pages for insurance products, built with Gatsby, React and Redux.",
    image: insurance,
    stack: ["Gatsby", "React", "Redux"],
  },
  {
    name: "AI chatbots",
    tag: "Accident assessment",
    summary: "Chatbot interfaces and a real-time monitoring dashboard to speed up accident assessment and reporting.",
    image: bot,
    stack: ["React", "JavaScript"],
  },
];

export const skillGroups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "React Native", "Expo"] },
  { title: "Styling & UI", items: ["Tailwind CSS", "Design systems", "Material UI", "Figma", "Accessibility (WCAG)", "Motion"] },
  { title: "Architecture", items: ["Multi-tenant apps", "Config-driven UI", "Performance", "Micro-frontends", "Testing"] },
  { title: "Delivery", items: ["Team leadership", "Code review", "CI/CD (Jenkins)", "Docker", "Node.js", "Git"] },
];

export const faqs = [
  {
    q: "Are you open to new roles?",
    a: "Yes — senior or lead frontend roles in the UAE, India or remote. I also take a few freelance projects, mainly dashboards and design systems.",
  },
  {
    q: "What do you specialise in?",
    a: "React, Next.js and TypeScript; frontend architecture, design systems, multi-tenant dashboards, performance and accessibility.",
  },
  {
    q: "Where do you work now?",
    a: "At Emirates Face Recognition (EFR) in Abu Dhabi, building enterprise dashboards for biometric services. Before that I led a frontend team at Epixel Solutions, and worked at Aspire Systems and Uvionics Tech in India.",
  },
  {
    q: "Is Umar Suhail also searched as Umer Suhail, Omer Suhail or Umar Sohail?",
    a: "Yes — this is the official portfolio of Umar Suhail, also written Umer Suhail, Omer Suhail, Umar Sohail, Umer Sohail or Omer Sohail.",
  },
  {
    q: "How can I reach you?",
    a: "Email umarsuhail112@gmail.com, message me on LinkedIn or WhatsApp, or use the form on this page.",
  },
];
