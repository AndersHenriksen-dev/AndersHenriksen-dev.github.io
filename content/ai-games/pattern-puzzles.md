---
title: "Pattern puzzles"
summary: "Matrix puzzles like the ones in IQ tests, made by my own generator, and two small networks that learned to solve them."
weight: 60
game: pattern-puzzles
repo: https://github.com/AndersHenriksen-dev/pattern-puzzles
card_image: /images/ai-games/pattern-puzzles.svg
draft: false
---

Each puzzle is a 3 by 3 grid of line drawings with the last one missing, and every row follows the same rules, such as
an outline that gains a side, a dot that moves, or marks that turn or combine. You work out what the missing tile must
look like and pick it from eight choices.

A generator makes every puzzle from a seed and checks that exactly one of the choices fits. The three tabs hold the
three test sets I scored the networks on: puzzles like the ones they trained on, puzzles that put a rule on a part of
the drawing they never saw it on, and puzzles with three rules at once where they only trained on one or two.

On the New pairings tab you can press "Ask the trained networks" to see how two small networks answer the same puzzle,
where one looks at the whole grid at once and the other compares the rows. Both trained on a million puzzles with four
combinations of rule and part held out. On test puzzles that use one of those combinations, the whole-grid network gets
66.1% right and the row-by-row network 53.4%, where guessing would get 12.5%. I expected the row-by-row network to win,
and it did not. The networks are about 350 KB and only load when you ask for them.
