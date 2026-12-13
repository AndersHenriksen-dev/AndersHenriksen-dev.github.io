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

There are four levels of tracks made from a seed and 12 tracks drawn by hand, and each shows how much of the lap is
road and how much is dirt. Nine cone lots are built for drifting, where the whole lot is asphalt and a lane of cones
marks the course, so you can swing wide and keep a drift going, and every cone you knock over adds half a second to
your result. They run from long flowing bends to quick left-right swaps and tight hairpins where you have to slow down
inside the drift to keep it off the cones, and three have no long straights at all, so every bend runs into the next. None of the lots are symmetric, so no two sides of one drive alike, and every bend is a full corner you can hold a slide through. Random lot makes you a new one every time you press New track, all bends and no long straights, but it has no cups to win. A race can be 1, 2, 3 or 5 laps, and your best time for each track and race length is kept in your browser.

Build a track opens the level builder. You place points on a grid or anywhere, make a loop or a course from A to B
on road, ice, sand, concrete or a cone lot, paint dirt onto a road and test drive it straight away. Tight bends and
crossings are allowed. A level travels as a link or a file, and anyone who opens the link races it. The gallery holds
levels picked by hand.

Every hand-made track and cone lot has a cup for each ghost in the dry, in the wet, in drift mode and in drift mode
in the wet, and you win one by finishing ahead of that ghost on that track. A win gives only the cup of the ghost
that raced. When a ghost cannot finish a track and an easier one races in its place, that ghost has no cup there,
its square shows a dash and the silver does not need it. Beating every ghost that can finish in one of those four
wins the track's silver trophy for it, and all four silvers win the track's gold trophy. Tracks made from a seed
have no trophies, since the same seed rarely comes round again. Your trophies and best laps are kept in your own
browser and nowhere else, so they stay on the device you raced on.
