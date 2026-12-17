<div align="center">

<img src="assets/og-preview.png" alt="AI-Team Studio v0.14.0 — Precision IDE Desktop Interface" width="100%" />

# AI-Team Studio

**Autonomous Multi-Agent Desktop Engineering Suite**

[![Version](https://img.shields.io/badge/version-v0.14.0-18181b?style=flat-square&labelColor=09090b)](https://alevoldon.github.io/ai-team-website/)
[![Tests](https://img.shields.io/badge/pytest-235%20passed-10b981?style=flat-square&labelColor=09090b)](https://alevoldon.github.io/ai-team-website/#changelog)
[![Releases](https://img.shields.io/badge/releases-15-18181b?style=flat-square&labelColor=09090b)](https://alevoldon.github.io/ai-team-website/#changelog)
[![Stacks](https://img.shields.io/badge/stacks-Python%20%7C%20Node.js%20%7C%20Web-18181b?style=flat-square&labelColor=09090b)](#verified-autonomous-showcase)
[![License](https://img.shields.io/badge/license-Commercial-18181b?style=flat-square&labelColor=09090b)](#licensing)

[English](README.md) &nbsp;·&nbsp; [Русский](README_RU.md) &nbsp;·&nbsp; [Live Showcase & Video Presentation](https://alevoldon.github.io/ai-team-website/)

</div>

---

## Overview

**AI-Team Studio** is a native desktop engineering environment (`WebView2`) designed around human-orchestrated autonomous software development. You define a single objective as Team Lead; a coordinated crew of five specialized agents plans the DAG, implements code, verifies it inside a hardened sandbox, and creates scoped Git commits.

```mermaid
graph LR
    Goal([Team Lead Goal]) --> Planner[Planner / DAG]
    Planner --> Orchestrator[Orchestrator]
    Orchestrator --> Designer[Designer]
    Orchestrator --> Coder[Coder]
    Designer --> Coder
    Coder --> Tester[QA Tester / Sandbox]
    Tester --> Reviewer[5D Tech Lead Reviewer]
    Reviewer -->|APPROVE >= 8.0| Git[Scoped Git Commit]
    Reviewer -->|REWORK 6.0 - 7.9| Coder
    Reviewer -->|REPLAN < 6.0| Planner
```

---

## Core Architecture

| Subsystem | Responsibilities |
| :--- | :--- |
| **5-Agent Crew** | **Planner** (DAG decomposition), **Designer** (design tokens & vector SVG), **Coder** (atomic edit protocol), **Tester** (`pytest`, `node --test`, smoke launch), **Reviewer** (5-dimensional scorecard). |
| **Governance Engine** | Project and global **Memory**, hierarchical **Rules** (`AGENTS.md`, `.ai/rules/`), reusable role **Skills**, and allowlisted lifecycle **Hooks** with automatic blocking-hook feedback into the Coder rework loop. |
| **Security Sandbox** | `shell=False` execution, executable allowlists, Windows Job Object memory limits (512 MB), path traversal protection, fail-closed AST `CodeGuard`, and secret scrubbing across logs and child environments. |
| **Voice & Chat** | Two-way Push-to-Talk voice dialogue and real-time event narration via Gemini TTS (RU/EN), plus 1-click Kickoff Studio launch cards. |
| **BYOK & Local GPU** | Runs 100% offline on consumer GPUs (LM Studio / Ollama) at **$0.00**, or scales to hybrid cloud providers (Google Gemini, DeepSeek, OpenRouter, NVIDIA NIM, Groq). |

---

## Public Showcase Website

The live site at **[alevoldon.github.io/ai-team-website](https://alevoldon.github.io/ai-team-website/)** hosts:

- **1080p Product Video Presentation** — English voiceover with synchronized below-video Russian and English subtitles.
- **Bilingual Audio Devlog** — 15 release summaries with RU/EN Gemini TTS audio players (`v0.1.0` through `v0.14.0`).
- **Filterable Changelog & Showcase** — searchable release timeline, stack filters, and cost/token telemetry.
- **Dual-Repo Isolation** — the commercial Studio codebase remains strictly private and local-only; this repository contains only the public website, release metadata, and presentation media.

---

## Verified Autonomous Showcase

Projects designed, implemented, tested, and verified autonomously by AI-Team Studio without manual coding:

| # | Project | Stack | Summary | Verification | Tokens & Cost |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Password & Hash Guard** | Python | Complexity validator, `bcrypt` & `argon2` hashing | 100% `pytest` | 18k tok · ~$0.005 |
| 2 | **Tic-Tac-Toe Minimax AI** | Python | Terminal game with optimal Minimax opponent | 100% `pytest` | 21k tok · ~$0.006 |
| 3 | **Battle City (8-bit Arcade)** | Python | Player tank, enemy AI, destructible map tiles | 100% `pytest` + Smoke | 40k tok · ~$0.010 |
| 4 | **FinCalc CLI Suite** | Python | Compound interest & amortization schedule calculator | 100% `pytest` | 86k tok · ~$0.015 |
| 5 | **Number Guessing Arena** | Python | Interactive CLI game with hints & leaderboards | 100% `pytest` | 19k tok · ~$0.004 |
| 6 | **Rogue-lite Dungeon Crawler** | Python | Procedural turn-based RPG with progression | 100% `pytest` | 144k tok · ~$0.024 |
| 7 | **Habit & Task Tracker** | Node.js | Zero-dependency CLI tracker with atomic JSON store | 22/22 `node:test` | 43k tok · **$0.008** |

---

## Licensing

| Edition | Price | Included |
| :--- | :--- | :--- |
| **Public Showcase** | **$0** | Full release history, audio devlogs, 1080p presentation, and autonomous project showcase. |
| **AI-Team Pro Studio** | **$19 one-time** *(Early Bird)* | Native Windows Desktop IDE (`WebView2`), all 5 agents, Governance Engine, Push-to-Talk voice, offline GPU support, lifetime updates. |
| **Team / Agency** | **$49 lifetime** | Everything in Pro Studio plus custom agent roles, prompt templates, and priority founder support. |

---

## Author

Created and maintained by **Vladimir Rybalsky**.  
Website: [alevoldon.github.io/ai-team-website](https://alevoldon.github.io/ai-team-website/)
