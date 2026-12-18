export type GalleryCategory = 'Chamber' | 'Courts' | 'Events';

const excludedGalleryNumbers = new Set(['18', '27', '34', '51', '64']);

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
};

export const galleryItems: GalleryItem[] = [
  {
    id: 'alok-ranjan-office',
    src: '/gallery/01-alok-ranjan-office.png',
    alt: 'Advocate Alok Ranjan at chamber, Motihari',
    caption: 'Chamber, Motihari',
    category: 'Chamber',
  },
  {
    id: 'formal-portrait',
    src: '/gallery/02-formal-portrait.png',
    alt: 'Formal portrait',
    caption: 'Formal portrait',
    category: 'Chamber',
  },
  {
    id: 'advocate-outdoor',
    src: '/gallery/03-advocate-outdoor.png',
    alt: 'Advocate outdoors',
    caption: 'Advocate outdoors',
    category: 'Chamber',
  },
  {
    id: 'supreme-court',
    src: '/gallery/04-supreme-court.png',
    alt: 'At the Supreme Court of India',
    caption: 'Supreme Court of India',
    category: 'Courts',
  },
  {
    id: 'law-college-orientation',
    src: '/gallery/05-law-college-orientation.png',
    alt: 'M.S. Law College orientation programme, Motihari',
    caption: 'M.S. Law College, Motihari',
    category: 'Events',
  },
  {
    id: 'civil-court-motihari',
    src: '/gallery/06-civil-court-motihari.png',
    alt: 'Civil Court, Motihari',
    caption: 'Civil Court, Motihari',
    category: 'Courts',
  },
  {
    id: 'orientation-programme',
    src: '/gallery/07-orientation-programme.png',
    alt: 'Orientation programme at M.S. Law College',
    caption: 'Orientation programme',
    category: 'Events',
  },
  {
    id: 'supreme-court-portrait',
    src: '/gallery/08-supreme-court-portrait.png',
    alt: 'Portrait at Supreme Court of India',
    caption: 'Supreme Court of India',
    category: 'Courts',
  },
  {
    id: 'lets-inspire-seminar',
    src: '/gallery/09-lets-inspire-seminar.png',
    alt: "Let's Inspire seminar",
    caption: "Let's Inspire seminar",
    category: 'Events',
  },
  {
    id: 'courthouse-corridor',
    src: '/gallery/10-courthouse-corridor.png',
    alt: 'Courthouse corridor',
    caption: 'Courthouse',
    category: 'Courts',
  },
  {
    id: 'dubai',
    src: '/gallery/11-dubai.png',
    alt: 'Dubai',
    caption: 'Dubai',
    category: 'Events',
  },
  {
    id: 'media-interview',
    src: '/gallery/12-media-interview.png',
    alt: 'Media interview',
    caption: 'Media interview',
    category: 'Events',
  },
  {
    id: 'stage-event',
    src: '/gallery/13-stage-event.png',
    alt: 'Stage event',
    caption: 'Stage event',
    category: 'Events',
  },
  {
    id: 'office-celebration',
    src: '/gallery/14-office-celebration.png',
    alt: 'Office celebration with clients',
    caption: 'Chamber celebration',
    category: 'Chamber',
  },
  ...Array.from({ length: 53 }, (_, index) => {
    const num = String(index + 15).padStart(2, '0');
    if (excludedGalleryNumbers.has(num)) return null;
    return {
      id: `gallery-${num}`,
      src: `/gallery/${num}-gallery.png`,
      alt: `ART Legal & Co. gallery ${num}`,
      caption: 'Gallery',
      category: 'Events' as const,
    };
  }).filter((item): item is GalleryItem => item !== null),
];

export const galleryCategories: GalleryCategory[] = ['Chamber', 'Courts', 'Events'];
