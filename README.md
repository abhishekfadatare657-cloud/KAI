# KAI — Japanese Samurai Luxury Android App

KAI is an independent Android application project. It does not modify or depend on REINA or ROYALX.

## Current project status

This repository is a **GitHub-ready Android foundation / functional UI prototype**, not a finished production release. It includes:
- Jetpack Compose app shell and five-destination bottom navigation (Home, People, Library, Search, More)
- More side drawer with COMIEX, Games, Video Player, Settings & Control and utility shortcuts
- Obsidian / lacquer dark theme with imperial gold and section accent colours
- Home dashboard prototype and dedicated section landing screens
- Settings toggles persisted with Android Preferences DataStore
- Android photo/video picker integration for selecting media (copy-to-private-library workflow is a planned next implementation)
- Basic project structure, build configuration and GitHub files

The full approved feature scope (performer and character management, comic reader, games, robust media library/import-copy, video playback/subtitles/translations, PIN lock, backups/restore, recycle bin, etc.) is documented in `docs/FEATURE-ROADMAP.md`. Those features are **not yet fully implemented**. Do not treat this prototype as a production-ready app.

## Requirements

- Android Studio Ladybug or newer
- JDK 17
- Android SDK 35
- Gradle 8.9 (Android Gradle Plugin 8.7.3)

## Open and run

1. Download or clone this repository.
2. Open the `KAI-Android` folder in Android Studio.
3. Allow Gradle sync to complete.
4. Run the `app` configuration on an Android 8.0+ device/emulator.

The Android Gradle wrapper scripts are included. If the wrapper JAR is absent in your checkout, use Android Studio's Gradle tooling or regenerate it with `gradle wrapper --gradle-version 8.9`.

## GitHub upload

Create a new empty GitHub repository named `KAI-Android`, then upload/push the contents of this folder. Never add signing keys, passwords, local.properties or private media to Git.

## Privacy and media note

The app currently uses Android's system Photo Picker. A selected URI is not yet copied into KAI-managed private storage. The approved persistent media-copy workflow must be completed before claiming imported media survives deletion of the gallery original. Likewise, the full app-lock/PIN, backup/restore and other roadmap systems remain future implementation work.

## License

No license has been selected. Add a license only after deciding how you want others to use the source.
