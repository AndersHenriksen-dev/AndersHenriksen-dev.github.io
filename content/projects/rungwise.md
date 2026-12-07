---
title: "Rungwise"
date: 2026-12-07
weight: 5
author: "Anders Henriksen"
description: "An offline-first Android app that teaches finance and AI in 5 minute lessons: 177 lessons in 14 areas, 3,186 questions at 5 depth levels, FSRS spaced repetition and a rank that drops when I forget."
image: /images/projects/rungwise-screens.png
imageAlt: "Three screens of the app in dark mode: a maths lesson with a worked example, a multiple choice question answered right with its explanation, and a numeric question on the built-in number pad"
thumbnail: /images/projects/rungwise-card.jpg
images:
  - /images/projects/rungwise-card.jpg
badges:
  - "TypeScript"
  - "React Native"
  - "Expo"
  - "SQLite"
  - "Supabase"
  - "Python"
links:
  - icon: fab fa-github
    name: "View the code on GitHub"
    url: https://github.com/AndersHenriksen-dev/rungwise
  - icon: fas fa-mobile-alt
    name: "Try the web demo"
    url: https://rungwise.expo.app
tags: ["TypeScript", "React Native", "Offline-first", "Spaced repetition", "Content QA"]
showInHome: true
toc: true
---

Rungwise is my own micro-learning app for finance and AI. It gives me a 5 minute lesson and a few questions on the commute, works in flight mode, and shows a visible climb from maths foundations to the EU AI Act. I built it to fix three things I disliked in the apps I tried: boring quizzes, shallow content and no sense of climbing.

<!--more-->

*Education, not financial advice.* The post [Building my own learning app for commutes](/blogs/building-my-own-learning-app-for-commutes/) tells the story behind it and what I learned building it.

## What it does

The main screen is a path: a ladder of lessons where every finished rung turns green and the next one is always one tap away. Behind the path sits a concept graph, so a lesson only opens once its prerequisites are passed, and three wrong answers in a row send me on a short detour to the prerequisite that is most likely the cause.

![The path for personal finance in Denmark: a ladder of rungs from percentages and growth factors upwards, a checkpoint after every few rungs, and a Climb button for the next rung](/images/projects/rungwise-path.png)

- **177 lessons in 14 areas:** maths foundations, personal finance in Denmark, 11 AI areas (agents, RAG, evaluation, security, regulation and more) and projects, costs and people. Every fact cites one of 117 sources.
- **3,186 questions in 5 formats:** multiple choice, numeric on a number pad, ordering, spot the error, and "which option wins, and why" scenarios. Numeric questions are templates that draw fresh numbers on every attempt.
- **5 depth levels**, from remember to evaluate. A higher level cannot be passed by restating the lesson.
- **FSRS spaced repetition** with one card per lesson, so reviews come back when I am about to forget.
- **A rank that can go down.** The rank is the sum of the deepest level I have mastered on each lesson, but a lesson only counts while my predicted recall is at least 90%. No XP and no leaderboards.
- **Offline first.** Everything runs from SQLite on the phone. When I am online, my answers sync to Supabase.

A read-only [web demo](https://rungwise.expo.app) with sample progress runs the same code in the browser.

## How it works

![Architecture: lessons and questions in YAML are checked by a Python checker and published as content packs to a Supabase bucket. The Expo app downloads the packs into SQLite on the phone, runs the pure TypeScript engine for scheduling, mastery and ranks, and pushes answers to an append-only log in Supabase](/images/projects/rungwise-architecture.svg)

It is one monorepo with four TypeScript packages and a Python package:

1. **Schema.** One JSON Schema is the contract for every lesson, question and pack. The Zod schemas the app uses are generated from it, and CI fails if the generated files are stale.
2. **Content.** Each lesson is a folder with a YAML node, a Markdown lesson and a YAML question file. A Python checker validates every pack before it is published to a public Supabase bucket: schema, prerequisite graph (at most 3 prerequisites per node), word limits, Markdown the app can render, and numeric templates drawn hundreds of times.
3. **Engine.** Pure TypeScript with no React and no I/O: FSRS scheduling through `ts-fsrs`, mastery (3 of the last 4 answers right at a level), unlocking, detours and ranks. That makes it the easiest part to test.
4. **App.** Expo and React Native with Expo Router, Drizzle on SQLite, and over-the-air updates for JavaScript changes. The APK comes from EAS Build.
5. **Sync.** Answers are an append-only log. The phone pushes with `insert ... on conflict do nothing`, and row-level security allows only select and insert, so nothing can be edited after the fact. The pull cursor is a server sequence number, not the answer time, because a phone that was offline for a week pushes old answers late.

## Results

| Measure | Result |
|---|---|
| Lessons, areas and questions | 177 lessons, 14 areas, 3,186 questions |
| Lesson visuals (flow, bar, line and matrix charts) | 161 |
| Choice lists where the longest option is right | 20% after the bias check, down from 87% |
| Automated tests | about 490 (Jest in 3 packages, pytest) |
| Pull requests merged from the first commit to going public | 83, over 4 days |
| CI jobs per pull request | 1, down from 6 after 4 days billed 2,055 GitHub Actions minutes against a free 2,000 a month |

## What I learned

- **Generated questions leak their answers.** The longest option was right in 87% of 1,550 multiple choice questions and 98% of scenario reasons. A test taker who never read the lesson would have passed. Now CI fails any list where the right option is more than 1.25 times as long as the longest wrong one, and any area where picking the longest, shortest or only hedged option beats guessing by more than 15 points.
- **Offline first changes the data model, not only the network code.** An append-only log with a server sequence as the cursor made sync almost boring. The bug I did hit was a request on a bad mobile connection that never timed out, because React Native on Android has no default timeout. Every Supabase call now has a 30 second deadline.
- **Keep the logic pure.** Keeping FSRS, mastery and ranks out of React made them fast to test with real SQLite migrations in memory and no mocks.
- **Game feel is a lot of small numbers.** Finishing a rung is a scripted moment of under 2 seconds: a wind-up, two 50 ms impact frames, 22 shards, a screen shake and fireworks, with synthesised sounds and haptics. Each step was tuned from frame captures.

![Six frames of the rung done moment: the tap, the button charging, cracks, light leaks, a black and white impact frame, and shards flying out](/images/projects/rungwise-rung-done.png)

## Where it breaks

- **Free-text answers are not built yet.** "Explain why" questions graded by an LLM, the content factory that writes lessons with a model pipeline, and an MCP server are planned for later milestones.
- **One user.** The backend assumes I am the only user and that two devices rarely push at the same moment.
- **The web demo never syncs.** It is a demo with sample progress kept in the browser.
- **Some thresholds are my own guesses.** The detour rule (3 wrong in, 3 right out) and the checkpoint rules are assumptions I have not tested against real use yet.
