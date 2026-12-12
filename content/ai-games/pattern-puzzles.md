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

On every tab you can press "Ask the trained networks" to see how two small networks answer the same puzzle, where
one looks at the whole grid at once and the other reads each row in the same way and compares the rows. I expected the
row-by-row network to be better at carrying a rule over to a part of the drawing it had never seen it on, and it was
not, since on the New pairings test puzzles the whole-grid network gets 66.1% right and the row-by-row network 53.4%,
where guessing would get 12.5%.

On the other two tabs the two networks come out about level on average, at 87.7% and 86.5% on puzzles like the ones
they trained on, but that average hides the part I find most interesting. The whole-grid network never learned the
rule where marks turn a quarter at each step, which holds it at about 88%, while one of my three row-by-row training
runs got past that rule late in training and reached 98.4%. None of the row-by-row runs on New pairings did that within
a million puzzles, so I would like to train those for longer before I call the question settled. Each tab uses
whichever of the three runs did best on practice puzzles like the training ones, so on Familiar and Three rules you are
looking at the row-by-row run that got past the turning rule. The networks for a
tab are about 350 KB together and only load when you ask for them.
