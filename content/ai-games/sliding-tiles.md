---
title: "Sliding tiles"
summary: "The 8-puzzle, the 15-puzzle and sliding blocks, with a solver that proves the shortest solution."
weight: 20
game: sliding-tiles
repo: https://github.com/AndersHenriksen-dev/sokoban-solvers
card_image: /images/ai-games/sliding-tiles.svg
draft: false
---

Slide the tiles back into order, or walk the red block out to its goal. Every showcase board comes with its shortest
solution, proven by a search that cannot overestimate, so you can see exactly how close you came.

The solver on the right is classical A*. It counts its work in positions examined rather than seconds, the same unit
the learned solvers are measured in, and on a randomly shuffled 15-puzzle it runs out of its budget long before it
finds the answer.
