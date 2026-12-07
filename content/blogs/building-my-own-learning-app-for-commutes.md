---
title: "Building My Own Learning App for Commutes"
date: 2026-12-07
author: "Anders Henriksen"
description: "I built Rungwise, an offline Android app that teaches finance and AI in 5 minute lessons, in 4 days and 83 pull requests. It was also my first project run through Claude Code Projects, with one coordinator and a thread per piece of work."
image: /images/blogs/rungwise-threads.svg
imageAlt: "One coordinator chat at the top. Below it, five threads run side by side: a content area, an app feature, sync, CI and this post. Each thread ends in a pull request that is reviewed, checked and merged into main"
tags: ["AI", "Agents", "TypeScript", "Learning", "Side project"]
toc: true
---

I spend a lot of time commuting. I wanted to use some of it to get better at the two things my work sits between, finance and AI, and none of the learning apps I tried did it for me. So I built my own: [Rungwise](/projects/rungwise/), an Android app with 177 short lessons that works in flight mode.

<!--more-->

It took 4 days from the first commit to a public repository, in 83 merged pull requests. It was also my first project run through Claude Code Projects, which is in beta, and that changed how the work felt more than any tool I have used this year.

## Why I built it

Every feature in the spec had to fix one of three complaints I had about existing apps:

1. **Boring quizzes.** Questions that can be answered by recognising a phrase from the lesson. In Rungwise, questions climb 5 depth levels, from remember to evaluate, and the higher levels cannot be passed by restating the text.
2. **Shallow content.** Lessons with no numbers in them. Each Rungwise lesson has a worked example with real numbers, and every fact cites a source.
3. **No sense of climbing.** A streak tells me I showed up, not that I got better. Rungwise shows a path of rungs, and a rank that drops when I forget.

The first area was personal finance in Denmark. The app now covers 14 areas, from maths foundations and compound interest to RAG, AI security and the EU AI Act.

![The path for personal finance in Denmark: a ladder of rungs from percentages and growth factors upwards, a checkpoint after every few rungs, and a Climb button for the next rung](/images/projects/rungwise-path.png)

## One coordinator and many threads

I ran the whole project in Claude Code Projects. A project has one chat with a coordinator, and every piece of work gets its own thread with its own agent. I write "add the RAG area" or "make finishing a rung feel rewarding" in the chat, and the coordinator opens a thread for it. Each thread plans, writes code, runs the checks, opens a pull request and reports back. Several threads ran at the same time on a normal evening.

It feels like magic. I wrote almost no orchestration myself and never had to track which branch belonged to which task. The coordinator split the work, kept threads from stepping on each other and told me in one line when something needed my decision. My job was to say what I wanted, answer the few real choices, and look at screenshots. I think this is the clearest sign yet of where AI tools are heading: from a helper in one editor window to a team you manage.

What made it work was the rules in the repository, not the tool alone:

- **A `CLAUDE.md` with hard rules.** State the goal and what is out of scope before writing code, log every decision in one file, never use em dashes. Every thread reads it first.
- **One combined code and security review per pull request**, run by a small, cheap model. Larger models were kept for the work that needed judgement.
- **Permission to merge on green checks.** A thread could squash merge its own pull request once the checks passed and the review findings were fixed. Without that, I would have been the bottleneck on 83 merges.

## Checking content with cheap checks first

Most of the work in a learning app is the content: 3,186 questions over 177 lessons. A model wrote the first drafts, so I did not trust them by default.

The most useful check turned out to be the simplest. I counted how often the longest option in a list was the right answer. It was 87% of 1,550 multiple choice questions and 98% of scenario reasons. Someone who never read a lesson would have passed most sittings by picking the longest answer.

![Bar chart. The longest option is right in 87% of multiple choice questions and 98% of scenario reasons before the check, and in 20% after the rewrite. Guessing at random gives about 25%](/images/blogs/rungwise-length-bias.svg)

I rewrote every list, and the check now runs in CI with no model at all. It fails a list where the right option is more than 1.25 times as long as the longest wrong one, and an area where picking the longest, shortest or only hedged option beats guessing by more than 15 points. After the rewrite, the longest option is right in 20% of lists.

The same rule held for the rest of the content pipeline: a plain script before a model wherever a script can do the job. A Python checker validates the schema, the prerequisite graph, word limits, the Markdown the app can render, and every numeric question template on hundreds of random draws. A separate review pass recomputed every number and spot-checked facts against the sources, and found real mistakes.

## Offline first on the commute

The commute goes through stretches with no signal, so the app runs from SQLite on the phone and syncs to Supabase when it can. The design that made sync almost boring:

- **Answers are an append-only log.** The phone pushes with `insert ... on conflict do nothing`, and the database only allows select and insert. Nothing is ever updated, so there is nothing to merge.
- **The cursor is a server sequence, not a timestamp.** A phone that was offline for a week pushes old answers late. A timestamp cursor would skip them; a sequence number does not.
- **Every request has a deadline.** React Native on Android has no default network timeout. On a bad connection one request hung and blocked the scheduler, so now every Supabase call gives up after 30 seconds and retries later.

The last one I only found by using the app on the actual commute. No test would have caught it.

## Making a finished rung feel earned

The first version of "rung done" was a green button and a score. It worked, and it felt like nothing. Finishing a rung is the moment the app exists for, so I spent more time on it than on any other screen.

It is now a scripted moment of under 2 seconds: the button charges and cracks in 4 stages, the screen dims, two 50 ms impact frames flash, 22 shards fly out, the screen shakes, and then fireworks and confetti. The sounds are synthesised, so there are no licences to track, and the haptics follow the impact.

![Six frames of the rung done moment: the tap, the button charging, cracks, light leaks, a black and white impact frame, and shards flying out](/images/projects/rungwise-rung-done.png)

I tuned it from frame captures, one round at a time. Game feel is a lot of small numbers, and each one is easier to judge in a strip of frames than in a live demo.

## Cutting the CI bill

After 4 days, CI had billed 2,055 GitHub Actions minutes against a free 2,000 a month. Six jobs ran on every push and every pull request, and each job is billed as at least one whole minute.

I cut it to one job per event. A pull request runs one checks job that only tests the packages that changed and the ones that depend on them. A push to main runs one release job, and only when the app or the content changed. A new commit cancels the run it replaces. The full walk through the web app with every content pack takes about 10 minutes, so it runs once a week instead of on every push.

## What I would do differently

- **Run the bias check before generating content, not after.** I rewrote the options of 1,550 questions because the check came late. A check that cheap belongs in the first commit.
- **Use the app on the commute from day 1.** The timeout bug and most of the game feel work came from real use, not from the spec.
- **Write down the thresholds I guessed.** The detour rule and the checkpoint rules are assumptions. Logging them as assumptions from the start means I know what to test once I have a few weeks of answers.

The code is on [GitHub](https://github.com/AndersHenriksen-dev/rungwise), and the [web demo](https://rungwise.expo.app) runs with sample progress in the browser.
