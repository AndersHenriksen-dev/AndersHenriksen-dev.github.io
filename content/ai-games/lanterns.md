---
title: "Lanterns"
summary: "Press a lantern and it flips with its neighbours. Turn every lantern dark, and watch four solvers race the proven shortest answer."
weight: 80
game: lanterns
repo: https://github.com/AndersHenriksen-dev/lantern-solvers
card_image: /images/ai-games/lanterns.svg
draft: false
---

Pressing a lantern flips it and the lanterns above, below, left and right of it. Turn every lantern dark. You can edit
any board, add gaps, make a new one from a seed, or press Random start for a fresh solvable board of the same shape.

Every board has an exact answer. Pressing a lantern twice undoes it, so a board is a system of equations over the two
numbers 0 and 1, and Gaussian elimination finds the fewest presses in a few milliseconds. That exact answer is the
yardstick four solvers race against, on the same budget of positions examined: classical A*, A* guided by a small
learned net, a policy net that never searches, and a tree search that learned only from its own games.
