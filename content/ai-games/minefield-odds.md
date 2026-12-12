---
title: "Minefield odds"
summary: "Clear a hidden minefield with a coach that knows the exact chance of a mine under every square."
weight: 100
game: minefield-odds
repo: https://github.com/AndersHenriksen-dev/minefield-odds
card_image: /images/ai-games/minefield-odds.svg
draft: false
---

You open squares without hitting a mine, and each number tells you how many of the eight squares around it hide one.
The coach counts every way the remaining mines could lie that fits the numbers on show, so the chance it gives each
square is exact and not an estimate.

You can turn the help down as you improve, from full odds on every square, to only the squares that are certain, to a
check after each click, and then to nothing at all. The habit it trains away is guessing when the numbers already prove
that a square is safe.

On 5,000 large boards (30 by 16 with 99 mines), playing by those odds wins 50.3% of games, while reading one number at
a time and guessing at random wins 1.5%.
