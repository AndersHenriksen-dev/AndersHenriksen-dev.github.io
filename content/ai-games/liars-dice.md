---
title: "Liar's Dice"
summary: "Bid and bluff against bots that learned the game by playing it, and see what they believe about your dice."
weight: 30
game: liars-dice
repo: https://github.com/AndersHenriksen-dev/liars-dice-ai
card_image: /images/ai-games/liars-dice.svg
draft: false
---

Each of you rolls dice under a cup, and you take turns either raising the bid on how many dice on the whole table show
a face or calling liar on the last bid. Whoever was wrong loses the round, and you can see your own dice but never the
bot's.

With one die each, the bot plays the exact solution, which was found by CFR+ such that no strategy beats it on
average, and the bigger games are played by a small neural network trained with Deep CFR. On the right, the bot shows
its picture of your dice as you bid, along with the chance that its own bid is true once its way of bidding is taken
into account.
