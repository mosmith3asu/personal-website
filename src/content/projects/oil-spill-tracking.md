---
title: Multi-Robot Oil Spill Perimeter Tracking
summary: A six-robot MATLAB swarm that flocks to a spreading oil spill, then uses potential fields to spread out and track its edge.
order: 5
status: complete
tools: [MATLAB]
topics: [Multi-robot systems, Swarms]
github: https://github.com/mosmith3asu/MultiRobotSystems
image: images/projects/oil-spill-tracking.jpg
imageAlt: Simulated robot trajectories converging on an oil spill
---

A MATLAB simulation of a six-robot swarm that finds a spreading oil spill and then spreads out along its edge to track it. It runs in two stages:

1. **Flocking to the spill.** The robots start as a group in the lower-left corner and fly toward the spill's highest-concentration point, using velocity alignment and a cohesion potential between neighbors to stay together. The stage ends as soon as any robot senses the concentration threshold.
2. **Tracking the edge with potential fields.** Each robot then follows its own potential field. An attractive term pulls it onto the iso-concentration contour (the spill "perimeter"). Repulsive terms spread the robots apart, and a "plateau" term steers any robot that has lost the concentration gradient toward a teammate who still has it.
