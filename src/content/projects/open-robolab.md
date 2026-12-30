---
title: Open RoboLab, a Low-Cost Desktop Robot Arm Testbed
summary: An open-source 6-joint robot arm testbed for teleoperation, vision-language-action (VLA) models and digital twins. In simulation, the arm follows typed commands with a VLA I fine-tuned on one laptop. The hardware is in design.
order: 3.5
status: ongoing
featured: true
tools: [Python, MuJoCo, PyTorch, LeRobot, SmolVLA, CAD, 3D printing]
topics: [Robot learning, Teleoperation, Simulation, Mechanical design]
github: https://github.com/mosmith3asu/open-robolab
image: images/projects/open-robolab.gif
imageAlt: In simulation, a blue and white robot arm picks up a blue cylinder and sets it on a yellow square
---

Open RoboLab is a desktop robotics testbed that I am building in the open: an original 3D-printed arm with interchangeable modules, a matching simulation, and demos meant to run with or without the hardware. Simulation comes first. The simulated arm already does its first tasks with a fine-tuned VLA model, and the physical arm is still being designed.

The animation shows one of the scenes the model finished. None of the test scenes were used in training.

## From demonstrations to a working model

The arm follows a typed command, such as "put the blue cylinder on the yellow square". The model sees two camera pictures and the positions of the joints and fingers. Every step ran on a single laptop.

1. **Demonstrate.** I steered the arm by keyboard through 48 scenes, about 8.6 minutes of motion, saved in LeRobot format. A program checks each recording before training.
2. **Fine-tune.** I trained SmolVLA, an open model with 450 million parameters, on those recordings. It took 1 hour 41 minutes on a laptop RTX 3080 with 8 GB of memory.
3. **Run.** The model drives the arm through the same interface the real arm will use, inside its speed, joint and collision limits.

![Four moments of a task, with the scene camera on top and the wrist camera below](../../../public/images/projects/open-robolab-camera-views.jpg)

*The pictures the model receives: scene camera on top, wrist camera below. A script moves the arm in this example.*

## Results so far

In 40 unseen simulated scenes, the model finished **37 (92%)**. With this many scenes, the true success rate is probably between 80% and 97%. It missed 6 of 45 grasps.

The arm still trembles as it moves, so I am working on the jitter. My first fix, making each answer of the model continue the one before, did not reduce it: the jerk of the gripper was 41.5 m/s³ without it and 41.8 m/s³ with it. Next I will train on smoother generated demonstrations, add examples that recover from a poor approach, and penalize sudden changes during training.

## Hardware design

The targets are a 500 mm reach, a 0.75 kg payload and about $670 for the whole testbed, not counting the computer, monitor and 3D printer. The first piece is a full-size shoulder joint with a printed 36:1 planetary gearbox. It is modeled and ready to print, and I will measure it before designing the rest of the arm.

![Exploded view of the shoulder test joint, with its two stages of printed planetary gears](../../../public/images/projects/open-robolab-shoulder-joint.png)

*Exploded view of the shoulder test joint.*

## What's next

- **Simulation release** with a trained model that others can run.
- **Printed shoulder joint,** built and measured.
- **Full arm and leader arm,** then teleoperation, the VLA and a digital twin on the real hardware.

The code is open source under Apache 2.0, and the designs and documentation are under CC BY 4.0. Teleoperation in simulation runs today on Windows or Linux with Python.
