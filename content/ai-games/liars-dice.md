---
title: "Liar's Dice"
summary: "Bid and bluff against bots that learned the game by playing it, and see what they believe about your dice."
weight: 30
game: liars-dice
repo: https://github.com/AndersHenriksen-dev/liars-dice-ai
card_image: /images/ai-games/liars-dice.svg
draft: false
---

Each of you rolls dice under a cup. Take turns raising the bid on how many dice on the whole table show a face, or
call liar on the last bid. Whoever was wrong loses the round. You can see your own dice, never the bot's.

The bot with one die each plays the exact solution, found by CFR+: no strategy beats it on average. The bigger games
are played by a small neural network trained with Deep CFR. On the right, the bot shows its picture of your dice as
you bid, and the chance its own bid is true once its way of bidding is taken into account.
