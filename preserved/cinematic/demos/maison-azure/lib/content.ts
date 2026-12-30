export type Photo = { file: string; alt: string; title: string; category: string };

export const photos = {
  hero: { file: 'hero', alt: 'Olive tree beside a limestone terrace and infinity pool overlooking the Mediterranean', title: 'The terrace at first light', category: 'Pools' },
  suite: { file: 'suite', alt: 'Linen-covered king bed facing an arched doorway and the sea', title: 'Oceanfront Suite', category: 'Suites' },
  villa: { file: 'villa', alt: 'Limestone villa with a private pool and mature olive trees', title: 'Azure Presidential Villa', category: 'Architecture' },
  garden: { file: 'garden', alt: 'Oak and linen interiors opening onto a sunny garden courtyard', title: 'Garden Residence', category: 'Interiors' },
  penthouse: { file: 'penthouse', alt: 'Penthouse terrace with linen seating and a view across the sea', title: 'Signature Penthouse', category: 'Suites' },
  restaurant: { file: 'restaurant', alt: 'Linen-dressed restaurant tables on a stone terrace above the sea', title: 'A table at Luma', category: 'Dining' },
  crudo: { file: 'crudo', alt: 'Citrus and seafood crudo on a handmade ceramic plate', title: 'From the coast', category: 'Dining' },
  spa: { file: 'spa', alt: 'Still indoor pool beneath a vaulted travertine ceiling', title: 'The Bathhouse', category: 'Wellness' },
  beach: { file: 'beach', alt: 'Ivory parasols on a beach beside clear turquoise Mediterranean water', title: 'The cove', category: 'Landscapes' },
  village: { file: 'village', alt: 'Honey-colored stone houses on a steep Mediterranean hillside', title: 'The villages above the coast', category: 'Landscapes' },
  privateDining: { file: 'private', alt: 'Candlelit table for two beneath a limestone arch', title: 'Dinner for two', category: 'Dining' },
  grove: { file: 'grove', alt: 'Long linen-dressed celebration table set among olive trees', title: 'A gathering in the grove', category: 'Guest experiences' },
  sailing: { file: 'sailing', alt: 'White sailboat in cobalt water along a limestone coast', title: 'Beyond the headland', category: 'Guest experiences' },
  suiteBath: { file: 'suite-bath', alt: 'Freestanding stone bath beside an arched sea-facing window', title: 'The Oceanfront Suite bath', category: 'Interiors' },
  villaLiving: { file: 'villa-living', alt: 'Linen sofas and timber furniture in the villa’s sunny living room', title: 'The villa living room', category: 'Interiors' },
  gardenCourt: { file: 'garden-court', alt: 'Olive trees and gravel paths in a walled private garden', title: 'The residence courtyard', category: 'Architecture' },
  penthouseRoom: { file: 'penthouse-room', alt: 'A penthouse bedroom with daylight across pale limestone and linen', title: 'Inside the penthouse', category: 'Interiors' },
} satisfies Record<string, Photo>;

export const amenities = ['Sea view', 'Private pool', 'Terrace', 'Garden', 'Kitchen'] as const;
export const stayTypes = ['Suite', 'Villa', 'Residence', 'Penthouse'] as const;

type Stay = {
  slug: string; name: string; type: typeof stayTypes[number]; guests: number; bedrooms: number;
  beds: string; area: number; rate: number; features: (typeof amenities[number])[];
  amenities: string[]; summary: string; description: string; dining: string; images: Photo[];
};

