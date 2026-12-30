import { photo, type Photo } from './projects';

export type Service = {
  id: string;
  title: string;
  description: string;
  scope: string[];
  image: Photo;
  projects: string[];
};

export const services: Service[] = [
  {
    id: 'architecture',
    title: 'Architectural Design',
    description: 'Buildings shaped by their setting, the people who use them and the quality of light throughout the day.',
    scope: ['Site and brief analysis', 'Concept and schematic design', 'Design development', 'Consultant coordination'],
    image: photo('still-house', 'Contemporary house opening onto a sheltered terrace'),
    projects: ['the-still-house', 'villa-salina'],
  },
  {
    id: 'interior-architecture',
    title: 'Interior Architecture',
    description: 'We work with circulation, proportion and the existing fabric of a building to clarify how its rooms connect and function.',
    scope: ['Space planning', 'Interior layouts and elevations', 'Lighting strategy', 'Custom joinery design'],
    image: photo('still-detail', 'Architectural interior featuring timber and stone'),
    projects: ['casa-lenta', 'courtyard-redux'],
  },
  {
    id: 'residential-interiors',
    title: 'Residential Interiors',
    description: 'Personal spaces shaped around daily rituals, with particular attention to the materials and objects people live with.',
    scope: ['Material and colour palettes', 'Furniture and lighting selection', 'Bespoke furnishings', 'Styling direction'],
    image: photo('casa-lenta', 'Considered living room with sculptural furniture'),
    projects: ['casa-lenta', 'villa-salina'],
  },
  {
    id: 'commercial-interiors',
    title: 'Commercial Interiors',
    description: 'Workplaces and public-facing interiors that support how an organisation works and welcomes people.',
    scope: ['Workplace brief development', 'Space planning and circulation', 'Furniture and finishes', 'Design documentation'],
    image: photo('form-field', 'Light-filled collaborative workspace'),
    projects: ['form-and-field'],
  },
  {
    id: 'hospitality',
    title: 'Hospitality Design',
    description: 'Spaces for gathering, dining and staying, planned around the guest experience and the people who run them.',
    scope: ['Guest experience planning', 'Food and beverage interiors', 'Furniture and lighting concepts', 'Materials and detailing'],
    image: photo('dune-room', 'Restaurant interior with atmospheric lighting'),
    projects: ['the-dune-room'],
  },
  {
    id: 'renovation',
    title: 'Renovation & Spatial Transformation',
    description: 'Careful interventions that preserve valued features and give existing buildings a new use or a clearer layout.',
    scope: ['Existing building review', 'Adaptive layout design', 'Material reuse assessment', 'Phasing and design coordination'],
    image: photo('courtyard-redux', 'Renovated home interior with natural light'),
    projects: ['courtyard-redux', 'casa-lenta'],
  },
  {
    id: 'consultation',
    title: 'Design Consultation',
    description: 'A focused conversation for exploring a site, reviewing a layout or deciding what to tackle first.',
    scope: ['Project brief review', 'Early design guidance', 'Layout or material consultation', 'Recommendations and next steps'],
    image: photo('studio-detail', 'Close view of natural materials and architectural finishes'),
    projects: ['the-still-house', 'courtyard-redux'],
  },
];
