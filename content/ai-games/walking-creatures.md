---
title: "Walking creatures"
summary: "Four ways of teaching a creature made of springs and muscles to walk, racing side by side on the same ground."
weight: 50
game: walking-creatures
repo: https://github.com/AndersHenriksen-dev/evolved-walkers
card_image: /images/ai-games/walking-creatures.svg
draft: false
---

Each creature is a few masses joined by springs, and some of the springs are muscles that a small neural network makes
longer and shorter. I trained those networks with four methods, each with the same budget of 50 million physics steps.
CMA-ES and a genetic algorithm both evolve the brain of a fixed body, co-evolution may also change the body, and PPO is
a reinforcement learning method that learns from gradients instead of evolution.

Press start and the best walker from each method walks for 10 seconds, simulated live in your browser with the same
physics the training used, and on the test ground they end within a hundredth of a millimetre of where the training code
put them. You can then pick a harder level, such as bumpy ground, to see how they cope with ground that none of them
trained on.
