---
title: "Minefield odds"
summary: "Clear a hidden mine field with a coach that knows the exact chance of a mine under every square."
weight: 100
game: minefield-odds
repo: https://github.com/AndersHenriksen-dev/minefield-odds
card_image: /images/ai-games/minefield-odds.svg
draft: false
---

Open squares without hitting a mine. Each number tells you how many of the eight squares around it hide one. The
coach counts every way the remaining mines could lie that fits the numbers on show, so the chance it gives each square
is exact, not an estimate.

Turn the help down as you improve: full odds on every square, only the squares that are certain, a check after each
click, or nothing. The habit it trains away is guessing when the numbers already prove a square safe.

Playing by those odds wins 50.3% of 5,000 large boards (30 by 16, 99 mines). Reading one number at a time and guessing
at random wins 1.5%.
