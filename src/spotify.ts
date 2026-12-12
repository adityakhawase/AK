export type NowPlaying = {
  playing: boolean;
  title?: string;
  artist?: string;
  albumImage?: string;
  songUrl?: string;
  progressMs?: number;
  durationMs?: number;
};

const ENDPOINT = import.meta.env.VITE_SPOTIFY_NOW_PLAYING_URL as string | undefined;

export async function fetchNowPlaying(): Promise<NowPlaying | null> {
  if (!ENDPOINT) return null; // not configured -> no fake data
  try {
    const res = await fetch(ENDPOINT, { headers: { Accept: "application/json" }, cache: "no-store" });
    if (res.status === 204) return { playing: false };
    if (!res.ok) return { playing: false };
    const data = (await res.json()) as NowPlaying;
    return {
      playing: Boolean(data.playing),
      title: data.title,
      artist: data.artist,
      albumImage: data.albumImage,
      songUrl: data.songUrl,
      progressMs: typeof data.progressMs === "number" ? data.progressMs : undefined,
      durationMs: typeof data.durationMs === "number" ? data.durationMs : undefined,
    };
  } catch {
    return { playing: false };
  }
}
