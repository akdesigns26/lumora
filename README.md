# LUMORA — Liquid-Glass Movie & TV Streaming App

**Lumora** is a single-file, installable (PWA) streaming front-end for movies and TV shows.

- **Metadata:** [TMDB API](https://www.themoviedb.org/) (your own API key)
- **Playback:** [AutoEmbed](https://autoembed.me) (`https://autoembed.me/movie/tmdb/{id}` · `https://autoembed.me/tv/tmdb/{id}-{season}-{episode}`)
- **Backend:** Firebase Firestore — *everything* (TMDB key, embed URLs, brand, all ad banners) is editable remotely in one document: `settings/app`
- **Design:** iOS-26-style "liquid glass" — translucent blurred surfaces, aurora light, floating pill navigation

## Features

- Home (hero + Continue Watching + 6 curated rows), Movies, TV Shows (genres + sort + infinite scroll), Search (debounced live results), My List (device-local bookmarks)
- Full info pages: backdrop hero, cast, trailers, seasons, recommendations, share
- Watch pages: AutoEmbed player, season/episode picker, next/prev episode
- **Ad slots: top / middle / bottom on every page** — image banners or ad-network HTML (rendered sandboxed), each with height + optional auto-refresh, all controlled from Firebase
- PWA: installable on Android/iOS/desktop, offline app shell
- Demo mode with sample content until you add your TMDB key

## Quick start (3 steps)

1. **Firebase:** create a project → enable Firestore → create a *Web app* → copy the `firebaseConfig` and paste it into the `FIREBASE_CONFIG` block at the top of the `<script>` in `index.html`. Full walkthrough: the included setup guide PDF.
2. **Initialize the backend:** open `#/setup` on your site, paste `firebase/seed-settings.json` (fill in your TMDB key first), press **Save to Firebase**. Use the rules file `firebase/firestore.rules-open-setup` for this step, then switch to `firebase/firestore.rules`.
3. **Deploy:** push this folder to a GitHub repo → Settings → Pages → Deploy from branch `main` / root. Your app is live. For an Android APK use [PWABuilder.com](https://www.pwabuilder.com) (easy) or the included optional GitHub Actions workflow.

## Files

| File | Purpose |
|---|---|
| `index.html` | The entire app (UI + logic, single file) |
| `manifest.json` / `sw.js` / `icons/` | PWA install support |
| `firebase/seed-settings.json` | Paste into `#/setup` to initialize `settings/app` |
| `firebase/firestore.rules` | Safe security rules (public read, no client writes) |
| `firebase/firestore.rules-open-setup` | Temporary rules for first-time init via #/setup |
| `firebase/ad-examples.md` | Ready-to-paste ad slot examples |
| `.github/workflows/build-apk.yml` | Optional: build an Android APK on GitHub Actions |

## Customizing from Firebase

Edit `settings/app` in **Firebase Console → Firestore**. Key fields:

- `siteName`, `tagline`, `accentColor` — branding
- `tmdbApiKey` (or `tmdbReadToken`) — TMDB access
- `movieEmbedUrl` (uses `{id}`) · `tvEmbedUrl` (uses `{id}`, `{season}`, `{episode}`) · `playerParams` — playback
- `adsEnabled`, `showAdLabel`, `ads.<page>.<top|middle|bottom>` — every ad slot on every page

## Legal note

Lumora hosts no media files: metadata comes from TMDB and streams are embedded from third-party providers (AutoEmbed). Make sure your use complies with the laws of your country and with TMDB's terms of service.
