---
title: "Peg solitaire"
summary: "Jump pegs until one is left, then race four solvers through a board where almost every line of play ends in a dead end."
weight: 90
game: peg-solitaire
repo: https://github.com/AndersHenriksen-dev/peg-solitaire-solvers
card_image: /images/ai-games/peg-solitaire.svg
draft: false
---

You jump a peg over its neighbour into an empty hole, which removes the peg it jumped, and the aim is to leave one peg,
on the ringed hole when the board has one. You can draw your own board or make a new one from a seed.

Every jump removes a peg, so every solution of a board is equally long. What separates the solvers is how many
positions they look at before they find one, given that a solver that never picks a losing jump needs one position per
peg. Pressing "Race all four" gives the same budget to a classical depth-first search, the same search ordered by a
small neural network, a policy network that never goes back and a tree search trained only on its own games. On 150
held-out boards with 20,000 positions each, the tree search solves 94 to 98% and the network-ordered search 74 to 88%,
against 24 to 58% for the classical search. On the English cross the network-ordered search needs 32 positions, which
is the fewest possible, where the classical search needs 128,411.
