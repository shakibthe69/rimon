const BASE_URL = import.meta.env.BASE_URL;

export const MEDIA = {
  music: `${BASE_URL}assets/music.mpeg`,
  video: `${BASE_URL}assets/vedio.mp4`,
} as const;

export const STORY_LINES = [
  'Every beautiful story begins with a moment...',
  'Somewhere in this world, one heart found another.',
  'Today, Rimon has something special to say.',
] as const;

export const ROMANTIC_PARAGRAPHS = [
  'Dear Sejuti,',
  'Some people enter our lives unexpectedly, but slowly become the most beautiful part of our story.',
  'Rimon may not be perfect, and he cannot promise that every day will be easy. But he wants to promise something more meaningful: to keep choosing you, respecting you, supporting you, and making you smile.',
  'He dreams of sharing ordinary mornings, unexpected adventures, silly conversations, little arguments, countless memories, and beautiful sunsets with you.',
  "He doesn't just want a beautiful love story. He wants a real one — built on trust, patience, friendship, respect, and endless care.",
  'If the future allows, he wishes to hold your hand through every chapter of life.',
  'Because the best future is not about having everything. It is about having someone with whom every little moment feels special.',
] as const;

export interface FutureDream {
  id: number;
  title: string;
  subtitle: string;
  icon: 'sparkles' | 'compass' | 'heart' | 'crown' | 'infinity';
}

export const FUTURE_DREAMS: FutureDream[] = [
  {
    id: 1,
    title: 'More beautiful memories.',
    subtitle: 'Quiet evenings, spontaneous laughter, and stories we will smile about forever.',
    icon: 'sparkles',
  },
  {
    id: 2,
    title: 'Exploring new places together.',
    subtitle: 'Walking hand in hand beneath unfamiliar skies and unforgettable sunsets.',
    icon: 'compass',
  },
  {
    id: 3,
    title: "Supporting each other's dreams.",
    subtitle: 'Standing side by side through every ambition, challenge, and triumph.',
    icon: 'heart',
  },
  {
    id: 4,
    title: 'Celebrating little achievements.',
    subtitle: 'Finding magic in ordinary victories and cheering loudest for one another.',
    icon: 'crown',
  },
  {
    id: 5,
    title: 'Growing together with love and respect.',
    subtitle: 'Choosing patience, kindness, and friendship through every chapter of life.',
    icon: 'infinity',
  },
];
