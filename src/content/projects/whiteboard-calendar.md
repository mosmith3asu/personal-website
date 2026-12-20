---
title: Whiteboard Calendar That Syncs Itself
summary: A Raspberry Pi camera reads a hand-drawn whiteboard calendar with a vision LLM and keeps Google Calendar in sync, with a study of reading accuracy per dollar.
order: 3
status: ongoing
featured: true
tools: [Python, Claude API, OpenCV, LangGraph, MCP, Raspberry Pi, Docker]
topics: [LLM applications, Computer vision, Evaluation]
github: https://github.com/mosmith3asu/llm-real2sim-calendar
image: images/projects/whiteboard-calendar.gif
imageAlt: A sticky note is added to the whiteboard, Claude reads it, and the event appears in Google Calendar
---

I built wbcal, a hand-drawn whiteboard calendar that syncs itself to Google Calendar. A Raspberry Pi webcam watches the board, and OpenCV change detection triggers a read only when the ink has changed and the board has been still for 15 seconds. The cropped, deskewed board goes to the Claude API, which returns structured events in a versioned Pydantic contract.

Deterministic Python then compares the reading with the events it owns and builds a create, update and delete plan, with guards such as confirmation for mass deletes and empty readings and a monthly budget. A calendar MCP server applies the plan, and a LangGraph state graph with SQLite checkpoints recovers from crashes.

The research question is how much reading accuracy each dollar buys. On one real board with 29 events, Opus at medium effort scored best (0.920), Sonnet at medium effort scored 0.897 at half the price, and Haiku at high effort scored 0.805 for about 1.1 cents a read. On 51 evaluation boards (50 synthetic, 1 real), escalating effort fixed the same errors as escalating to Opus at about 1/23 of the cost. These results come from one real board, and longer real-world runs are still in progress.

The project has 763 offline tests with 93% branch coverage, CI on Linux, macOS and Windows, and 12 architecture decision records.
