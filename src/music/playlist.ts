export type Track = {
  title: string;
  artist: string;
  album: string;
  year: string;
  /** Album artwork local path */
  artwork: string;
  /** Artist image local path (optional) */
  artistImage?: string;
  /** Audio file path relative to public/ */
  src: string;
};

const base = import.meta.env.BASE_URL || "/";

export function resolveMusicPath(path: string) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.replace(/^\/+/, "");
  return `${base}${clean}`.replace(/([^:]\/)\/+/g, "$1");
}

/**
 * Manual playlist: add/remove songs here.
 * Audio/artwork files live in public/music/ for GitHub Pages.
 * Metadata verified from local file tags + iTunes Search / Deezer.
 */
export const playlist: Track[] = [
  {
    title: "Dead Inside",
    artist: "АДЛИН",
    album: "Dead Inside (Single)",
    year: "2021",
    artwork: "music/artwork/dead-inside.jpg",
    artistImage: "music/artwork/artists/adlin.jpg",
    src: "music/Dead%20Inside.mp3",
  },
  {
    title: "Break My Heart",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    year: "2020",
    artwork: "music/artwork/break-my-heart.jpg",
    artistImage: "music/artwork/artists/dua-lipa.jpg",
    src: "music/Break%20My%20Heart.mp3",
  },
  {
    title: "End of Beginning",
    artist: "Djo",
    album: "DECIDE",
    year: "2022",
    artwork: "music/artwork/end-of-beginning.jpg",
    artistImage: "music/artwork/artists/djo.jpg",
    src: "music/End%20of%20Beginning.mp3",
  },
  {
    title: "I Wanna Be Yours",
    artist: "Arctic Monkeys",
    album: "AM",
    year: "2013",
    artwork: "music/artwork/i-wanna-be-yours.jpg",
    artistImage: "music/artwork/artists/arctic-monkeys.jpg",
    src: "music/I%20Wanna%20Be%20Yours.mp3",
  },
  {
    title: "MONTAGEM ELDER - SLOWED",
    artist: "Dj Samir, Nulteex, John Bis.T & RXDXVIL",
    album: "MONTAGEM ELDER",
    year: "2026",
    artwork: "music/artwork/montagem-elder.jpg",
    src: "music/MONTAGEM%20ELDER%20-%20SLOWED.mp3",
  },
  {
    title: "Moonlight",
    artist: "Kali Uchis",
    album: "Red Moon In Venus",
    year: "2023",
    artwork: "music/artwork/moonlight.jpg",
    artistImage: "music/artwork/artists/kali-uchis.jpg",
    src: "music/Moonlight.mp3",
  },
];
