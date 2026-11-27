## Overview
mi. Notes is a notes app that stays out of your way. Your notes sit in folders on one calm page, with the Pill at the bottom to search them, start a new one, and swipe to Settings or Recently Deleted. Write with real formatting and lists that behave, pin what matters, and hold a note to drag it where you want it. Everything stays on your phone, in a plain format you can back up, export as Markdown and take anywhere.

It's the second mi. app, and its code became the shared kit (sheets, settings, storage, updates) that every newer mi. app starts from.

## Key Features
- **One Pill for everything:** tap + for a new note, hold to search, swipe for Settings or Recently Deleted. In a note it becomes the toolbar: swipe right to undo, left to redo, up to go back.
- **Rich text:** title, heading and subheading styles, bold, italic, underline, strikethrough, any text size, colours, highlights and alignment, all on one small panel where the keyboard was.
- **Lists that behave:** bullets, numbers and checklists carry on with Enter and end with Enter twice, six levels deep.
- **Scan text** from a photo, read entirely on the phone, lists and all: boxes become a checklist (ticked ones ticked), dots become bullets, numbers a numbered list.
- **Your data, your files:** one-file backups, Markdown export and import, and `minotes://` links for automation apps like Tasker.

## Architecture & Technologies
- **Kotlin & Jetpack Compose**: A native Android UI in Material 3 Expressive, sharing the mi. kit of sheets, settings and motion.
- **Android text spans**: Power the rich text editor, with a codec to and from the saved format.
- **ML Kit**: Bundled, on-device text recognition for scanning notes from photos.
- **kotlinx.serialization**: Notes and backups saved as versioned JSON, readable by older and newer versions alike.
- **JUnit & Robolectric**: Codec round trips, format compatibility and every rule are tested.

## Technical Challenges
The rich text editor is built on Android's own text spans rather than a web view. A note is saved as plain text plus typed ranges, and a codec converts between that saved format and the live editor in both directions. Getting lists, checkboxes and paragraph styles to survive the on-screen keyboard took care: a paragraph style's range covers its line break while editing, so the keyboard never carries an empty style off an empty line, and that line break is stripped again when saving.

The saved format is treated as a contract. It only ever grows by adding fields with defaults, unknown span types read as `UNKNOWN` and are skipped, and a compatibility test reads fixed old and new samples both ways, so a backup from a newer version still opens in an older one.

Scanning runs ML Kit's on-device text recognizer in three passes over an enhanced image, then pure, tested functions read the marks before each line to rebuild checklists, bullets and numbered lists.
