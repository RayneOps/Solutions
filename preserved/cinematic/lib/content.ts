import { BedDouble, Building2, Gem, House, Layers3, RefreshCw, Smartphone } from "lucide-react";

export const navigation = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Founder", href: "/founder" },
];

export const projects = [
  {
    title: "ÉLAN Estates",
    industry: "Luxury real estate",
    href: "/work/real-estate",
    image: "/demos/elan-estates/images/hero.webp",
    alt: "Illuminated waterfront residence and pool at dusk",
    description: "Shows how a real estate website can present residences, help buyers narrow a collection, and carry the selected property into a viewing enquiry.",
    capabilities: ["Property presentation", "Discovery and filtering", "Listing enquiries"],
  },
  {
    title: "ATELIER NOVA",
    industry: "Architecture & interiors",
    href: "/work/architecture",
    image: "/demos/atelier-nova/images/still-house.webp",
    alt: "Low contemporary house with extensive glazing and a sheltered terrace",
    description: "Shows how a studio website can turn a project portfolio into a set of editorial stories and give prospective clients a clear route to a consultation enquiry.",
    capabilities: ["Project portfolios", "Editorial storytelling", "Consultation enquiries"],
  },
  {
    title: "MAISON AZURE",
    industry: "Luxury hospitality",
    href: "/work/hospitality",
    image: "/demos/maison-azure/images/hero.webp",
    alt: "A Mediterranean retreat above the coast",
    description: "Shows how a hospitality website can help guests compare accommodation, explore on-site experiences, and submit an enquiry with their preferred dates.",
    capabilities: ["Accommodation discovery", "Guest experiences", "Booking enquiries"],
  },
];

export const services = [
  { id: "web", title: "Business websites", icon: Layers3, description: "Give customers a clear picture of what you do, why it matters, and how to get in touch." },
  { id: "premium", title: "Luxury & premium websites", icon: Gem, description: "Pair distinctive art direction with a fast, responsive website that reflects the care behind your brand." },
  { id: "real-estate", title: "Real estate websites", icon: House, description: "Present properties with detailed listings, galleries and filters that help buyers find a home and enquire about it." },
  { id: "architecture", title: "Architecture & interiors websites", icon: Building2, description: "Showcase completed work through project portfolios, editorial photography and a clear path to a consultation." },
  { id: "hospitality", title: "Hospitality websites", icon: BedDouble, description: "Help guests compare rooms, discover experiences and enquire about a stay with their dates and preferences." },
  { id: "redesign", title: "Website redesign & improvement", icon: RefreshCw, description: "Improve an existing site’s navigation, content and performance, with a clearer path to the actions that matter." },
  { id: "responsive", title: "Mobile-first development", icon: Smartphone, description: "Build a website that is easy to use on a phone and adapts naturally to tablets and larger screens." },
];

export const process = [
  { title: "Discover", description: "Understand your audience, content and goals. Agree on what the website needs to do." },
  { title: "Design", description: "Shape the site structure, visual direction and key pages." },
  { title: "Build", description: "Develop the site and test its navigation, content and enquiry paths across devices." },
  { title: "Refine", description: "Use feedback and agreed measures to prioritise improvements after launch." },
];
