# For My Chellakutty - Valentine's Day PWA v3

A personal, interactive Valentine's Day love experience for Jasmine.

## Features

- **4-scene interactive experience** with cinematic transitions
- **Naughty Mode toggle** (top-right) - switches between Sweet and Spicy content
- **Tease Button** - random flirty one-liners after revealing all reasons (12 total)
- **Secret Lock** - long-press the lock icon on Memories scene for 2.5s to unlock a hidden memory
- **Kiss Meter** - tap the glowing hearts floating up to fill the meter and unlock a reward
- **"For your eyes only"** disclaimer in Spicy mode
- Fully responsive on mobile (iPhone Safari optimized)
- Works offline as a PWA

## Files

- `index.html` - Complete self-contained PWA app
- `valentine.jsx` - React JSX version (for previewing in dev tools / Claude artifacts)
- `manifest.json` - PWA config
- `sw.js` - Service worker for offline support

## Deploy to GitHub Pages

1. Go to [github.com/new](https://github.com/new) and create a repo (e.g. `valentine`), set to **Public**
2. Click **"uploading an existing file"** and drag in: `index.html`, `manifest.json`, `sw.js`
3. Click **Commit changes**
4. Go to **Settings** > **Pages** > Source: `main` branch, `/ (root)` > **Save**
5. Wait 1-2 minutes, then share: `https://YOUR_USERNAME.github.io/valentine/`

(You do NOT need to upload valentine.jsx - that's just for local testing)
