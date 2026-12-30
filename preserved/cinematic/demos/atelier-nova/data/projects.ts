import { demoAsset } from "../demo-paths";
export type Photo = { src: string; alt: string; position?: string };

export const photo = (name: string, alt: string, position?: string): Photo => ({
  src: demoAsset(`/images/${name}.webp`),
  alt,
  position,
});

export const categories = [
  'Residential Architecture',
  'Residential Interiors',
  'Commercial Interiors',
  'Hospitality',
  'Villas',
  'Renovation',
] as const;

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: typeof categories[number];
  year: string;
  area: string;
  description: string;
  narrative: string;
  challenge: string;
  details: string;
  materials: string[];
  cover: Photo;
  gallery: Photo[];
  related: string[];
};

export const projects: Project[] = [
  {
    slug: 'the-still-house',
    title: 'The Still House',
    location: 'Comporta, Portugal',
    category: 'Residential Architecture',
    year: '2025',
    area: '360 m²',
    description: 'A low, sun-warmed retreat shaped by the rhythm of the landscape.',
    narrative: 'Conceived for a family on the edge of a coastal pine forest, The Still House is arranged around the daily movement of the sun. Living spaces open toward the afternoon light, while the bedrooms turn toward cooler, quieter ground.',
    challenge: 'The site’s exposure called for shelter without losing the sense of openness. A deep overhang and a sequence of recessed thresholds let the house sit lightly in the landscape while offering shade and protection.',
    details: 'A continuous floor plane extends the living room into the terrace. Timber screens temper the afternoon sun and give the rooms a changing degree of privacy.',
    materials: ['Lime render', 'Oiled oak', 'Travertine', 'Brushed bronze'],
    cover: photo('still-house', 'Low contemporary house with expansive glazing and a sheltered terrace', 'center 55%'),
    gallery: [
      photo('still-terrace', 'Timber and glass volumes opening onto a lawn beneath mature trees'),
      photo('still-interior', 'Sunlit room with dark joinery and a timber screen'),
      photo('still-detail', 'Quiet interior with natural timber and pale stone finishes'),
    ],
    related: ['villa-salina', 'casa-lenta'],
  },
  {
    slug: 'casa-lenta',
    title: 'Casa Lenta',
    location: 'Milan, Italy',
    category: 'Residential Interiors',
    year: '2024',
    area: '185 m²',
    description: 'A tactile Milanese apartment designed around the rituals of everyday life.',
    narrative: 'Casa Lenta imagines an apartment for a household that cooks, collects and entertains. The plan is ordered around a generous dining room, with quieter rooms branching off from a gently lit central passage.',
    challenge: 'Two sides of the apartment receive markedly different light. The scheme uses reflective limewash in the darker rooms and deeper tones along the sunlit perimeter, giving each room its own atmosphere.',
    details: 'The joinery incorporates niches for books and ceramics. Flush doors and a slender stone skirting hold the sequence of rooms together.',
    materials: ['Smoked walnut', 'Limewash', 'Linen', 'Honed marble'],
    cover: photo('casa-lenta', 'Layered residential living room with sculptural furniture and soft light'),
    gallery: [
      photo('casa-kitchen', 'Residential kitchen with carefully detailed cabinetry'),
      photo('casa-detail', 'Softly lit interior with refined material details'),
    ],
    related: ['the-still-house', 'courtyard-redux'],
  },
  {
    slug: 'form-and-field',
    title: 'Form & Field',
    location: 'Copenhagen, Denmark',
    category: 'Commercial Interiors',
    year: '2025',
    area: '640 m²',
    description: 'A flexible workplace built around shared tables, daylight and focused work.',
    narrative: 'Designed around the working patterns of a small creative practice, Form & Field balances communal space with places to concentrate. A shared table brings the studio together near the entrance, while quieter work areas sit deeper in the plan.',
    challenge: 'The deep floor plate made it difficult to bring daylight into flexible work areas. Glass partitions and a lower band of open shelving carry light across the floor without exposing every desk to the circulation route.',
    details: 'Freestanding cabinetry helps define rooms and leaves room for the team to rearrange its workplace as it grows.',
    materials: ['Ash plywood', 'Reeded glass', 'Cork', 'Powder-coated steel'],
    cover: photo('form-field', 'Daylit contemporary workplace with open collaborative seating'),
    gallery: [
      photo('form-meeting', 'Shared working area with large windows and communal tables'),
      photo('form-detail', 'Material study of clean architectural lines and filtered light'),
    ],
    related: ['the-dune-room', 'courtyard-redux'],
  },
  {
    slug: 'the-dune-room',
    title: 'The Dune Room',
    location: 'Palma, Spain',
    category: 'Hospitality',
    year: '2024',
    area: '290 m²',
    description: 'An intimate dining room with the warmth and texture of the coast.',
    narrative: 'The Dune Room is a concept for an evening restaurant in a narrow ground-floor space. A long bar draws guests in from the street, and smaller groups of tables create a more intimate atmosphere as the room deepens.',
    challenge: 'The narrow footprint and hard existing shell needed a more comfortable acoustic and lighting strategy. Upholstered seating, timber surfaces and low pools of light give each table a sense of enclosure.',
    details: 'A textured wall behind the bar catches grazing light, and the banquette wraps around corners to make the room feel continuous.',
    materials: ['Clay plaster', 'Oak', 'Saddle leather', 'Patinated brass'],
    cover: photo('dune-room', 'Warm restaurant interior with timber tables and pendant lighting'),
    gallery: [
      photo('dune-detail', 'Detail of warm natural finishes and lighting'),
      photo('dune-space', 'Textured hospitality space with intimate areas for seating'),
    ],
    related: ['form-and-field', 'casa-lenta'],
  },
  {
    slug: 'villa-salina',
    title: 'Villa Salina',
    location: 'Puglia, Italy',
    category: 'Villas',
    year: '2025',
    area: '420 m²',
    description: 'A contemporary villa organised around shaded terraces and slow summer days.',
    narrative: 'Villa Salina imagines a holiday house for several generations. Bedrooms have direct access to the outside, and generous shared spaces offer a natural gathering point during the hottest part of the day.',
    challenge: 'Seasonal heat and family privacy were central to the plan. Overhangs and sheltered terraces create outdoor rooms that remain useful through the day, while bedrooms are arranged in smaller groups.',
    details: 'The material palette carries from the terrace into the living spaces, making the boundary feel relaxed when the doors open.',
    materials: ['Pale limestone', 'Oak', 'Textured plaster', 'Terracotta'],
    cover: photo('villa-salina', 'Contemporary villa with expansive windows overlooking landscaped grounds'),
    gallery: [
      photo('villa-terrace', 'Contemporary residential exterior and outdoor living area'),
      photo('villa-interior', 'Light-filled villa interior in soft neutral tones'),
    ],
    related: ['the-still-house', 'the-dune-room'],
  },
  {
    slug: 'courtyard-redux',
    title: 'Courtyard Redux',
    location: 'London, United Kingdom',
    category: 'Renovation',
    year: '2023',
    area: '150 m²',
    description: 'A thoughtful reworking of a narrow home to bring daylight into its centre.',
    narrative: 'Conceived for a compact city house, Courtyard Redux reconsiders how the back rooms connect to the garden. A new opening links the kitchen and dining area to a small courtyard, creating a shared view through the ground floor.',
    challenge: 'Retaining the original structure limited where the plan could open up. The intervention concentrates changes at the rear and uses framed sightlines to make the most of every opening.',
    details: 'The old and new floors meet at the courtyard threshold. Simple shelving works with the existing wall depth to keep a narrow room useful.',
    materials: ['Reclaimed brick', 'Painted timber', 'Limestone', 'Stainless steel'],
    cover: photo('courtyard-redux', 'Renovated home interior with a considered palette and generous daylight'),
    gallery: [
      photo('courtyard-kitchen', 'Compact living room with an inset fireplace and built-in shelves'),
      photo('courtyard-detail', 'Quiet residential detail with timber and soft neutral textures'),
    ],
    related: ['casa-lenta', 'form-and-field'],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
