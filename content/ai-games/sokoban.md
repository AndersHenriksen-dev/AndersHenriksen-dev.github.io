---
title: "Sokoban"
summary: "Push boxes onto goals, draw your own levels, and race four solvers on the same board."
weight: 10
game: sokoban
repo: https://github.com/AndersHenriksen-dev/sokoban-solvers
card_image: /images/ai-games/sokoban.svg
draft: false
---

The goal is to push every box onto a goal, and since you can only push and never pull, one careless push can make a
level impossible to finish.

When you have had a go yourself, you can press "Race", which gives four solvers the same budget of positions to
examine on the same board. They are classical A*, A* guided by a small neural network, a policy network that does not
search at all and a tree search that was trained only by playing against itself. On the 27 test levels where classical
A* runs out of budget, the network-guided search solves 89% of them.
