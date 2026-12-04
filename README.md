# PHAR 4346 DEENT exam review

Practice questions, guides and drug lists for PHAR 4346, Pharmacotherapeutics III: Dermatology, Eye, Ear, Nose and Throat (Fall 2026).

**Open the site:** https://lglouis3-create.github.io/DEENT/

A student-made study aid built from the course slides and lecture recordings. It is not an official course resource; the professors' slides and announcements come first.

## Study for Exam 4 (Mon 12/07)

| Step | Where on the site |
|---|---|
| Read what each professor said to study | **Start** → the exam card, then **More about this exam** |
| Learn a topic, then test yourself on it | **Start** → Exam 4 → pick a professor → pick a topic → Learn, Check yourself, Challenge |
| Practise the new half (Lectures 14–18) | **Start** → ★ Starred → **Exam 4** chip |
| Practise the old half (Exams 1–3) | **Start** → ★ Starred → **Old half** chip, or **Review weak concepts** |
| Sit a timed paper (60 questions, 30 new and 30 old) | **Exam sim** |
| Look up a drug | **Drug list**, or **Search** at the top |

## What is on the site

| Tab | What it holds |
|---|---|
| Start | Topics by exam and professor; each topic has slides, a guide, diagrams and questions |
| Quiz | Questions with an explanation for every answer choice |
| Exam sim | Practice papers drawn the way the real exam is split |
| Drug list | Drug cards from the course drug charts: browse, quiz, recall |
| Guides | Reading pages by professor and learning objective |
| More | Reference tables, Tell apart, Diseases, Atlas (structures), Diagrams, settings |

- ★ marks a question or passage the professors' own emphasis points to. It is a prediction, not an official list.
- Progress is saved in your own browser only.

## Folders

| Folder | Contents |
|---|---|
| `index.html` | The built site (generated: do not edit by hand) |
| `src/` | Course content and code: `course.js` (exams, lectures), `q*.js` (questions), `guide*.js`, `reference.js`, `tell*.js` |
| `deck/`, `slides/`, `chart/` | Slide and drug-chart images the site shows |
| `audio/`, `video/` | Narrated walkthroughs and Dr. Sikazwe's recorded slide segments |
| `reviews/` | Open questions and conflicts between sources, coverage notes |
| `preview/` | A preview build |

Rebuild after a change: `cd src && python3 build.py`, then `./run_checks.sh`. Working notes for maintainers are in `CLAUDE.md`.
