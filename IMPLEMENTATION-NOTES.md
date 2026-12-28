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
