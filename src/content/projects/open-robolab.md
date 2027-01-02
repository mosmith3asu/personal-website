---
title: Open RoboLab, a Low-Cost Desktop Robot Arm Testbed
summary: An open-source 6-joint robot arm testbed, with the hardware in design. In simulation, the arm follows typed commands with a vision-language-action (VLA) model I fine-tuned, and it finished all 40 unseen test scenes.
order: 3.5
status: ongoing
featured: true
tools: [Python, MuJoCo, PyTorch, LeRobot, SmolVLA, CAD, 3D printing]
topics: [Robot learning, Teleoperation, Simulation, Mechanical design]
github: https://github.com/mosmith3asu/open-robolab
image: images/projects/open-robolab.gif
imageAlt: "The simulated arm with the VLA model before and after the jitter work, side by side in the same scenes. Before: 35 of 40 scenes finished, jitter 35.4. After: 40 of 40, jitter 28.1"
youtube: M4iC0jjBtzQ
---

Open RoboLab is a desktop robotics testbed that I am building in the open: an original 3D-printed arm with interchangeable modules, a matching simulation, and demos meant to run with or without the hardware. Simulation comes first. The simulated arm follows typed commands with a fine-tuned VLA model, and the [trained model](https://huggingface.co/mosmith3/open-robolab-smolvla) is public. The physical arm is being designed and isn't built yet.

## From demonstrations to a working model

The arm follows a typed command, such as "put the green block on the yellow square". The model sees two camera pictures and the positions of the joints and fingers. The whole path runs on one laptop.

1. **Demonstrate.** I steered the arm by keyboard through 48 scenes, saved in LeRobot format. A program checks each recording. For the present model, a script made 300 smoother demonstrations.
2. **Fine-tune.** I trained SmolVLA, an open model with 450 million parameters, once on each set. The first training took 1 hour 41 minutes on a laptop RTX 3080 with 8 GB of memory.
3. **Run.** The model drives the arm through the same interface the real arm will use, inside its speed, joint and collision limits.

![Four moments of a task, with the scene camera on top and the wrist camera below](../../../public/images/projects/open-robolab-camera-views.jpg)

*The pictures the model receives: scene camera on top, wrist camera below. A script moves the arm in this example.*

## Results so far

The first model trembled as it moved and sometimes closed its fingers beside the object. I made four changes and tested both models in the same 40 simulated scenes, which neither saw in training.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../../images/projects/open-robolab-still.png" />
  <img src="../../images/projects/open-robolab.gif" alt="The first and the present model side by side in the same two simulated scenes" width="1088" height="494" style="height: auto; aspect-ratio: 1088 / 494; object-fit: cover" loading="lazy" decoding="async" />
</picture>

*Left: the first model. Right: the present one. The first of the two scenes was picked because the first model failed in it: it takes the block instead of the cylinder.*

- **Tasks finished:** 40 of 40, up from 35. The true success rate is probably 91% or more, and the lead over the first model could still be chance (p = 0.06).
- **Missed grasps:** 0 of 40, down from 8 of 44.
- **Jitter,** measured as the jerk of the gripper: 28.1 m/s³, down from 35.4, which is a fifth less. A perfectly smooth demonstration gets 3.8, so there is more to do.
- **Time per finished task:** 5.7 s, down from 9.9 s.

## Reducing the jitter

1. **Joined answers.** Each answer of the model continues the one before. Alone, this made almost no difference.
2. **Smooth demonstrations.** 200 generated ones replaced my 48 by keyboard, which start and stop often.
3. **Corrections.** 100 more demonstrations start slightly beside the object.
4. **Jerk penalty.** Sudden changes count against the model in training.

I tested the last three only together with the first, so the results don't show how much each one helped.

## Hardware design

The arm is designed for a 500 mm reach and a 0.5 kg payload. The parts for the whole testbed are priced at about $618 new, partly estimated, before shipping and tax and not counting the computer, monitor and 3D printer. The first piece is a full-size shoulder joint with a printed 36:1 planetary gearbox. It is modeled and ready to print, and I will measure it before designing the rest of the arm.

![Exploded view of the shoulder test joint, with its two stages of printed planetary gears](../../../public/images/projects/open-robolab-shoulder-joint.png)

*Exploded view of the shoulder test joint.*

## What's next

- **First numbered release** of the simulation.
- **Printed shoulder joint,** built and measured.
- **Full arm and leader arm,** then teleoperation, the VLA and a digital twin on the real hardware.

## Try it

The [quick start](https://github.com/mosmith3asu/open-robolab/blob/main/docs/quick-start.md) goes from an empty Windows or Linux computer to both demos: steering the arm yourself, and typing a command for the trained model. The code is open source under Apache 2.0, and the designs and documentation are under CC BY 4.0.
