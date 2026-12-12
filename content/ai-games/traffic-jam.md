---
title: "Traffic jam"
summary: "Slide cars and trucks until the red car can leave, then race four solvers against a proven shortest solution."
weight: 75
game: traffic-jam
repo: https://github.com/AndersHenriksen-dev/traffic-jam-solvers
card_image: /images/ai-games/traffic-jam.svg
draft: false
---

You slide the cars and trucks along their lines until the red car can drive out on the right, and a slide of any length
counts as one move. Every level shows its shortest solution, proven by a search of every position it can reach, so you
know how close you came.

When you press "Race all four", four solvers get the same budget of positions to examine. They are classical A*, A*
guided by a small neural network, a policy network that does not search at all and a tree search trained only by
playing against itself. On 200 held-out levels with 2,000 positions each, the network-guided search solves 95% against
78% for classical A*, with solutions 0.3 to 1.0 moves over the shortest on average.
