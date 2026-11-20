export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'training' | 'anchoring' | 'awards' | 'theatre';
  objectPosition?: string;
}

export const galleryImages: GalleryImage[] = [
  // Training
  {
    id: 'training-1',
    src: '/images/gallery/training/FB_IMG_1767103810434.jpg',
    alt: 'Corporate training session',
    category: 'training'
  },
  {
    id: 'training-2',
    src: '/images/gallery/training/FB_IMG_1767103802223.jpg',
    alt: 'Soft skills workshop',
    category: 'training'
  },
  {
    id: 'training-3',
    src: '/images/gallery/training/pps-engineering-training.jpg',
    alt: 'PPS Engineering Consultants Pvt Ltd: training on Professional Communication, Articulation and Team Building',
    category: 'training'
  },
  {
    id: 'training-4',
    src: '/images/gallery/training/sachin-gogave-training.jpg',
    alt: 'Sachin Gogave & Co LLP, Chartered Accountants: session on Professional Communication, Articulation and Ethical Selling',
    category: 'training'
  },
  // Anchoring
  {
    id: 'anchoring-1',
    src: '/images/gallery/anchoring/FB_IMG_1767103843647.jpg',
    alt: 'Event anchoring',
    category: 'anchoring'
  },
  {
    id: 'anchoring-2',
    src: '/images/gallery/anchoring/FB_IMG_1767103816392.jpg',
    alt: 'Corporate event hosting',
    category: 'anchoring'
  },
  {
    id: 'anchoring-3',
    src: '/images/gallery/anchoring/FB_IMG_1767103867568.jpg',
    alt: 'Stage performance',
    category: 'anchoring'
  },
  // Awards
  {
    id: 'awards-1',
    src: '/images/gallery/awards/FB_IMG_1767103857721.jpg',
    alt: 'Award ceremony',
    category: 'awards'
  },
  {
    id: 'awards-2',
    src: '/images/gallery/awards/FB_IMG_1767103908936.jpg',
    alt: 'Recognition event',
    category: 'awards'
  },
  {
    id: 'awards-3',
    src: '/images/gallery/awards/FB_IMG_1767104101650.jpg',
    alt: 'Award presentation',
    category: 'awards'
  },
  {
    id: 'awards-4',
    src: '/images/gallery/awards/Kalasagar function2.jpg',
    alt: 'Kalasagar function',
    category: 'awards'
  },
  // Theatre
  {
    id: 'theatre-1',
    src: '/images/gallery/theatre/Hambirrao Niranjan.png',
    alt: 'Hambirrao theatrical performance',
    category: 'theatre'
  },
  {
    id: 'theatre-2',
    src: '/images/gallery/theatre/FB_IMG_1767103972052.jpg',
    alt: 'Stage performance',
    category: 'theatre'
  },
  {
    id: 'theatre-3',
    src: '/images/gallery/theatre/FB_IMG_1767103886465.jpg',
    alt: 'Theatre production',
    category: 'theatre'
  },
  {
    id: 'theatre-4',
    src: '/images/gallery/theatre/FB_IMG_1767103997869.jpg',
    alt: 'Dramatic performance',
    category: 'theatre'
  },
  {
    id: 'theatre-5',
    src: '/images/gallery/theatre/FB_IMG_1767103900651.jpg',
    alt: 'Cultural event',
    category: 'theatre'
  },
  {
    id: 'theatre-6',
    src: '/images/gallery/theatre/FB_IMG_1767103962855.jpg',
    alt: 'Musical performance',
    category: 'theatre'
  },
  {
    id: 'theatre-7',
    src: '/images/gallery/theatre/FB_IMG_1767103771017.jpg',
    alt: 'Traditional performance',
    category: 'theatre'
  },
  {
    id: 'theatre-8',
    src: '/images/gallery/theatre/20250224_111534.jpg',
    alt: 'Theatre rehearsal',
    category: 'theatre'
  },
  {
    id: 'theatre-9',
    src: '/images/gallery/theatre/20250224_194409 (1).jpg',
    alt: 'Live stage performance',
    category: 'theatre'
  },
  {
    id: 'theatre-10',
    src: '/images/gallery/theatre/FB_IMG_1741092476909.jpg',
    alt: 'Drama performance',
    category: 'theatre'
  },
  {
    id: 'theatre-11',
    src: '/images/gallery/theatre/IMG-20231106-WA0060.jpg',
    alt: 'Theatre production scene',
    category: 'theatre'
  },
  {
    id: 'theatre-12',
    src: '/images/gallery/theatre/IMG-20250703-WA0020.jpg',
    alt: 'Cultural theatre event',
    category: 'theatre'
  },
  {
    id: 'awards-5',
    src: '/images/gallery/awards/My Photo 2008-02-19 (1) 0004.jpg',
    alt: 'Award recognition ceremony',
    category: 'awards'
  },
  {
    id: 'awards-6',
    src: '/images/gallery/awards/swararaj-chhota-gandharva-2026.jpeg',
    alt: 'Receiving the Swararaj Chhota Gandharva Smriti Award',
    category: 'awards',
    objectPosition: 'center 25%'
  }
];

export const galleryCategories = [
  { id: 'all', labelKey: 'gallery.filter_all' },
  { id: 'training', labelKey: 'gallery.filter_training' },
  { id: 'anchoring', labelKey: 'gallery.filter_anchoring' },
  { id: 'awards', labelKey: 'gallery.filter_awards' },
  { id: 'theatre', labelKey: 'gallery.filter_theatre' }
];
