---
title: "Invented language"
summary: "A population of small neural networks invented a language of glyphs to win a guessing game, and you can learn to read it or write to them in it."
weight: 40
game: invented-language
repo: https://github.com/AndersHenriksen-dev/invented-language
card_image: /images/ai-games/invented-language.svg
draft: false
---

A population of small neural networks played a guessing game millions of times, and every so often one of them was
replaced by a newcomer who had to learn the language from the others. In each game a sender sees one object (a shape
with a colour, a size and a pattern) and writes four glyphs about it. A receiver sees those glyphs and five objects and
has to pick the right one. Nobody told any network what a glyph means, so the language is entirely their own.

You can read their messages and guess the object, write your own message and see whether the receiver understands it,
look up what each glyph has come to mean in the dictionary, and replay the language forming over training. The objects
marked "new" were never shown to the networks during training, and I use them as the real test of whether the language
has parts that combine, since a message for an object the networks never saw can only work if it is built from parts
they already use.
