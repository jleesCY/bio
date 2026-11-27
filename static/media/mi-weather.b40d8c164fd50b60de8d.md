## Overview
mi. Weather is the newest app in the mi. family, currently in development: every detail of the weather where you are, all inside the app. Like every mi. app it's built around the Pill, with today's forecast as the one thing on its calm home screen and your saved places a swipe away.

## Planned Features
- **Today at a glance** on the home screen, with hourly and daily forecasts a swipe away.
- **Saved places** in a sheet, with each place's conditions shown alongside it.
- **Radar** from the main bar.
- **Weather alerts** as opt-in notifications.
- **Private by design:** location is asked for only when you tap "Use my location", one coarse fix at a time, rounded before it leaves the phone.

## Architecture & Technologies
- **Kotlin & Jetpack Compose**: A native Android UI in Material 3 Expressive, rebuilt from an early Expo prototype.
- **Open-Meteo**: Keyless forecasts.
- **RainViewer**: Radar imagery.
- **National Weather Service**: Weather alerts.
- **JobScheduler**: Background refreshes instead of a constant connection.

## Technical Challenges
Like the rest of the family, mi. Weather uses only keyless public sources called straight from the phone: Open-Meteo for forecasts, RainViewer for radar and the National Weather Service for alerts. That means no API keys in the app and nothing about you on a server. The last good forecast is saved and shown instantly at launch, labelled with its age, then refreshed in the background with JobScheduler instead of a constant connection.
