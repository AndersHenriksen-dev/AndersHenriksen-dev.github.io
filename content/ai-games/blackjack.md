---
title: "Blackjack trainer"
summary: "Learn the best way to play blackjack and then learn to count cards, with help that you turn down as you improve."
weight: 80
game: blackjack
repo: https://github.com/AndersHenriksen-dev/blackjack-trainer
card_image: /images/ai-games/blackjack.svg
draft: false
---

You play from a six-deck shoe with a coach beside you. You start on Coach, where the right move and the count are shown
before you act, and then step down through Hints and Check to Solo, where you are on your own until the cut card comes
out and the shoe is reshuffled.

I worked out the chart behind the advice from the exact expected value of every move under these rules, and if you
play by it the table keeps 0.37% of each bet. If you also count the cards, bet between 1 and 8 units depending on the
count and use the index plays, the squares where the count changes the best move, that turns into a 0.55% edge for
you, measured over a million shoes.
