---
title: "Lander pilots"
summary: "Fly a small craft down onto a landing pad yourself, next to seven computer pilots on the same ground, and drag the terrain or change the gravity to see which of them still land."
weight: 130
game: lander-pilots
repo: https://github.com/AndersHenriksen-dev/lander-pilots
card_image: /images/ai-games/lander-pilots.svg
draft: false
---

You fly a small craft called the Wren down onto a flat green pad, with an engine that pushes along its body and
thrusters that turn it, and a landing only counts if both feet touch the pad at under 2 m/s down, 1 m/s sideways and
10° of tilt. Seven computer pilots fly the same craft from the same start on the same ground at the same time, so
you can watch them side by side, and you can pick hills, canyons, spires or one of 12 terrains I drew by hand, drag
the ground into a new shape and turn the gravity up or down.

The pilots go from no intelligence at all to learned ones, so free fall never fires the engine, full burn never stops
and random picks a new throttle and turn every step. The control rule is three feedback loops I wrote by hand, one
for the side speed, one for the tilt and one for a sink speed that gets slower near the ground. Imitation is a small
network that learned by copying the control rule, and reinforcement learning is the same size of network that
learned by trial and error, once on the same 20 million simulation steps as imitation and once on 100 million.

The learned pilots only trained on rolling hills with gravity between 1 and 4 m/s², and I measured every pilot on
the same 1,000 flights for each of six test sets they never saw. On new terrain the network copying the rule lands
about as often as the rule itself, between 92% and 99% depending on the set, and reinforcement learning only gets
there with 5 times the budget, where it lands 88% to 95%. Heavier gravity is where they come apart, since the rule
sets its throttle from the gravity it reads, so at 4 to 8 m/s² it lands every flight and the network copying it 95.5%,
while reinforcement learning with 5 times the budget lands 27.6%, which I think means trial and error on light
gravity never taught it what the gravity reading is for.

Each computer pilot has a trophy you win by landing softly on a flight where it does not land, or by landing before
it does, so free fall is the easy one and the learned pilots take some practice. Your trophies are kept in your own
browser and nowhere else, so they stay on the device you flew on.
