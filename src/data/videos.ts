export interface Video {
  id: string;
  src: string;
  title: string;
  category: 'anchoring' | 'training' | 'theatre' | 'feedback';
  thumbnail?: string;
}

export const videos: Video[] = [
  {
    id: 'anchoring-1',
    src: '/videos/anchoring/anchoring-sample-1.mp4',
    title: 'Event Anchoring',
    category: 'anchoring'
  },
  {
    id: 'anchoring-2',
    src: '/videos/anchoring/anchoring-sample-2.mp4',
    title: 'Corporate Hosting',
    category: 'anchoring'
  },
  {
    id: 'feedback-pps',
    src: '/videos/feedback/pps-engineering-feedback.mp4',
    title: 'Participant feedback: PPS Engineering Consultants Pvt Ltd',
    category: 'feedback',
    thumbnail: '/videos/feedback/pps-engineering-feedback.jpg'
  },
  {
    id: 'feedback-sachin-gogave',
    src: '/videos/feedback/sachin-gogave-feedback.mp4',
    title: 'Feedback from Sachin Gogave & Co LLP',
    category: 'feedback',
    thumbnail: '/videos/feedback/sachin-gogave-feedback.jpg'
  },
  {
    id: 'feedback-cooper-1',
    src: '/videos/feedback/cooper-corporation-feedback-1.mp4',
    title: 'Participant feedback: Cooper Corporation, Satara',
    category: 'feedback',
    thumbnail: '/videos/feedback/cooper-corporation-feedback-1.jpg'
  },
  {
    id: 'feedback-cooper-2',
    src: '/videos/feedback/cooper-corporation-feedback-2.mp4',
    title: 'Participant feedback: Cooper Corporation, Satara',
    category: 'feedback',
    thumbnail: '/videos/feedback/cooper-corporation-feedback-2.jpg'
  },
  {
    id: 'feedback-cooper-3',
    src: '/videos/feedback/cooper-corporation-feedback-3.mp4',
    title: 'Participant feedback: Cooper Corporation, Satara',
    category: 'feedback',
    thumbnail: '/videos/feedback/cooper-corporation-feedback-3.jpg'
  },
  {
    id: 'feedback-cooper-4',
    src: '/videos/feedback/cooper-corporation-feedback-4.mp4',
    title: 'Participant feedback: Cooper Corporation, Satara',
    category: 'feedback',
    thumbnail: '/videos/feedback/cooper-corporation-feedback-4.jpg'
  }
];

export const getVideosByCategory = (category: Video['category']) =>
  videos.filter(video => video.category === category);
