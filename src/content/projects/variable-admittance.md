---
title: Learning Variable Admittance for Human-Robot Co-Manipulation
summary: Fuzzy Q-Learning tunes the damping of a variable admittance controller so a UR5 robot co-manipulates smoothly toward a human's unknown goal.
order: 4
status: complete
featured: true
tools: [Python, C++, ROS, UR5]
topics: [Reinforcement learning, Physical HRI, Control]
github: https://github.com/mosmith3asu/fuzzyRL-comanipulation
image: images/projects/variable-admittance.jpg
imageAlt: Human guiding a UR5 robot arm in a co-manipulation task
---

This project proposes a human and robot (UR5) task where the agents are physically coupled and the robot must provide smooth co-manipulation to reach the unknown human goal.

To achieve this, a Fuzzy Q-Learning (FQL) algorithm dynamically changes the damping values in a variable admittance controller that drives a UR5 robot through ROS.

Watch the [UR5 co-manipulation demo on YouTube](https://youtu.be/Tp1SyK3Iteo).
