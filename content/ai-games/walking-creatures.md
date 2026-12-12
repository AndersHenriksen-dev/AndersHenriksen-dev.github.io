---
title: "Walking creatures"
summary: "Four ways of teaching a creature of springs and muscles to walk, racing side by side on the same ground."
weight: 50
game: walking-creatures
repo: https://github.com/AndersHenriksen-dev/evolved-walkers
card_image: /images/ai-games/walking-creatures.svg
draft: false
---

Each creature is a few masses joined by springs, and some of those springs are muscles that a small neural network
lengthens and shortens. Four methods trained those networks with the same budget of 50 million physics steps, namely
CMA-ES, a genetic algorithm, co-evolution (which may also change the body) and PPO, which is a reinforcement learning
method.

When you press start, the best walker from each method walks for 10 seconds, simulated live in your browser with the
same physics the training used. On the test ground they end within a hundredth of a millimetre of where the training
code put them. You can switch to bumpy ground to see how they cope with something none of them trained on.
