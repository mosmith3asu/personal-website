---
title: Risky Teleoperation with Time Delay Compensation
summary: Extends risk-sensitive deep RL with CPT to continuous control (SAC) and uses meta-learning to adapt, data-free, to a human's risk preferences while compensating for teleoperation delay.
order: 2
status: ongoing
featured: true
tools: [Python, C++, ROS, UR5]
topics: [Reinforcement learning, Prospect theory, Teleoperation]
image: images/projects/risky-teleoperation.jpg
imageAlt: Teleoperating a robot with a game controller
---

Extends previous work on deep risk-sensitive reinforcement learning with CPT to continuous state-action spaces using the SAC algorithm. Several meta-learning models (MLP, autoencoders, and transformers) provide a continuous description of risk-sensitive behaviors by interpolating between pre-trained policies.

The goal is to use these models to compensate for time delay in teleoperated robotic systems while providing zero-shot, data-free adaptation to a risk-sensitive human's obstacle avoidance preferences.
