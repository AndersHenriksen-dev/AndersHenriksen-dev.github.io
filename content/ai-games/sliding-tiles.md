---
title: "Sliding tiles"
summary: "The 8-puzzle, the 15-puzzle and sliding blocks, with four kinds of solver racing against the proven shortest solution."
weight: 20
game: sliding-tiles
repo: https://github.com/AndersHenriksen-dev/sokoban-solvers
card_image: /images/ai-games/sliding-tiles.svg
draft: false
---

You slide the tiles back into order, or walk the red block out to its goal. Every showcase board comes with its
shortest solution, proven by a search that cannot overestimate, so you can see exactly how close you came.

Four kinds of solver race on the same board with the same budget of positions examined, which are classical A*, A*
guided by a small learned net, a policy net that never searches and a tree search that learned only from its own
games. On a randomly shuffled 15-puzzle, classical A* solves 4 boards in 100 within 20,000 positions. The learned
heuristic solves all 100 with a median of 219 positions, at the cost of about 10 moves more than the shortest.
Since each board's shortest solution is proven, the table under the race shows exactly what each solver gives away.
