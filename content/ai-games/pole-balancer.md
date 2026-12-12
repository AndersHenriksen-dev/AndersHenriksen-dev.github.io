---
title: "Pole balancer"
summary: "Knock a pole of 1, 2 or 3 links and watch a hand rule, a control law and two trained networks try to keep it up."
weight: 110
game: pole-balancer
repo: https://github.com/AndersHenriksen-dev/pole-balancer
card_image: /images/ai-games/pole-balancer.svg
draft: false
---

A cart on a track keeps a pole upright by pushing left and right, and you can pick a pole of 1, 2 or 3 links joined
by free hinges. You can knock it, add wind or make the sensors shaky, and every knock hits seven carts at the same
moment. Each cart has the same 50 N motor, so the only thing that differs between them is the pilot deciding how to
push, and one of those pilots is you on the arrow keys.

I measured the biggest knock at the top of the pole each pilot survives from 200 starting positions, and the answer
depends on the number of links. With 1 and 3 links the control law, which is worked out from the equations of
motion, takes the biggest knock at 1.15 and 0.062 N s. With 2 links the reinforcement learning pilot takes between
45 and 76% more than the control law on all three of my training runs. I think that is because a big knock pushes
the pole into the motor's limit, where the control law's straight-line model of the pole stops holding.
