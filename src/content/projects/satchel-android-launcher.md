---
title: Satchel, a Retro Fantasy Android Launcher
summary: An offline Android home screen and lock-screen live wallpaper themed like a medieval-fantasy MMO inventory, built with a full UX research and software quality process.
section: product-design
order: 9
status: ongoing
tools: [Kotlin, Jetpack Compose, Gradle, Hilt, Room, GitHub Actions]
topics: [UX design, Software engineering, Accessibility]
github: https://github.com/mosmith3asu/oldschool-mmorpg-android-theme
image: images/projects/satchel-android-launcher.gif
imageAlt: "Animation of Satchel on a 3D phone: the torch-lit lock screen opens, apps appear as pixel-art items, an item is dragged to a new slot, a menu changes an icon, the list of all apps opens, and the frame changes from granite to slate to sandstone"
---

Satchel turns an Android phone into a retro medieval-fantasy inventory: a 28-slot home screen, customizable tab bars, original pixel-art icons and a torch-lit lock screen. It runs fully offline. The animation shows the screens of my clickable design prototype on a 3D phone model.

## How it works

1. **Press Play Now.** The lock screen is a live wallpaper with animated torches. The Play Now box can be lined up with the phone's fingerprint sensor.
2. **Find your apps in the inventory.** They sit as items in 28 slots, with pixel-art icons you can swap.
3. **Drag to rearrange.** Hold an item and move it to another slot, or onto a tab.
4. **Hold for options.** A menu opens the app, moves it, removes it or changes its icon.
5. **Swipe up for everything.** The Spellbook lists all apps from A to Z.
6. **Choose the stone.** The frame comes in granite, slate and sandstone.

## How I built it

I led the product and design, and built it through an agentic workflow I set up in Claude Code, with phase reviews at each step. The process included proto-personas, a clickable HTML wireframe with a usability-test mode, heuristic evaluation, usability test scripts and an accessibility audit (TalkBack, Switch Access and contrast).

The app uses Kotlin, Jetpack Compose and a multi-module Gradle build with Hilt, Room and DataStore. CI on GitHub Actions runs Spotless, detekt, Android Lint, unit, Robolectric and screenshot tests, and macrobenchmarks, and key choices are recorded as architecture decision records. Phases 0 to 5 are merged; real-device checks and a release are still to come.
