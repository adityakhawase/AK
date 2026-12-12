/**
 * LIVE Spotify Now Playing endpoint (serverless example).
 * Deploy on Vercel/Netlify/Cloudflare worker-style adapter.
 *
 * Required env vars (server-side only):
 *  - SPOTIFY_CLIENT_ID
 *  - SPOTIFY_CLIENT_SECRET
 *  - SPOTIFY_REFRESH_TOKEN
 *
 * Frontend env var:
 *  - VITE_SPOTIFY_NOW_PLAYING_URL=https://your-domain/api/now-playing
 */
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-store");

  const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN;
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!refresh_token || !clientId || !clientSecret) {
    return res.status(500).json({ error: "Spotify env vars not configured" });
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token }),
  });

  if (!tokenRes.ok) return res.status(200).json({ playing: false });
  const { access_token } = await tokenRes.json();
  if (!access_token) return res.status(200).json({ playing: false });

  const now = await fetch("https://api.spotify.com/v1/me/player/currently-playing?additional_types=track", {
    headers: { Authorization: `Bearer ${access_token}` },
    cache: "no-store",
  });

  if (now.status === 204 || now.status > 400) {
    return res.status(200).json({ playing: false });
  }

  const song = await now.json();
  if (!song || !song.item) return res.status(200).json({ playing: false });

  return res.status(200).json({
    playing: Boolean(song.is_playing),
    title: song.item.name,
    artist: Array.isArray(song.item.artists) ? song.item.artists.map((a) => a.name).join(", ") : undefined,
    albumImage: song.item.album?.images?.[0]?.url,
    songUrl: song.item.external_urls?.spotify,
    progressMs: song.progress_ms ?? 0,
    durationMs: song.item.duration_ms ?? 0,
  });
}
