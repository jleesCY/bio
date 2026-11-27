## Overview
mi. Sports is a scores app that shows you your games and nothing else. Follow teams, players or whole leagues (the NFL, NBA, MLB, NHL and WNBA, college football and basketball, the Premier League, MLS, LaLiga, Bundesliga, Serie A and the Champions League, plus Formula 1, golf, tennis and UFC), and they come together on one timeline: today first, past results above, games to come below, with whatever's on now standing out.

## Key Features
- **Only what you follow:** teams, players and leagues, with nothing else crowding the page.
- **One timeline:** opens at today, three years back and a year ahead, each day split by league. Live games are bigger, tinted and badged.
- **Teams and players in depth:** form, rosters and injuries, NFL depth charts, standings, game logs, careers and fantasy points.
- **More than the big apps where it counts:** a baseball game's at-bat, hockey's three stars, Formula 1's live running order and every race result since 1950.
- **Pin a game** as an ongoing notification with the live score, gone at full time, plus optional alerts for big moments.
- **Widgets:** Following, One Team, a League Scoreboard and Standings.

## Architecture & Technologies
- **Kotlin & Jetpack Compose**: A native Android UI in Material 3 Expressive.
- **Keyless public APIs**: ESPN, the MLB Stats API, the NHL, OpenF1, Jolpica and Sleeper, called straight from the phone.
- **JobScheduler & a foreground service**: Background score checks, alerts and the live pinned-game notification.
- **RemoteViews widgets**: Following, One Team, League Scoreboard and Standings.
- **Pure parsing and rules**: ESPN parsing and every scores rule are pure, unit-tested functions.

## Technical Challenges
mi. has no servers and puts no API keys in the app, so mi. Sports pulls together keyless public sources straight from the phone, each where it beats the others: ESPN for scores and pages, the MLB Stats API for the at-bat, the NHL's own feed for three stars and shots, OpenF1 for the live running order, Jolpica for Formula 1 history and Sleeper for NFL depth charts, injuries and fantasy. Sleeper's 15 MB player list is streamed once a day into a trimmed cache rather than held in memory.

Live data stays battery-friendly: scores refresh every 15, 30 or 60 seconds only while a game you follow is on, and stop when nothing is. The app, the background check, the live notification and the widgets share one copy of the data per process, so a score updated in one place shows everywhere. Saved data is shown at once on launch and refreshed behind it.
