# KAI implementation notes (2026-12-28)

This update preserves the existing project files and assets except for the following targeted PWA changes:

- Corrected the Home hero image and app icon paths to match the files at the project root.
- Added a Settings > Change Hero Banner image picker with persistent browser-side storage.
- Updated the standalone PWA People directory to the 20 requested names and large two-column portrait cards.
- Added the 15 requested COMIEX character profiles and matching portrait cards.
- Added Search Image and Paste Image actions to People and COMIEX character cards.
- Added a two-column COMIEX comic cover grid, per-comic cover selection/replacement, character assignment, and a PDF reader surface.
- Added a service-worker cache revision so corrected assets are refreshed.
- Improved the standalone PWA lock toggle so disabling it removes the lock gate immediately.

## Important platform limitations

The uploaded project contains multiple separate implementations: a standalone HTML/JavaScript PWA, a React/Vite source tree, and a native Android Compose prototype. The current Android launcher is the native Compose prototype; it does not load the standalone PWA. This update modifies the standalone PWA only. The React and native Android implementations have not been fully unified or rebuilt.

Persistent linking to the original PDF file uses the browser File System Access API and stores the file handle rather than copying the PDF into the KAI library. That API is not supported by all browsers, including many Android browser/WebView configurations. In those environments the app intentionally reports that original-location import is unavailable rather than silently copying the PDF. A native Android Storage Access Framework integration is still required for reliable Android PDF import and persisted URI permissions.

The PDF reading surface uses the browser's built-in PDF viewer. Its controls and capabilities vary by browser. A custom native comic reader, exact page-resume persistence, and guaranteed full-screen/zoom behaviour across Android devices are not yet verified.

The source archive does not include installed Node dependencies or a complete Gradle wrapper distribution, so a full Vite/Android build could not be run in this environment. JavaScript syntax was checked with Node. Device-level interaction, clipboard permission, image-picker, PDF permission and restart tests remain required.

This update is therefore a targeted PWA implementation, not a claim that every issue across all three application implementations is fixed.


## KAI profile, image persistence and COMIEX update

- People and COMIEX character portraits open dedicated full-screen dossier views with horizontal tabs. People tabs: Overview, Images, GIFs, Videos, About. Character tabs: Overview, Comics, About.
- Profile portrait paste supports the browser paste event and the Clipboard API where available, with an image-picker fallback. Portraits and comic cover images are stored as Blob records in IndexedDB, not temporary object URLs or localStorage data URLs.
- Home hero replacement is stored in IndexedDB and restored on launch.
- COMIEX comics use a two-column cover grid, editable cover images and multi-character assignment.
- PDF import uses persistent file handles when the browser supports the File System Access API. In browsers without persistent handles, a local IndexedDB PDF copy is used as a compatibility fallback; this fallback does not meet a strict no-copy/original-path-only requirement.
- The PDF is displayed in a full-screen reader using the browser's built-in PDF controls.
- The native Compose Android application in MainActivity.kt remains the pre-existing prototype and is not wired to this PWA implementation. These changes therefore apply to the standalone HTML/PWA implementation, not to a compiled native Android APK.


## KAI Young Stars and POT winner update

- Added the separate **Young Stars** subsection to the existing standalone PWA People directory, seeded with exactly 20 requested adult public-figure names and stable `kai-young-star-*` identifiers where new records were required.
- Existing People records are retained. Matching existing profiles are reused rather than duplicated; legacy duplicate Young Stars records are merged into one canonical record and award references are remapped.
- Young Stars use the existing profile-card and dossier components, including Overview, Images, GIFs, Videos and About tabs. Portrait placeholders are used where no verified, non-explicit portrait asset was supplied; the existing image search and paste workflows remain available (image search now defaults to safe-search and portrait-focused terms).
- POT winner state, single-current-winner switching, award history, winner-only dossier styling and winner-only animation persistence use the existing localStorage / IndexedDB architecture.
- Changed Winner GIFs now opens a dedicated animation-selection page with a preview of the bundled Golden Cherry-Tree Branches GIF, a custom GIF/video upload option and persistent reset-to-default control.
- The existing Golden Sakura GIF asset is reused; no new third-party runtime dependencies or global background changes were introduced.
- Bumped the service-worker cache key to refresh the updated PWA shell.

### Verification and limitations for this update

- `node --check app.js`: passed.
- Static HTML/profile-count/asset-reference checks and ZIP integrity checks: passed.
- Browser interaction, browser-restart persistence, Android device rendering, service-worker installation/upgrade and PDF-reader regression were not executed on a physical device or in a browser automation environment.
- The uploaded project contains separate standalone PWA, React/Vite and native Android Compose implementations. This update targets the standalone `index.html` / `app.js` PWA, which owns the existing service-worker and dossier UI. The React/Vite and native Android implementations were intentionally left unchanged; the native Compose launcher is not wired to this PWA in the supplied project.
- No verified portrait image files for the 20 new names were present in the uploaded archive. Non-explicit initials placeholders are used until a portrait is assigned; no explicit media was added.
