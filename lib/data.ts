export type Track = {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  cover: string;
  duration: string;
  genre: string;
  plays: number;
  releaseYear: number;
};

export type Artist = {
  id: string;
  name: string;
  bio: string;
  city: string;
  followers: number;
  cover: string;
};

export const artists: Artist[] = [
  {
    id: "lumen-fox",
    name: "Lumen Fox",
    bio: "Берлинский lo-fi проект 19-летнего продюсера. Тёплые сэмплы, кассетный sheen, ночные настроения.",
    city: "Berlin",
    followers: 12400,
    cover: "linear-gradient(135deg,#a855f7,#ec4899)",
  },
  {
    id: "neon-koi",
    name: "Neon Koi",
    bio: "Indie-electronica дуэт из Лиссабона. Синтезаторы, дрейфующие вокалы и танцпол после полуночи.",
    city: "Lisbon",
    followers: 8800,
    cover: "linear-gradient(135deg,#22d3ee,#6366f1)",
  },
  {
    id: "saint-orchid",
    name: "Saint Orchid",
    bio: "Сонграйтер из Тбилиси. Гитара, фортепиано, голос — и ничего лишнего.",
    city: "Tbilisi",
    followers: 5300,
    cover: "linear-gradient(135deg,#f59e0b,#ef4444)",
  },
  {
    id: "kid-mirage",
    name: "Kid Mirage",
    bio: "Hyperpop из Варшавы. Громко, ярко, для тех, кто живёт со скоростью браузера.",
    city: "Warsaw",
    followers: 17200,
    cover: "linear-gradient(135deg,#10b981,#3b82f6)",
  },
  {
    id: "violet-static",
    name: "Violet Static",
    bio: "Shoegaze-трио из Хельсинки. Стены гитар, бархатные вокалы.",
    city: "Helsinki",
    followers: 4100,
    cover: "linear-gradient(135deg,#8b5cf6,#06b6d4)",
  },
  {
    id: "nora-bloom",
    name: "Nora Bloom",
    bio: "Bedroom-pop из Праги. Песни о первом курсе и пустых трамваях.",
    city: "Prague",
    followers: 9600,
    cover: "linear-gradient(135deg,#f472b6,#fb7185)",
  },
];

export const tracks: Track[] = [
  {
    id: "t1",
    title: "Midnight Tape",
    artist: "Lumen Fox",
    artistId: "lumen-fox",
    cover: "linear-gradient(135deg,#a855f7,#ec4899)",
    duration: "3:24",
    genre: "Lo-fi",
    plays: 184320,
    releaseYear: 2025,
  },
  {
    id: "t2",
    title: "Soft Static",
    artist: "Lumen Fox",
    artistId: "lumen-fox",
    cover: "linear-gradient(135deg,#7c3aed,#f43f5e)",
    duration: "2:58",
    genre: "Lo-fi",
    plays: 92100,
    releaseYear: 2025,
  },
  {
    id: "t3",
    title: "After Hours Club",
    artist: "Neon Koi",
    artistId: "neon-koi",
    cover: "linear-gradient(135deg,#22d3ee,#6366f1)",
    duration: "4:11",
    genre: "Indie-electronica",
    plays: 220400,
    releaseYear: 2025,
  },
  {
    id: "t4",
    title: "Lisbon, 3 AM",
    artist: "Neon Koi",
    artistId: "neon-koi",
    cover: "linear-gradient(135deg,#0ea5e9,#8b5cf6)",
    duration: "3:47",
    genre: "Indie-electronica",
    plays: 145900,
    releaseYear: 2024,
  },
  {
    id: "t5",
    title: "Letter from Tbilisi",
    artist: "Saint Orchid",
    artistId: "saint-orchid",
    cover: "linear-gradient(135deg,#f59e0b,#ef4444)",
    duration: "3:02",
    genre: "Indie-folk",
    plays: 67400,
    releaseYear: 2025,
  },
  {
    id: "t6",
    title: "Loud / Glow",
    artist: "Kid Mirage",
    artistId: "kid-mirage",
    cover: "linear-gradient(135deg,#10b981,#3b82f6)",
    duration: "2:38",
    genre: "Hyperpop",
    plays: 312800,
    releaseYear: 2025,
  },
  {
    id: "t7",
    title: "Sugar Sugar Crash",
    artist: "Kid Mirage",
    artistId: "kid-mirage",
    cover: "linear-gradient(135deg,#84cc16,#06b6d4)",
    duration: "2:12",
    genre: "Hyperpop",
    plays: 198000,
    releaseYear: 2024,
  },
  {
    id: "t8",
    title: "Helsinki Bloom",
    artist: "Violet Static",
    artistId: "violet-static",
    cover: "linear-gradient(135deg,#8b5cf6,#06b6d4)",
    duration: "5:08",
    genre: "Shoegaze",
    plays: 48200,
    releaseYear: 2025,
  },
  {
    id: "t9",
    title: "Empty Tram",
    artist: "Nora Bloom",
    artistId: "nora-bloom",
    cover: "linear-gradient(135deg,#f472b6,#fb7185)",
    duration: "3:33",
    genre: "Bedroom-pop",
    plays: 121500,
    releaseYear: 2025,
  },
  {
    id: "t10",
    title: "First Semester",
    artist: "Nora Bloom",
    artistId: "nora-bloom",
    cover: "linear-gradient(135deg,#ec4899,#f59e0b)",
    duration: "3:19",
    genre: "Bedroom-pop",
    plays: 88700,
    releaseYear: 2024,
  },
];

export const playlists = [
  {
    id: "p1",
    title: "Night Drive",
    description: "Лучшее, что играет в наушниках после 23:00",
    cover: "linear-gradient(135deg,#a855f7,#06b6d4)",
    trackIds: ["t1", "t3", "t4", "t8"],
  },
  {
    id: "p2",
    title: "Loud Energy",
    description: "Для разгонки, для дороги, для зала",
    cover: "linear-gradient(135deg,#f43f5e,#f59e0b)",
    trackIds: ["t6", "t7", "t9"],
  },
  {
    id: "p3",
    title: "Soft Mornings",
    description: "Кофе, тёплый свет, медленные мысли",
    cover: "linear-gradient(135deg,#f472b6,#22d3ee)",
    trackIds: ["t2", "t5", "t10"],
  },
];

export function getTrack(id: string): Track | undefined {
  return tracks.find((t) => t.id === id);
}

export function getArtist(id: string): Artist | undefined {
  return artists.find((a) => a.id === id);
}

export function getTracksByArtist(artistId: string): Track[] {
  return tracks.filter((t) => t.artistId === artistId);
}

export function formatPlays(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}
