export interface PodcastEpisode {
  id: string; // YouTube video ID
  title: string;
  views: number;
}

// shortcut: view counts were copied from YouTube on 2026-12-15 and only set the order.
// Re-check and re-sort when new episodes are added.
const episodes: PodcastEpisode[] = [
  { id: 'tK6Nv-nzhVE', title: 'मनातली ती ताकद कुठून आणायची? | Ft. Dr. Mridula Apte', views: 44370 },
  { id: 'RK0KDkr7BqY', title: 'वास्तू विचार - जीवन विकासासाठी! | Ft. Sarita Risbud', views: 14964 },
  { id: '4C7mfupfTh0', title: 'नाव, नंबर आणि नशीब: नेमकं सत्य काय? | Ft. Sarita Risbud', views: 8740 },
  { id: 'xK0hp4rZc4c', title: 'छोटे उद्योग World Class कसे होतील? | Mr. Chintamani Kelkar', views: 7368 },
  { id: 'Z9QkeJj1HSg', title: 'Passive Income कसं Generate होईल? | Ft. Mr. Adarsh S.N., CEO, PBA Capital', views: 6261 },
  { id: 'sxEf72QDmnw', title: 'The Carbon Conversation | Ft. Dr. Aboli Kulkarni, Dr. Rohan Shetti', views: 4941 },
  { id: 'x6w3w8j87eA', title: 'AI, ChatGPT: भीती की संधी? | Dr. Girish Kulkarni, CEO, Vidhan.ai', views: 3373 },
  { id: 'tyGUtMkZ6_k', title: 'Stress ला कसं Manage करता येईल? | Ft. वैद्य गौरी देशपांडे-खरे', views: 1287 },
  { id: '0VaWr0Xvamc', title: "थेट बँकेत जाण्यापेक्षा 'चॅनेल पार्टनर' मार्फत कर्ज घेण्याचे ५ फायदे | Ft. Mr. Vivek Bidnur", views: 576 }
];

export const podcastEpisodes = [...episodes].sort((a, b) => b.views - a.views);
