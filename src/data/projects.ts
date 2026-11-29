import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 'showcase-01',
    title: 'HP World — Retail Launch Reel',
    category: 'Commercial',
    thumbnail: '/projects/thumbnails/showcase-01.jpg',
    video: '/projects/videos/showcase-01.mp4',
    description:
      'Dynamic retail launch cut pairing architectural storefront reveals with rhythmic pacing and ambient sound design.',
    aspectRatio: '16:9',
    duration: '00:45',
    featured: true,
    year: '2026',
    tools: ['CapCut', 'DaVinci Resolve'],
  },
  {
    id: 'showcase-02',
    title: 'Rooftop Dialogue — Narrative Scene',
    category: 'YouTube',
    thumbnail: '/projects/thumbnails/showcase-02.jpg',
    video: '/projects/videos/showcase-02.mp4',
    description:
      'Widescreen conversational cut structured around natural dialogue rhythm, reaction timing, and measured pacing.',
    aspectRatio: '16:9',
    duration: '01:16',
    featured: false,
    year: '2026',
    tools: ['DaVinci Resolve'],
  },
  {
    id: 'showcase-03',
    title: 'Slim Fly Gym — Brand Promo',
    category: 'Commercial',
    thumbnail: '/projects/thumbnails/showcase-03.jpg',
    video: '/projects/videos/showcase-03.mp4',
    description:
      'High-energy fitness brand commercial driven by kinetic entrance tracking and punchy transition design.',
    aspectRatio: '16:9',
    duration: '00:30',
    featured: true,
    year: '2026',
    tools: ['CapCut', 'DaVinci Resolve'],
  },
  {
    id: 'showcase-04',
    title: 'Athlete Study — Color & Motion',
    category: 'Cinematic',
    thumbnail: '/projects/thumbnails/showcase-04.jpg',
    video: '/projects/videos/showcase-04.mp4',
    description:
      'Atmospheric fitness portrait edit combining controlled slow-motion framing with rich crimson-and-slate color grading.',
    aspectRatio: '16:9',
    duration: '00:12',
    featured: false,
    year: '2026',
    tools: ['DaVinci Resolve'],
  },
  {
    id: 'showcase-05',
    title: 'Ink Lore Tattoos — Studio Spotlight',
    category: 'Short-Form',
    thumbnail: '/projects/thumbnails/showcase-05.jpg',
    video: '/projects/videos/showcase-05.mp4',
    description:
      'Fast-paced multi-frame studio showcase blending crisp workspace inserts, beat-synced cuts, and visual identity.',
    aspectRatio: '16:9',
    duration: '00:14',
    featured: false,
    year: '2026',
    tools: ['CapCut'],
  },
];
