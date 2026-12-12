---
title: "Pattern puzzles"
summary: "Matrix puzzles like the ones in IQ tests, made by a generator, and small networks that learn to solve them."
weight: 60
game: pattern-puzzles
repo: https://github.com/AndersHenriksen-dev/pattern-puzzles
card_image: /images/ai-games/pattern-puzzles.svg
draft: false
---

Each puzzle is a 3 by 3 grid of line drawings with the last one missing, and every row follows the same rules, such as
an outline gaining a side, a dot moving, or marks turning or combining. Your job is to work out the missing tile and
pick it from the eight choices.

A generator makes every puzzle from a seed and checks that exactly one choice fits. The three tabs hold the three test
sets that I scored the learned models on, which are puzzles like the ones they trained on, rules applied to parts they
never saw them on, and three rules at once where they only trained on one or two.

On the New pairings tab you can press "Ask the trained networks" to see how two small networks answer the same
puzzle, where one reads the whole grid at once and the other compares the rows. Both trained on a million puzzles with
four (rule, part) pairs held out, and on test puzzles that use a held-out pair the whole-grid network gets 66.1% and
the row-by-row network 53.4%, where chance is 12.5%. I expected the row-by-row network to win, and it did not. The
networks are about 350 KB, and they only load when you ask for them.
