---
title: Whiteboard Calendar that Syncs Itself
summary: A Raspberry Pi camera reads a hand-drawn whiteboard calendar with a vision LLM and keeps Google Calendar in sync, with a study of reading accuracy per dollar.
order: 3
status: complete
featured: true
tools: [Python, Claude API, OpenCV, LangGraph, MCP, Raspberry Pi, Docker]
topics: [LLM applications, Computer vision, Evaluation]
github: https://github.com/mosmith3asu/llm-real2sim-calendar
image: images/projects/whiteboard-calendar.gif
imageAlt: A sticky note is added to the whiteboard, Claude reads it, and the event appears in Google Calendar
youtube: 8EWYM9dkxX8
---

I built wbcal, a hand-drawn whiteboard calendar that syncs itself to Google Calendar. Someone writes on the wall, and the event shows up on their phone. The board needs no markers, templates or special layout. Version 1.0 runs end to end on a Raspberry Pi with a USB webcam and syncs a real board.

## How it works

1. **Watch.** OpenCV lines up each camera frame with the last board that was read and compares them. A read is sent only when the board has changed and then been still for 15 seconds, so someone walking past costs nothing.
2. **Read.** The cropped, deskewed board goes to the Claude API, which returns structured events in a versioned Pydantic contract. A low-cost model reads first, and a stronger model re-reads the board when the first reading looks shaky.
3. **Decide.** Deterministic Python compares the reading with the events wbcal owns and plans what to create, update or delete. Mass deletes and empty readings wait for a second reading that agrees, uncertain items are tagged instead of guessed, and a monthly budget caps spending.
4. **Sync.** A calendar MCP server applies the plan and touches only events that wbcal created. A LangGraph state graph with SQLite checkpoints resumes after a crash without writing events twice.

## Accuracy per dollar

The research question is how accurately a vision LLM can read a messy, hand-drawn board, and what the cheapest way to get there is. I compared strategies on 52 boards (50 synthetic, 2 real) with 402 events. The score counts every missed and every invented event against the reading, and a perfect reading scores 1.

- **Opus on every read** was the most accurate: 0.948 at 6.0 cents per board.
- **Haiku first, with Opus re-reading the shaky boards** was the best middle ground: 0.903 at 0.94 cents.
- **Haiku alone** was the cheapest: 0.881 at 0.25 cents.

Re-reading with the stronger model improved 4 of the 5 boards that escalated and made none worse. Giving the smaller model more effort did not help. Lining up the camera frames before comparing them also mattered: after one sticky note was added, the area flagged as changed fell from 15.3% to 0.6% of the board.

Most of these boards are synthetic and only five escalated, so the gaps between strategies are small. A larger set of real photos is the natural next test.

## Engineering

The project has 771 offline tests with 93% branch coverage, CI on Linux, macOS and Windows, and 13 architecture decision records. The code is open source under the MIT license.
