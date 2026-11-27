## Overview
mi. Budget shows you this month at a glance: what you've spent, where it went and what's left of your budgets. Scan a receipt or type a purchase in, swipe between months, and keep an eye on subscriptions and free trials before they charge you. Everything stays on your phone: no accounts, no bank logins, no ads, no tracking.

## Key Features
- **One bar for everything:** a big + adds a purchase, with the calendar and a menu beside it; swipe the bar and your Library or Settings follow your finger in.
- **On-device scanning:** receipts, banking screenshots and pump screens, read with ML Kit, or with Gemini Nano on phones that have it.
- **Subscriptions and trials:** monthly and yearly totals, renewal reminders, payments that log themselves, and a warning before a free trial starts charging.
- **Budgets and categories** nested as deep as you like, with weekly to yearly budgets that roll up.
- **Charts that read at any size:** donut, pie, rings, bars or trend, where small categories still get a proper segment.
- **Tools:** a check splitter, tip calculator, an offline currency converter and a This Month widget.

## Architecture & Technologies
- **Kotlin & Jetpack Compose**: A native Android UI in Material 3 Expressive.
- **Room**: A local database for queries by category, month and budget.
- **ML Kit & Gemini Nano**: On-device receipt and screenshot reading, with no network involved.
- **Custom Canvas charts**: Donut, pie, rings, bars and trend charts drawn by hand so small categories stay readable.
- **Frankfurter**: Optional, keyless daily exchange rates for the offline currency converter.

## Technical Challenges
Reading a crumpled receipt reliably, without sending it anywhere, was the core problem. Photos are enhanced before recognition, ML Kit reads the text on the phone, and on supported phones Google's on-device Gemini Nano can rescan it to pick out the merchant, total and items. Both run with no network connection, and ML Kit's usage reporting is switched off.

Money is stored as whole cents and formatted in one place, so rounding never drifts. Unlike the other mi. apps, Budget keeps its data in a Room database, because spending by category, month and budget calls for real queries. Every receipt photo has an owner and is deleted when its purchase is deleted for good, so storage never fills with orphaned files.
