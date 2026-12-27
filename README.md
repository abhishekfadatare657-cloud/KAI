# KAI — Samurai Luxury (PWA)

KAI is an independent, mobile-first web app. This ZIP is a PWA project for GitHub Pages, configured for the repository path `/KAI/`.

## Included in this build

- Home, People, Library, Search and More navigation.
- 50 preloaded performer dossiers in the approved order.
- Two-column Imperial Directory with portrait placeholders, name search and live image/video/GIF counters.
- Per-dossier Choose Image, Search Image and Paste Image actions.
- Full-screen dossier pages with Images, Videos, GIFs and About sections.
- Library import for images, GIFs and videos.
- Multi-performer assignment through the Assign to Dossier picker.
- IndexedDB storage for imported files, profile portraits and performer-to-media associations.
- Dark lacquer and imperial-gold visual system, Samurai-inspired English typography, animated shimmer and responsive layouts.
- PWA manifest and service-worker shell caching.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Vite writes the production site to `dist/`. Deploy the contents of `dist/` to GitHub Pages. This project is configured with `base: '/KAI/'` for `https://<account>.github.io/KAI/`.

## GitHub Pages deployment

Use a GitHub Actions workflow that runs `npm install`, `npm run build`, and publishes `dist/` with the official Pages artifact/deployment actions. Do not publish the raw source folder as the website.

## Storage and browser limitations

Imported files and profile portraits are stored in browser-managed IndexedDB. Assigning one media item to multiple dossiers stores multiple references to the same media record; it does not duplicate the file. Browser storage can be cleared or evicted, and uninstalling/clearing browser data can remove local media. Export/restore backup is not implemented in this build. Use a browser profile with sufficient storage and keep independent copies of important media.

## Known implementation limits

- Search Image opens a Google Images search in the device's default browser; a web app cannot force Samsung Internet to be the selected browser.
- Clipboard image paste depends on browser clipboard permissions and secure-context support. Choose Image is the fallback.
- About is a placeholder for user-entered biographies; biography editor is not included yet.
- App Lock is a visual settings entry only; secure PIN authentication is not implemented.
- Backup/restore, full COMIEX, complete Games, downloads manager, recycle bin, advanced player/subtitles and native Android-private storage are not implemented yet.
- CSS ambient animation is used; no looping background video is included.
- The 50 dossiers start with neutral initials placeholders. Profile photographs are not bundled.

## Language and design rule

All interface text is English. The typography and visual presentation are Samurai-inspired, but no Japanese characters or Japanese-language labels are used.
