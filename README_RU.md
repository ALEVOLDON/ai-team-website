<div align="center">

<img src="assets/og-preview.png" alt="AI-Team Studio v0.14.0 — Precision IDE Desktop Interface" width="100%" />

# AI-Team Studio

**Автономная мультиагентная десктопная студия разработки ПО**

[![Version](https://img.shields.io/badge/version-v0.14.0-18181b?style=flat-square&labelColor=09090b)](https://alevoldon.github.io/ai-team-website/)
[![Tests](https://img.shields.io/badge/pytest-235%20passed-10b981?style=flat-square&labelColor=09090b)](https://alevoldon.github.io/ai-team-website/#changelog)
[![Releases](https://img.shields.io/badge/releases-15-18181b?style=flat-square&labelColor=09090b)](https://alevoldon.github.io/ai-team-website/#changelog)
[![Stacks](https://img.shields.io/badge/stacks-Python%20%7C%20Node.js%20%7C%20Web-18181b?style=flat-square&labelColor=09090b)](#витрина-автономных-проектов)
[![License](https://img.shields.io/badge/license-Commercial-18181b?style=flat-square&labelColor=09090b)](#лицензирование)

[English](README.md) &nbsp;·&nbsp; [Русский](README_RU.md) &nbsp;·&nbsp; [Сайт и видео-презентация](https://alevoldon.github.io/ai-team-website/)

</div>

---

## Обзор

**AI-Team Studio** — нативная десктопная среда автономной разработки (`WebView2`), построенная вокруг принципа человеко-центричной оркестрации. Вы ставите одну высокоуровневую цель в роли Team Lead; команда из пяти специализированных агентов проектирует DAG-архитектуру, пишет код, проверяет его в изолированной песочнице и фиксирует изменения в Git.

```mermaid
graph LR
    Goal([Цель Team Lead]) --> Planner[Planner / DAG]
    Planner --> Orchestrator[Оркестратор]
    Orchestrator --> Designer[Designer]
    Orchestrator --> Coder[Coder]
    Designer --> Coder
    Coder --> Tester[QA Tester / Песочница]
    Tester --> Reviewer[5D Tech Lead Reviewer]
    Reviewer -->|APPROVE >= 8.0| Git[Scoped Git Commit]
    Reviewer -->|REWORK 6.0 - 7.9| Coder
    Reviewer -->|REPLAN < 6.0| Planner
```

---

## Архитектура и возможности

| Подсистема | Описание |
| :--- | :--- |
| **Команда из 5 агентов** | **Planner** (декомпозиция DAG), **Designer** (дизайн-токены и чистый SVG), **Coder** (атомарный протокол правок), **Tester** (`pytest`, `node --test`, smoke-проверка запуска), **Reviewer** (5-мерная матрица качества). |
| **Governance Engine** | Проектная и глобальная **память (Memory)**, иерархические **правила (Rules)** (`AGENTS.md`, `.ai/rules/`), ролевые **скиллы (Skills)** и безопасные **хуки (Hooks)** с авто-фидбеком блокирующих проверок обратно Кодеру. |
| **Безопасная песочница** | Строгий `shell=False`, allowlist исполняемых файлов, лимиты памяти через Windows Job Object (512 МБ), защита от Path Traversal, fail-closed AST-сканер `CodeGuard` и скраббинг секретов в логах и окружении. |
| **Голос и чат техлида** | Двусторонний голосовой диалог (Push-to-Talk) и озвучка событий через Gemini TTS (RU/EN), карточки быстрого запуска проектов (Kickoff Studio). |
| **BYOK и локальная GPU** | Работает на 100% офлайн на потребительских GPU (LM Studio / Ollama) за **$0.00** или гибридно с облачными провайдерами (Google Gemini, DeepSeek, OpenRouter, NVIDIA NIM, Groq). |

---

## Публичный сайт-витрина

На сайте **[alevoldon.github.io/ai-team-website](https://alevoldon.github.io/ai-team-website/)** доступны:

- **1080p видео-презентация** — английская озвучка Gemini TTS и синхронные субтитры под видео (RU/EN).
- **Двуязычный аудио-девлаг** — 15 релизов (`v0.1.0` – `v0.14.0`) с аудио-обзорами.
- **История версий и витрина** — фильтрация по тегам и стеку, точная статистика токенов и стоимости.
- **Изоляция репозиториев (Dual-Repo)** — коммерческий исходный код самой студии хранится строго локально; этот публичный репозиторий содержит только витрину, историю релизов и медиа-материалы.

---

## Витрина автономных проектов

Проекты, спроектированные, написанные и проверенные студией автономно без ручного написания кода:

| # | Проект | Стек | Описание | Верификация | Токены и стоимость |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Password & Hash Guard** | Python | Валидатор стойкости паролей, `bcrypt` и `argon2` | 100% `pytest` | 18k tok · ~$0.005 |
| 2 | **Tic-Tac-Toe Minimax AI** | Python | Консольная игра с оптимальным Minimax-ботом | 100% `pytest` | 21k tok · ~$0.006 |
| 3 | **Battle City (8-bit Arcade)** | Python | Аркада: танк игрока, ИИ врагов, разрушаемые блоки | 100% `pytest` + Smoke | 40k tok · ~$0.010 |
| 4 | **FinCalc CLI Suite** | Python | Финансовый калькулятор: сложный процент и графики выплат | 100% `pytest` | 86k tok · ~$0.015 |
| 5 | **Number Guessing Arena** | Python | Интерактивная CLI-игра с подсказками и таблицей лидеров | 100% `pytest` | 19k tok · ~$0.004 |
| 6 | **Rogue-lite Dungeon Crawler** | Python | Процедурная пошаговая RPG с системой прокачки | 100% `pytest` | 144k tok · ~$0.024 |
| 7 | **Habit & Task Tracker** | Node.js | CLI-трекер привычек без зависимостей с атомарным JSON | 22/22 `node:test` | 43k tok · **$0.008** |

---

## Лицензирование

| Тариф | Цена | Что входит |
| :--- | :--- | :--- |
| **Public Showcase** | **$0** | Доступ к сайту, видео-презентации, аудио-обзорам релизов и витрине проектов. |
| **AI-Team Pro Studio** | **$19 единоразово** *(Early Bird)* | Нативная Windows Desktop IDE (`WebView2`), все 5 агентов, Governance Engine, голосовой чат Push-to-Talk, локальный GPU-режим, пожизненные обновления. |
| **Team / Agency** | **$49 навсегда** | Всё из Pro Studio, кастомные роли и промпты агентов, приоритетная поддержка основателя. |

---

## Автор

Разработка и архитектура: **Vladimir Rybalsky**.  
Сайт проекта: [alevoldon.github.io/ai-team-website](https://alevoldon.github.io/ai-team-website/)
