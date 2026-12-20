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

In the preprint [Compensating for Time Delay in Risk-Sensitive Teleoperation](https://arxiv.org/abs/2612.06236), a set of Soft Actor-Critic policies conditioned on CPT parameters is mixed at runtime to predict the operator's undelayed action, and confidence-gated shared control fuses that prediction with the delayed command. In a between-subjects study with a TurtleBot 4 (N = 14), compared with a risk-neutral partner, the risk-sensitive partner agreed more often with operator commands, was rated as more aligned with operators' risk preferences and more trustworthy, built trust over time, and did not reduce task performance.
