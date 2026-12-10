---
title: "Traffic jam"
summary: "Slide cars and trucks until the red car can leave, then race four solvers against a proven shortest solution."
weight: 75
game: traffic-jam
repo: https://github.com/AndersHenriksen-dev/traffic-jam-solvers
card_image: /images/ai-games/traffic-jam.svg
draft: false
---

Slide the cars and trucks along their lines until the red car can drive out on the right. A slide of any length is
one move. Every level shows its shortest solution, proven by a search of every position it can reach, so you know how
close you came.

Then press **Race all four**. Four solvers get the same budget of positions to examine: classical A*, A* guided by a
small neural network, a policy network that does not search at all, and a tree search trained only by playing against
itself. On 200 held-out levels with 2,000 positions each, the network-guided search solves 95% against 78% for
classical A*, at 0.3 to 1.0 moves over the shortest solution on average.
