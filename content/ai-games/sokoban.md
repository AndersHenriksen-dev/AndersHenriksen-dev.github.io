---
title: "Sokoban"
summary: "Push boxes onto goals, draw your own levels, and race four solvers on the same board."
weight: 10
game: sokoban
repo: https://github.com/AndersHenriksen-dev/sokoban-solvers
card_image: /images/ai-games/sokoban.svg
draft: false
---

Push every box onto a goal. You can only push, never pull, so one careless push can make a level impossible.

Then press **Race**. Four solvers get the same budget of positions to examine on the same board: classical A*, A*
guided by a small neural network, a policy network that does not search at all, and a tree search trained only by
playing against itself. On 27 test levels where classical A* runs out of budget, the network-guided search solves 89%.
