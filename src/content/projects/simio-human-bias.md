---
title: Simulating Human Bias in a Restaurant Kitchen
summary: A discrete-event simulation showing how optimistic or pessimistic workers change the output of a queuing system, as motivation for bias-aware models.
order: 11
status: complete
tools: [Simio]
topics: [Simulation, Prospect theory, Human modeling]
github: https://github.com/mosmith3asu/simio-human-bias
image: images/projects/simio-human-bias.png
imageAlt: Simio model of the restaurant kitchen system
---

A course project for ASU's EGR 608 Advanced Simulation (2023). I built a Simio discrete-event queuing model of a restaurant kitchen in which workers are rational, pessimistic or optimistic, with their biases modeled through Prelec probability weighting from Cumulative Prospect Theory.

Across 100 replications of 100 hours each, profit per hour was $430.76 with rational workers, $414.89 with pessimistic workers and $388.71 with optimistic workers, about 10% below rational. The result motivates models that account for how real people weigh risk.