export const stays: Stay[] = [
  {
    slug: 'oceanfront-suite', name: 'Oceanfront Suite', type: 'Suite', guests: 2, bedrooms: 1, beds: '1 king bed', area: 74, rate: 620,
    features: ['Sea view', 'Terrace'], amenities: ['Freestanding bath', 'Linen robes', 'In-room coffee bar'],
    summary: 'Barefoot mornings, linen-soft interiors and uninterrupted views of the Mediterranean.',
    description: 'Open the arched doors and let the sea set the rhythm of the day. Pale limestone, handwoven textiles and a private terrace keep the focus on the horizon. A sculptural bath catches the last light in the afternoon.',
    dining: 'Take breakfast on the terrace, linger over lunch at Luma or enquire about a private dinner beneath the arches.',
    images: [photos.suite, photos.suiteBath],
  },
  {
    slug: 'azure-presidential-villa', name: 'Azure Presidential Villa', type: 'Villa', guests: 8, bedrooms: 4, beds: '3 king beds and 2 twin beds', area: 340, rate: 2450,
    features: ['Sea view', 'Private pool', 'Terrace', 'Garden', 'Kitchen'], amenities: ['Outdoor dining', 'Four en suite bathrooms', 'Separate living room'],
    summary: 'A private hillside retreat with an infinity pool and space to gather under the olives.',
    description: 'Four bedrooms open onto a series of shaded terraces, with a long pool at the edge of the hillside. Inside, generous common rooms and a fully equipped kitchen make it easy to spend the whole day together.',
    dining: 'Gather for lunch by the pool or include a private chef request with your villa enquiry.',
    images: [photos.villa, photos.villaLiving],
  },
  {
    slug: 'garden-residence', name: 'Garden Residence', type: 'Residence', guests: 4, bedrooms: 2, beds: '1 king bed and 2 twin beds', area: 118, rate: 840,
    features: ['Terrace', 'Garden', 'Kitchen'], amenities: ['Outdoor dining', 'Two bathrooms', 'Separate living room'],
    summary: 'A light-filled residence opening onto a walled garden planted with citrus and rosemary.',
    description: 'Quietly tucked behind a limestone wall, the residence has two bedrooms and a living room that spills out into the garden. Pick a sunny corner for morning coffee, then eat beneath the olives as the air cools.',
    dining: 'Use the residence kitchen or explore the seasonal menu at Luma. A family-style garden supper can be requested.',
    images: [photos.garden, photos.gardenCourt],
  },
  {
    slug: 'signature-penthouse', name: 'Signature Penthouse', type: 'Penthouse', guests: 6, bedrooms: 3, beds: '2 king beds and 2 twin beds', area: 212, rate: 1520,
    features: ['Sea view', 'Terrace', 'Kitchen'], amenities: ['Panoramic lounge', 'Three bathrooms', 'Outdoor dining'],
    summary: 'An expansive top-floor terrace with a horizon that follows you from room to room.',
    description: 'Set above the main house, the penthouse looks out over the coastline in both directions. Low-slung sofas and a broad open terrace put the changing light at the center of the experience.',
    dining: 'Ask about sunset drinks and a family-style supper served on the terrace, or take a table at Luma.',
    images: [photos.penthouse, photos.penthouseRoom],
  },
];

type Experience = { slug: string; name: string; text: string; details: string; image: Photo };
export const experiences: Experience[] = [
  { slug: 'fine-dining', name: 'At the table', text: 'Long lunches and unhurried evenings at Luma, where the menu follows the coast and the season.', details: 'Luma terrace · Seasonal tasting or à la carte menu', image: photos.crudo },
  { slug: 'private-dining', name: 'A table of your own', text: 'A candlelit table beneath a limestone arch, with a menu shaped around the people joining you.', details: 'Sea terrace · Couples and small groups', image: photos.privateDining },
  { slug: 'wellness', name: 'The Bathhouse', text: 'Thermal rituals, massage and a quiet hour by the water in a vaulted limestone sanctuary.', details: 'Indoor bathing pool · Individual and paired treatments', image: photos.spa },
  { slug: 'swimming', name: 'Days by the pool', text: 'An infinity pool above the sea, shaded loungers and the pleasure of leaving the afternoon open.', details: 'Infinity terrace · Late-morning and afternoon leisure', image: photos.hero },
  { slug: 'beach', name: 'The cove below', text: 'Follow the stone path to a sheltered swimming cove, with parasols set between the rocks and the water.', details: 'Coastal access · Conditions vary with weather', image: photos.beach },
  { slug: 'culture', name: 'Into the hill towns', text: 'Walk through stone lanes and village squares, with time to stop at a market or for coffee along the way.', details: 'Half-day outing · Walking involved', image: photos.village },
  { slug: 'celebrations', name: 'Gather in the grove', text: 'Bring your people together for a long-table supper under the olive trees, with flowers gathered in season.', details: 'Olive grove · Small private celebrations', image: photos.grove },
  { slug: 'sailing', name: 'Beyond the headland', text: 'Take the coast by sail, with swimming stops in quiet bays and a picnic carried aboard.', details: 'Private half-day outing · Weather dependent', image: photos.sailing },
];

export const gallery = [photos.hero, photos.suite, photos.restaurant, photos.villa, photos.spa, photos.beach, photos.garden, photos.sailing, photos.penthouse, photos.crudo, photos.village, photos.grove, photos.suiteBath, photos.villaLiving, photos.gardenCourt, photos.penthouseRoom, photos.privateDining];
export const money = (rate: number) => new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(rate);
