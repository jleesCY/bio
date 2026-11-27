## Overview
mi. Edits is a simple, private editor for video and sound, built around the Pill. Cut and trim clips on a timeline that moves under your thumb, add music and voiceovers on their own lanes, join clips with transitions, tidy up a recording, and export at the quality you want. Your originals are never changed, and nothing leaves your phone.

## Key Features
- **One Pill for everything:** Split, Add, Play, Export and Settings, turning into each clip's tools when you select it. Swipe right to undo, left to redo, up to go back.
- **A timeline for thumbs:** a fixed playhead with the edit sliding under it, pinch to zoom, trim handles, hold to reorder, flick to delete, and a live preview as you scrub.
- **Video:** speed, colour, volume and fades per clip; fade, dissolve and fade-to-black transitions; 9:16, 1:1, 4:5 or 16:9.
- **Audio editor:** a big waveform to select, delete, keep or split a region, with fades, pitch and loudness levelling.
- **Export** in the background with the phone's hardware encoder, up to 4K 60, to MP4, MOV, WebM, GIF, MP3, FLAC and more.

## Architecture & Technologies
- **Kotlin & Jetpack Compose**: A native Android UI in Material 3 Expressive, including a custom-drawn, gesture-driven timeline.
- **FFmpeg**: A custom LGPL arm64 build with MediaCodec hardware encoding and my own patches, run as a separate process.
- **Media3**: Live preview of the edit while scrubbing.
- **Foreground service**: Background exports with a progress notification that can cancel them.
- **Pure timeline functions**: Every edit is a tested `Project -> Project` function, which makes undo and redo trivial.

## Technical Challenges
Exporting runs a custom FFmpeg build (LGPL only, arm64) compiled from source with Android's MediaCodec hardware encoders. Android's Codec2 encoders ended the real encode after FFmpeg's header probe, so the build applies a patch of my own to FFmpeg to fix it. FFmpeg runs as a separate process inside a foreground service, so a long 4K export survives leaving the app and can be cancelled from its notification.

The editor never touches a user's files: a project only points at media. Every edit is a pure `Project -> Project` function on the timeline (the main track is magnetic; transitions overlap and are capped at half of either clip), which makes undo and redo trivial and every edit unit-testable. The export plan, from project and choices to the exact FFmpeg command, is a pure, tested function too, while the live preview runs on Media3.
