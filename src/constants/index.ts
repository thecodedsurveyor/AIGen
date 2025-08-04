import { RiBardFill } from "react-icons/ri";
import { BsBing } from "react-icons/bs";
import { PiGooglePodcastsLogo } from "react-icons/pi";
import { SiLaravelnova } from "react-icons/si";
import { GiSpeedBoat } from "react-icons/gi";
import { LogoItem, NavLink } from "../types";

// Navigation links
export const NAV_LINKS: NavLink[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
];

// AI Platform logos
export const AI_PLATFORMS: LogoItem[] = [
  { icon: GiSpeedBoat, label: "Midjourney" },
  { icon: SiLaravelnova, label: "Nova AI" },
  { icon: PiGooglePodcastsLogo, label: "Google AI" },
  { icon: BsBing, label: "Bing AI" },
  { icon: RiBardFill, label: "Bard" },
];

// App configuration
export const APP_CONFIG = {
  name: "AI Gen",
  tagline: "Generate Your Choice",
  heroTitle: "Generate an image featuring with an AI theme",
} as const;
