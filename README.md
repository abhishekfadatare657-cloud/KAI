# KAI — Samurai Luxury PWA (Project Foundation)

This is the first runnable web-app foundation for KAI. It is a separate React + TypeScript Progressive Web App intended for Android phones and GitHub Pages hosting.

## Current implementation
- Responsive dark lacquer / imperial-gold visual shell.
- Five-destination bottom navigation and More side drawer.
- Home dashboard and quick-access cards.
- Library import for images, GIFs and videos.
- Imported file blobs stored in IndexedDB on the current browser/device.
- Local media listing, search, basic favourite toggle and delete.
- Basic video-library listing.
- PWA manifest and service-worker shell caching.
- Placeholder section pages for People, COMIEX, Games and Settings.

## Important: this is not the completed KAI app
The approved full scope is much larger. Performer profiles, COMIEX reader and series management, playable games, full video playback controls, subtitle translation, secure PIN lock, verified backup/restore, recycle-bin recovery, cloud sync, rich 3D scenes and full search/indexing are not implemented yet. The UI marks or documents some of these as pending. Do not treat this foundation as a production-ready release.

## Run locally
Install Node.js 20 or later, then:
```bash
npm install
npm run dev
```
Open the local Vite URL on your device/browser.

Build:
```bash
npm run build
```
The production files are written to `dist/`.

## Publish with GitHub Pages
1. Create a new public GitHub repository named `kai-pwa`.
2. Upload the contents of this project (not the enclosing ZIP folder).
3. In repository Settings → Pages, select **GitHub Actions** as the build/deployment source.
4. Add a workflow that installs dependencies, runs `npm run build`, and deploys `dist/` using the official GitHub Pages Actions.
5. Because this project uses Vite with a relative base (`./`), it is configured for project-page paths.

## Android phone workflow
You can upload/extract/edit the source from a mobile browser or GitHub mobile app. A cloud development environment such as GitHub Codespaces can run the Node build, subject to account availability and usage limits. GitHub Pages hosting itself does not compile the project automatically without a configured workflow.

## Storage and privacy notes
- IndexedDB media storage is local to the browser origin and profile. Browser storage may be cleared by the user or evicted by the browser under storage pressure.
- This is not the same as a guaranteed Android private app directory. A PWA cannot promise media survives uninstall, browser-data clearing, or every device migration.
- Cloud backup and account sync require a separate backend and explicit user authentication/consent.
- The initial service worker caches the app shell and same-origin GET responses; it is not a complete offline media manager.

## Design direction
Obsidian / dark lacquer foundation, imperial gold brand accent, section accents in crimson, jade, sapphire, amethyst, bronze, sakura pink and teal. This project is independent of REINA and ROYALX.
