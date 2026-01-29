import coffeeCraftsImg from "../assets/projects/coffee-crafts.jpg"
import travelPlannerImg from "../assets/projects/travel-planner.jpg"
import intranetImg from "../assets/projects/intranet-sharepoint.jpg"

export const projects = [
  {
    slug: "coffee-crafts",
    title: "Coffee & Crafts Store",
    subtitle: "Shopify storefront + custom product options",
    role: "Design + Development",
    tools: ["Shopify", "Design", "Branding"],
    year: "2025",
    featured: true,
    image: coffeeCraftsImg,
    overview:
      "Built and launched an ecommerce storefront with customizable product options and a consistent brand system.",
    highlights: [
      "Designed a cohesive visual system (colors, typography, product mockups)",
      "Implemented product customization fields and pricing logic",
      "Created marketing assets and product photography workflow",
    ],
  },
  {
    slug: "travel-planner",
    title: "Travel Planner App Concept",
    subtitle: "UX case study for stress-free trip planning",
    role: "UX / Product Design",
    tools: ["Research", "Wireframing", "Prototyping"],
    year: "2024",
    featured: true,
    image: travelPlannerImg,
    overview:
      "A concept app to reduce planning stress by consolidating itineraries, reservations, and shared plans into one place.",
    highlights: [
      "Defined proto-persona and scenarios to guide features",
      "Created IA and wireframes for core trip flows",
      "Iterated on features based on usability feedback",
    ],
  },
  {
    slug: "intranet-sharepoint",
    title: "Company Intranet (SharePoint)",
    subtitle: "Information architecture + internal comms hub",
    role: "Co-op Project",
    tools: ["SharePoint", "IA", "Content Design"],
    year: "2024",
    featured: false,
    image: intranetImg,
    overview:
      "Researched and implemented a SharePoint intranet to centralize internal resources and improve discoverability.",
    highlights: [
      "Audited content needs and organized navigation structure",
      "Created page templates for repeatable content",
      "Improved access to key documents and announcements",
    ],
  },
]
