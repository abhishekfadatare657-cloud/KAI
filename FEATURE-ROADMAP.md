# KAI approved feature roadmap

## Product identity
- Independent Android app and codebase; no changes to REINA or ROYALX.
- Japanese Samurai Luxury: obsidian/lacquer dark base, imperial gold brand accent.
- Section accents: crimson, jade, sapphire, amethyst, bronze, sakura pink and teal.
- Cinematic 3D / animated Samurai environments with performance-adaptive effects.

## Main navigation
Five bottom destinations: Home, People, Library, Search, More.
More opens a side drawer containing COMIEX, Games, Video Player, Settings & Control, Favourites, Recently Viewed, Downloads and Storage Management.
Inner navigation is hybrid: full-screen section pages, tabs only in suitable subsections.

## Home & Dashboard
Home dashboard; custom gallery hero banner; Quick Access; Recently Added; Recently Viewed; Featured Content; global search; customizable layout.

## Performers & Profiles
Performers home; performer gallery and profiles; biographies; portraits, GIFs, videos and comics; favourites; recently viewed; custom collections; add/edit/delete; notes; search/sort/filter.

## COMIEX
Independent COMIEX page; character gallery/profiles/biographies/portraits; comics, reader, stories, chapters and series management; import comics; add characters; favourites; recently viewed; collections; search/filter; notes; image history.

## Games
Games home; Queen's Guess; memory and arcade games; scores/history; achievements/rewards; settings.

## Video Player
Video library/browser; playback controls; subtitles and translated captions; speed; settings; recently played; favourites; playlists.

## Library & Media
Images/GIFs/videos; import GIFs; GIF pause/play state persistence; assign GIFs to performer profiles; downloads; import; favourites; playlists; recycle bin; storage manager; search/filter.

## Settings & Controls
Settings home; App Lock ON/OFF; numeric PIN; rotating mechanical dial concept; change PIN; theme; appearance/fonts; language; privacy; notifications; backup/restore; clear cache; storage; About; help/support.

## Data & System
Persistent local storage; automatic settings saving; preserve imported media and profile/character assignments; export/import; backup verification; restore confirmation; recycle-bin recovery; storage monitoring.

## Mandatory media persistence behaviour
When implemented, importing a gallery video or GIF must copy the actual media bytes into app-managed private storage. KAI must play its own copy if the original gallery item is deleted. KAI-downloaded media must also be stored in the managed library. Keep assignments and playback state persistent. Explicitly deleted KAI media may be recoverable through the recycle bin. Clearing app data or uninstalling without backup can remove private files; do not promise otherwise.

## Production implementation still required
- Complete Room database schema, migrations and repositories
- Actual media import-and-copy pipeline, file integrity checks, thumbnails and recycle bin
- Video playback engine and subtitle/caption translation workflow
- Full performer/character CRUD and collections
- Comic reader and series/story management
- Games and score persistence
- Secure PIN/app lock and rotating dial UI
- Backup/export/import with verification and restore safety
- Search indexing across all content
- Accessibility, tests, performance profiling and release signing
