/**
 * Example OAuth helper for getting a SPOTIFY_REFRESH_TOKEN (run once).
 * 1. Create Spotify app, set redirect URI to http://localhost:3000/callback
 * 2. Open /login, authorize, then copy refresh_token from /callback response.
 * 3. Store refresh_token as server env var. Never expose it to frontend.
 */
import express from "express";
import fetch from "node-fetch";

const app = express();
const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const redirect_uri = process.env.SPOTIFY_REDIRECT_URI || "http://localhost:3000/callback";
const scope = "user-read-currently-playing user-read-playback-state";

app.get("/login", (_req, res) => {
  const params = new URLSearchParams({
    response_type: "code",
    client_id,
    scope,
    redirect_uri,
  });
  res.redirect(`https://accounts.spotify.com/authorize?${params.toString()}`);
});

app.get("/callback", async (req, res) => {
  const code = req.query.code;
  const basic = Buffer.from(`${client_id}:${client_secret}`).toString("base64");
  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri }),
  });
  const data = await tokenRes.json();
  res.json({ refresh_token: data.refresh_token }); // store server-side only
});

app.listen(3000);
