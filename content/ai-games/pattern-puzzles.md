---
title: "Pattern puzzles"
summary: "Matrix puzzles like the ones in IQ tests, made by a generator. Solve them yourself; the networks learning them join soon."
weight: 60
game: pattern-puzzles
repo: https://github.com/AndersHenriksen-dev/pattern-puzzles
card_image: /images/ai-games/pattern-puzzles.svg
draft: false
---

Each puzzle is a 3 by 3 grid of line drawings with the last one missing. Every row follows the same rules: an outline
gains a side, a dot moves, marks turn or combine. Work out the missing tile and pick it from the eight choices.

A generator makes every puzzle from a seed and checks that exactly one choice fits. The three tabs hold the three test
sets the learned models were scored on: puzzles like their training ones, rules on parts they never saw them on, and
three rules at once where they trained on one or two.

The learned models are still training. Their answers will show here next to yours once they are done.
