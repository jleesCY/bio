## Overview
mi. Browser is the first app in **mi.** (said "my"), my family of minimal, gesture-driven, private Android apps. Everything you need is in a single control at the bottom of the screen, **the Pill**: search, switch tabs and go back and forward with a swipe, while ads, trackers and cookie banners are blocked for you. Nothing you do leaves your phone: no accounts, no analytics, no servers of its own.

It's written natively in Kotlin with Jetpack Compose and Material 3 Expressive on Android's WebView, and set the standard every later mi. app follows: the look, the motion, the wording and the code architecture.

## Key Features
- **One Pill for everything:** search with suggestions, inline answers (`20% of 150`, `5 km in mi`) and `!` shortcuts, plus back, forward and the tab switcher, all by swipe.
- **Tab switcher** with live previews, tab groups, pinned tabs, tab search and undo, plus optional profiles that keep their own tabs, history and storage.
- **Extensions:** add extensions made for Firefox on Android, run by mi.'s own WebExtensions engine, with a hand-tested list (Dark Reader, uBlock Origin, SponsorBlock and more).
- **Follow prices:** follow a product and get told when it drops, goes on sale or comes back in stock, checked on the phone, with a home-screen widget.
- **Built-in blocking** of ads, trackers and cookie banners, including uBlock Origin's scriptlets for ads inside sites like YouTube, tracking-free links and HTTPS Only.
- **Sites as apps:** pin any site to the home screen as its own app with its own window and Recents card.
- **Incognito tabs**, each with its own private storage, erased when closed.

## Architecture & Technologies
- **Kotlin & Jetpack Compose**: The whole app is native Android, with a Material 3 Expressive UI and spring-based, gesture-driven motion.
- **Android WebView**: Renders pages, extended with mi.'s own WebExtensions engine, content blocker and page hooks.
- **JobScheduler**: Runs background price checks without a server or a constant connection.
- **kotlinx.serialization**: Saves every store as JSON with crash-safe, synced writes.
- **JUnit & Robolectric**: Every decision is a pure, unit-tested function.

## Technical Challenges
WebView was never designed to host browser extensions. Making Firefox add-ons run meant building a WebExtensions engine on top of it: unpacking `.xpi` packages, running background pages and popups in their own WebViews, injecting content scripts into tabs, and implementing the extension APIs natively (`storage`, `webRequest`, `declarativeNetRequest`, `alarms`, `webNavigation` and more). Before you install one, the engine scans the APIs it uses and rates how well it will work. The same hooks power the ad blocker, which runs network filters natively and injects uBlock Origin's scriptlets into pages to catch ads served from the site itself.

Price following had to work without a server. A JobScheduler job checks followed products in the background, first with a quick fetch and, when a shop builds its prices with JavaScript, with a hidden page load in its own isolated profile, then parses the price from the page's product data.

To keep a feature-rich browser maintainable, every feature lives in one package (its rules, store, screens and WebView hooks), so deleting the package removes the feature. Decisions are pure, unit-tested functions, and state lives in small stores saved as JSON with crash-safe writes.
