---
title: Satchel, a Retro Fantasy Android Launcher
summary: An offline Android home screen and lock-screen live wallpaper themed like a medieval-fantasy MMO inventory, built with a full UX research and software quality process.
section: product-design
order: 9
status: ongoing
tools: [Kotlin, Jetpack Compose, Gradle, Hilt, Room, GitHub Actions]
topics: [UX design, Software engineering, Accessibility]
github: https://github.com/mosmith3asu/oldschool-mmorpg-android-theme
image: images/projects/satchel-android-launcher.png
imageAlt: Wireframe of Satchel's lock screen
---

Satchel turns an Android phone into a retro medieval-fantasy inventory: a 28-slot home screen, customizable tab bars, original pixel-art icons and a torch-lit lock screen. It runs fully offline.

I led the product and design, and built it through an agentic workflow I set up in Claude Code, with phase reviews at each step. The process included proto-personas, a clickable HTML wireframe with a usability-test mode, heuristic evaluation, usability test scripts and an accessibility audit (TalkBack, Switch Access and contrast).

The app uses Kotlin, Jetpack Compose and a multi-module Gradle build with Hilt, Room and DataStore. CI on GitHub Actions runs Spotless, detekt, Android Lint, unit, Robolectric and screenshot tests, and macrobenchmarks, and key choices are recorded as architecture decision records. Phases 0 to 5 are merged; real-device checks and a release are still to come.
