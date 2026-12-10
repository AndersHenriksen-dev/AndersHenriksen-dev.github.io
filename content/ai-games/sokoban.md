---
title: "Sokoban"
summary: "Push boxes onto goals, draw your own levels, and race a classical solver against a learned one on the same board."
weight: 10
game: sokoban
repo: https://github.com/AndersHenriksen-dev/sokoban-solvers
card_image: /ai-games/sokoban/card.png
draft: false
---

Push every box onto a goal. You can only push, never pull, so one careless push can make a level impossible.

Then press **Race**. A classical search and a search guided by a small neural network get the same budget of
positions to examine on the same board. The network was trained on levels solved by the classical search, and it
learned which pushes are worth looking at first.
