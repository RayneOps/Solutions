import { demoAsset, demoPath } from "../demo-paths";
export type Location = "Palm Jumeirah" | "Downtown Dubai" | "Jumeira Bay Island";
export type PropertyType = "Villa" | "Penthouse" | "Residence";
export type PropertyPhoto = { src: string; alt: string; caption: string };

export type Property = {
  slug: string;
  name: string;
  location: Location;
  type: PropertyType;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  short: string;
  headline: string;
  overview: string;
  development: string;
  project: string;
  neighbourhood: string;
  amenities: string[];
  plan: string;
  photos: [PropertyPhoto, PropertyPhoto, ...PropertyPhoto[]];
};

export const properties: Property[] = [
  {
    slug: "the-palm-house", name: "The Palm House", location: "Palm Jumeirah", type: "Villa",
    price: 38000000, bedrooms: 6, bathrooms: 8, area: 11240,
    short: "A beachfront villa shaped by a single, uninterrupted view of the Gulf.",
    headline: "A house at the water’s edge.",
    overview: "Broad travertine planes reach out over a still pool, framing the horizon as you move through the house. Six suites sit away from the principal living rooms, where sliding glass opens the full width of the villa to a shaded terrace and private beach.",
    development: "The Frond Collection",
    project: "ÉLAN Estates conceived The Frond Collection as a series of individual waterfront homes. The Palm House is built around a low horizontal silhouette and a material palette of travertine, bronze and pale oak.",
    neighbourhood: "Palm Jumeirah’s fronds offer a quieter pace along the Gulf. West Beach, the boardwalk and the restaurants of Palm West sit within reach, while the villa’s beach-facing rooms look out across water.",
    amenities: ["Private beachfront", "Infinity pool", "Six en-suite bedrooms", "Wellness suite", "Service kitchen", "Four-car garage"],
    plan: "Ground floor · Reception, living and pool terrace",
    photos: [
      { src: demoAsset("/images/palm.webp"), alt: "Travertine villa illuminated beside a pool at twilight", caption: "The pool terrace at dusk" },
      { src: demoAsset("/images/palm-interior.webp"), alt: "Open beachfront living room in pale limestone and oak", caption: "The beachfront living room" },
      { src: demoAsset("/images/hero.webp"), alt: "Glowing glass-fronted villa and infinity pool at blue hour", caption: "The villa from the waterfront" },
    ],
  },
  {
    slug: "the-observatory", name: "The Observatory", location: "Downtown Dubai", type: "Penthouse",
    price: 24500000, bedrooms: 4, bathrooms: 6, area: 6840,
    short: "A full-floor penthouse with a wraparound view of the city.",
    headline: "The city from above.",
    overview: "A private lift opens onto a curved expanse of glass with the Burj Khalifa in view. The living spaces follow the façade onto a deep wraparound terrace. The four bedrooms face the quieter side of the building, where morning light falls across fluted walnut.",
    development: "Observatory Tower",
    project: "This fictional ÉLAN Estates tower pairs a softly curved glazing line with a restrained palette of honed marble and walnut. The penthouse occupies a single floor, with a private lift and separate service access.",
    neighbourhood: "Downtown Dubai puts Dubai Opera, the Dubai Fountain waterfront and the landscaped paths of Burj Park within the same walkable district.",
    amenities: ["Private lift lobby", "Wraparound terrace", "Sky plunge pool", "Residents’ club", "Show kitchen", "Concierge"],
    plan: "Full floor · Four bedrooms and wraparound terrace",
    photos: [
      { src: demoAsset("/images/observatory.webp"), alt: "Curved penthouse terrace with a hazy view of Downtown Dubai", caption: "The skyline terrace" },
      { src: demoAsset("/images/observatory-interior.webp"), alt: "Penthouse living room and marble kitchen looking toward the skyline", caption: "The principal living space" },
      { src: demoAsset("/images/observatory-terrace.webp"), alt: "Shaded penthouse seating near a glass balustrade with the Burj Khalifa in view", caption: "The sheltered terrace" },
    ],
  },
  {
    slug: "maison-maree", name: "Maison Marée", location: "Jumeira Bay Island", type: "Residence",
    price: 12800000, bedrooms: 3, bathrooms: 4, area: 3980,
    short: "A low-rise island residence looking onto the marina.",
    headline: "A quieter side of the island.",
    overview: "Sliding doors connect the living room to a sheltered loggia with room to dine and watch the marina. Three bedrooms sit behind a timber-lined passage, and shifting reflections from the water bring light into the limestone interiors throughout the day.",
    development: "Marée at Jumeira Bay",
    project: "Marée is a fictional collection of low-rise waterfront residences by ÉLAN Estates. Deep balconies and slender bronze screens give the building privacy while keeping the marina in view.",
    neighbourhood: "Jumeira Bay Island sits off the Jumeirah coast. A bridge connects the island to the mainland, and the sheltered marina gives the waterfront a more intimate scale.",
    amenities: ["Marina-facing loggia", "Residents’ pool", "Three en-suite bedrooms", "Fitness studio", "Waterfront lounge", "Valet arrival"],
    plan: "Typical residence · Three bedrooms and covered loggia",
    photos: [
      { src: demoAsset("/images/maree.webp"), alt: "Low-rise limestone residences beside a calm Dubai marina", caption: "The marina frontage" },
      { src: demoAsset("/images/maree-interior.webp"), alt: "Modern living room with olive accents and a view across the water", caption: "The marina-facing living room" },
      { src: demoAsset("/images/maree-terrace.webp"), alt: "Limestone balconies overlooking boats along a marina promenade", caption: "Along the promenade" },
    ],
  },
];

export const locations: Location[] = ["Palm Jumeirah", "Downtown Dubai", "Jumeira Bay Island"];
export const propertyTypes: PropertyType[] = ["Villa", "Penthouse", "Residence"];
export const formatPrice = (price: number) => `AED ${new Intl.NumberFormat("en-AE").format(price)}`;
export const propertyPath = (property: Property) => demoPath(`/residences/${property.slug}`);
