---
title: "Pole balancer"
summary: "Knock a pole of 1 to 4 links, or send the cart off centre, and watch a hand rule, a control law and two trained networks try to keep it up."
weight: 110
game: pole-balancer
repo: https://github.com/AndersHenriksen-dev/pole-balancer
card_image: /images/ai-games/pole-balancer.svg
draft: false
---

A cart on a track keeps a pole upright by pushing left and right, and you can pick a pole of 1, 2, 3 or 4 links joined
by free hinges, with 4 as the expert option. You can knock it, add wind or make the sensors shaky, and every knock hits
seven carts at the same moment. Each cart has the same 50 N motor, so the only thing that differs between them is the
pilot deciding how to push, and one of those pilots is you on the arrow keys.

I measured the biggest knock at the top of the pole each pilot survives from 200 starting positions, and the answer
depends on the number of links. With 1, 3 and 4 links the control law, which is worked out from the equations of
motion, takes the biggest knock, at 1.15, 0.062 and 0.015 N s. With 2 links the reinforcement learning pilot takes
between 64 and 78% more than the control law on all three of my training runs. I think that is because a big knock
pushes the pole into the motor's limit, where the control law's straight-line model of the pole stops holding. With
4 links reinforcement learning never learned to hold the pole at all.

The second test starts the cart up to 2 m from the middle and moving at up to 1 m/s, and asks each pilot to bring it
back. The control law and the network copying it bring back every cart on 1 to 3 links in 2.5 to 3.5 s and 96% on
4 links. Reinforcement learning, whose reward only weighs where the cart is a little, brings back few carts or none
on every link count except 2, where it ranges from none to all of them depending on the training run.

Each computer pilot has a trophy you win when your pole survives a knock that its pole falls on, or when you bring
your cart back to the middle and it does not, or gets there later. Your trophies are kept in your own browser and
nowhere else, so they stay on the device you played on.
