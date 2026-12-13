---
title: "Liar's Dice"
summary: "Bid and bluff against bots that learned Liar's Dice by playing it against themselves, and see what they believe about your dice."
weight: 30
game: liars-dice
repo: https://github.com/AndersHenriksen-dev/liars-dice-ai
card_image: /images/ai-games/liars-dice.svg
draft: false
---

Each of you rolls dice under a cup, and you can see your own dice but never the bot's. You take turns raising the bid on
how many dice on the whole table show a given face, or you call liar on the last bid, and whoever was wrong loses the
round.

With one die each, the bot plays the exact solution to the game, and no strategy beats that solution on average. I found
it with CFR+, an algorithm that plays the game against itself many times and keeps shifting towards the moves it regrets
not having made. The games with more dice are too big to solve that way, so there the bot is a small neural network
trained with Deep CFR, which is the same idea with a network learning the strategy. While you play, the panel on the
right shows what the bot believes about your dice and how likely its own last bid is to be true once you take its way of
bidding into account.

Each level has a trophy in each game, and you win it once you have won 5 rounds against that bot and are ahead on
the score, so one lucky round against Expert is not enough. Your trophies are kept in your own browser and nowhere
else, so they stay on the device you played on.
