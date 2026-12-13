---
title: "Drift racers"
summary: "Drift a small car round tracks you can see whole, where a held slide takes you round a bend faster than grip, and race a ghost."
weight: 120
game: drift-racers
repo: https://github.com/AndersHenriksen-dev/drift-racers
card_image: /images/ai-games/drift-racers.svg
draft: false
---

You drive a small car seen from above, and the whole track fits on the screen. Turn in fully with the gas held, or
lift or brake as you turn in, and the back steps out. Keep the gas on and the slide lasts until you lift, steer to
tighten or open it, and swap sides in rhythm to drift the whole lap. A held slide grips harder than a tyre that is
only turning, so a drift takes you further round a bend than gripping does. Grass and dirt both grip less than road,
and a car with all four wheels on the grass is out of the race until you press Reset.

Drift mode scores a lap differently: every second of drifting takes time off your lap, and the longer one drift lasts
the more each second is worth, so the best score comes from holding one drift for the whole lap.

You pick the ghost you race. The self-taught ghost is a small network that learned by racing on its own and was
rewarded for fast laps, so it drifts hard and laps 3 to 6 seconds faster than the others. It is two networks that
trained on every level and in the wet, and the quicker one that finishes races you. The longer trained one is faster
but goes off on a few tracks, and the other finishes them all. In drift mode a network trained on the drift score races in its place, and if it goes
off the next easier ghost races instead. The copycat ghost learned by copying the rule driver and finishes
almost every track, and the rule driver aims at a point on the middle of the track ahead and brakes early enough for
each bend to keep its grip. Every network runs in your browser.

This page is a short demo of a bigger game I am building for the desktop, so it has the first three tracks of each
kind: roads, race circuits, dirt tracks, cone lots, ice, sand, polished concrete and tracks made from a seed, and each
shows how much of the lap is road and how much is dirt. On a cone lot the whole lot is asphalt and a lane of cones
marks the course, so you can swing wide and keep a drift going, and every cone you knock over adds half a second to
your result. Random lot makes you a new one every time you press New track, all bends and no long straights, but it
has no medals to win. A race can be 1, 2, 3 or 5 laps, in the dry or the wet, and the sound switch turns on the engine
and the tyres.

Every track you can keep coming back to has a medal for each ghost in the dry, in the wet, in drift mode and in drift
mode in the wet, and you win one by finishing ahead of that ghost on that track. A win gives only the medal of the
ghost that raced. When a ghost cannot finish a track and an easier one races in its place, that ghost has no medal
there and the silver does not need it. Beating every ghost that can finish in one of those four wins the track's
silver, and all four silvers win its gold. Medals opens the trophy room, which counts what you hold against all the
medals in the demo, by kind of track. Your medals and best laps are kept in your own browser and nowhere else, so they
stay on the device you raced on.

Your best lap on a track becomes a ghost you can race, and you can send it to a friend as a link, so they race your
line on the same track and can send theirs back, and the friends board lists every ghost you have been sent there.
