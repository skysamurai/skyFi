Создаю подробный README.md для вашего фреймворка.

```bash
cat > README.md << 'EOF'
# AI Development Framework

**AI-First Development Framework** — мощная методология для разработки с AI-ассистентами, объединяющая spec-driven pipeline из molyanov-ai-dev и богатую библиотеку доменных скиллов Apify.

## 🚀 Возможности

- **Spec-Driven Pipeline** — от идеи до продакшена через user-spec → tech-spec → декомпозицию → выполнение → QA
- **20+ Валидаторов** — автоматическая проверка качества на каждом этапе
- **12 Apify-скиллов** — готовые решения для веб-скрапинга, мониторинга, лидогенерации
- **MCP-серверы** — интеграция с Apify Actors, Context7 и другими сервисами
- **Project Knowledge** — централизованное управление документацией проекта
- **Кросс-платформенность** — поддержка Claude Code, Cursor, Gemini CLI, Codex
- **TDD и Code Review** — обязательные тесты и автоматический аудит кода

## 📋 Содержание

- [Быстрый старт](#быстрый-старт)
- [Структура фреймворка](#структура-фреймворка)
- [Подробная инструкция по запуску нового проекта](#подробная-инструкция-по-запуску-нового-проекта)
- [Работа с фичами](#работа-с-фичами)
- [Доступные команды](#доступные-команды)
- [Доступные скиллы](#доступные-скиллы)
- [MCP-серверы](#mcp-серверы)
- [Настройка для разных AI-ассистентов](#настройка-для-разных-ai-ассистентов)
- [Создание своих скиллов](#создание-своих-скиллов)
- [Требования](#требования)
- [Лицензия](#лицензия)

## Быстрый старт

### 1. Клонирование фреймворка в новый проект

```bash
# Создайте папку для нового проекта
mkdir my-awesome-project
cd my-awesome-project

# Клонируйте фреймворк
git clone https://github.com/skysamurai/ai-dev-framework.git .
rm -rf .git  # Удаляем историю фреймворка

# Инициализируйте свой git репозиторий
git init
git add .
git commit -m "Initial commit: project setup with AI Development Framework"
```

### 2. Запуск Claude Code

```bash
claude
```

### 3. Инициализация проекта

В Claude Code выполните последовательно:

```
/init-project
```

Следуйте инструкциям (выберите язык, фреймворк, настройте git).

```
/init-project-knowledge
```

Ответьте на вопросы о проекте — фреймворк создаст структуру документации.

### 4. Создание первой фичи

```
/new-user-spec
```

Агент проведёт интервью и создаст спецификацию требований. После утверждения:

```
/new-tech-spec
```

Будет создана техническая спецификация с архитектурой и планом.

```
/decompose-tech-spec
```

Разбейте план на атомарные задачи.

```
/do-feature
```

Агенты параллельно напишут код с TDD и code review.

```
/done
```

Завершите фичу, обновите документацию.

## Структура фреймворка

```
.
├── .claude-plugin/          # Метаданные для Claude Code
├── agents/                  # Агенты-валидаторы и ревьюеры
│   ├── code-reviewer.md
│   ├── security-auditor.md
│   ├── skeptic.md
│   └── ... (20+ агентов)
├── commands/                # Доступные команды
│   ├── init-project.md
│   ├── new-user-spec.md
│   ├── new-tech-spec.md
│   └── ... (11 команд)
├── skills/                  # Библиотека скиллов
│   ├── domains/             # Доменные скиллы
│   │   └── apify/           # 12 Apify-скиллов
│   │       ├── apify-actor-development/
│   │       ├── apify-ultimate-scraper/
│   │       └── ...
│   ├── planning/            # Скиллы планирования
│   ├── development/         # Скиллы разработки
│   ├── quality/             # Скиллы качества
│   └── meta/                # Мета-скиллы
├── adapters/                # Адаптеры для AI-ассистентов
│   ├── cursor/              # Настройки для Cursor
│   └── gemini-cli/          # Настройки для Gemini CLI
├── mcp/                     # MCP-серверы
│   └── apify/               # MCP-сервер для Apify
├── shared/                  # Шаблоны и скрипты
│   ├── templates/           # Шаблоны документов
│   └── interview-templates/ # Шаблоны интервью
├── agents/AGENTS.md         # Индекс всех скиллов
├── CLAUDE.md                # Конфигурация Claude Code
└── README.md                # Этот файл
```

## Подробная инструкция по запуску нового проекта

### Шаг 1: Установка зависимостей

```bash
# Убедитесь, что установлены:
node --version  # v20.6.0 или выше
git --version   # 2.30.0 или выше
python3 --version  # 3.8 или выше
```

### Шаг 2: Клонирование фреймворка

```bash
# Вариант 1: Через git clone (рекомендуется)
git clone https://github.com/skysamurai/ai-dev-framework.git my-project
cd my-project
rm -rf .git
git init

# Вариант 2: Как шаблон на GitHub
# 1. Перейдите на https://github.com/skysamurai/ai-dev-framework
# 2. Нажмите "Use this template"
# 3. Создайте новый репозиторий
# 4. Клонируйте его
```

### Шаг 3: Настройка окружения

```bash
# Установите Apify MCP зависимости (опционально)
cd mcp/apify
npm install
cd ../..

# Создайте .env файл для секретов
cat > .env << 'EOF'
# Apify API Token (получите на https://console.apify.com/account/integrations)
APIFY_TOKEN=your_token_here

# GitHub Token (опционально, для автоматического создания репозиториев)
GITHUB_TOKEN=your_github_token
EOF
```

### Шаг 4: Настройка Claude Code

```bash
# Убедитесь, что Claude Code установлен
claude --version

# Если нет, установите:
npm install -g @anthropic-ai/claude-code
```

### Шаг 5: Инициализация проекта через Claude Code

Запустите Claude Code в папке проекта:

```bash
claude
```

**Выполните команды:**

```claude
/init-project
```

Вас спросят:
- Название проекта
- Язык программирования (TypeScript, Python, Go, etc.)
- Фреймворк (Express, FastAPI, Django, etc.)
- Нужен ли Docker
- Нужна ли CI/CD (GitHub Actions)

После этого `/init-project`:
- Создаст структуру `.claude/skills/project-knowledge/references/`
- Инициализирует git репозиторий
- Создаст приватный репозиторий на GitHub (если указан токен)
- Настроит ветки `main` и `dev`

```claude
/init-project-knowledge
```

Агент проведёт структурированное интервью:
- Какая цель проекта?
- Кто целевая аудитория?
- Какие ключевые фичи?
- Какие технологии?
- Какие внешние интеграции?

После интервью будут созданы файлы:
- `.claude/skills/project-knowledge/references/project.md` — описание проекта
- `.claude/skills/project-knowledge/references/architecture.md` — архитектура
- `.claude/skills/project-knowledge/references/patterns.md` — паттерны кода
- `.claude/skills/project-knowledge/references/deployment.md` — деплой
- `.claude/skills/project-knowledge/references/ux-guidelines.md` — UX (опционально)

### Шаг 6: Начало разработки

Теперь вы готовы создавать фичи. Перейдите к разделу [Работа с фичами](#работа-с-фичами).

## Работа с фичами

### Полный пайплайн фичи

```mermaid
graph LR
    A[Идея] --> B[/new-user-spec/]
    B --> C[user-spec.md]
    C --> D[/new-tech-spec/]
    D --> E[tech-spec.md]
    E --> F[/decompose-tech-spec/]
    F --> G[tasks/*.md]
    G --> H{Выбор режима}
    H --> I[/do-task/]
    H --> J[/do-feature/]
    I --> K[Код + тесты]
    J --> K
    K --> L[/done/]
    L --> M[Фича завершена]
```

### Шаг 1: Создание User Spec

```claude
/new-user-spec
```

**Что происходит:**
1. Агент читает Project Knowledge
2. Сканирует кодовую базу
3. Проводит интервью в 3 цикла:
   - Общие вопросы (что, зачем, для кого)
   - Уточнения с учётом кода
   - Edge cases и ошибки
4. Валидаторы проверяют полноту и адекватность
5. Создаётся `work/{feature}/user-spec.md`

**Результат:** Спецификация требований на русском языке, понятная не-техническим участникам.

### Шаг 2: Создание Tech Spec

```claude
/new-tech-spec
```

**Что происходит:**
1. Агент берёт утверждённый user-spec
2. Исследует код через `code-researcher`
3. Использует Context7 MCP для документации библиотек
4. 5 валидаторов проверяют:
   - `skeptic` — нет ссылок на несуществующие файлы
   - `completeness-validator` — все требования покрыты
   - `security-auditor` — безопасность по OWASP
   - `test-reviewer` — адекватность тестов
   - `tech-spec-validator` — качество задач
5. Создаётся `work/{feature}/tech-spec.md`

**Результат:** Техническая документация на английском с архитектурой, решениями и планом.

### Шаг 3: Декомпозиция на задачи

```claude
/decompose-tech-spec
```

**Что происходит:**
1. Агент разбивает план на атомарные задачи
2. Каждая задача получает:
   - Acceptance criteria
   - TDD-якорь (какие тесты писать первыми)
   - Необходимые файлы контекста
   - Нужные скиллы
   - Зависимости
3. 2 валидатора проверяют качество задач
4. Создаются файлы `work/{feature}/tasks/1.md`, `2.md`, ...

**Результат:** Набор готовых к выполнению задач.

### Шаг 4: Разработка

#### Режим 1: Одна задача (`/do-task`)

```claude
/do-task
```

Подходит для сложных задач, отладки, итеративной работы.

**Процесс:**
1. Агент читает task-файл
2. Подгружает указанные скиллы
3. Пишет тесты
4. Пишет код
5. Проходит code review (до 3 итераций)
6. Security audit
7. Коммит после каждого раунда

#### Режим 2: Вся фича (`/do-feature`)

```claude
/do-feature
```

Подходит для параллельной разработки несколькими агентами.

**Процесс:**
1. Тимлид создаёт команду через TeamCreate
2. Задачи распределяются по волнам
3. В каждой волне задачи выполняются параллельно
4. Каждый агент самостоятельно коммитит и проходит ревью
5. Тимлид координирует и коммитит статусы

#### Режим 3: Быстрый код (`/write-code`)

```claude
/write-code
```

Без спецификаций, для быстрых задач, баг-фиксов, экспериментов.

**Процесс:**
1. План
2. Тесты
3. Код
4. Code review + security audit

### Шаг 5: Финализация

```claude
/done
```

**Что происходит:**
1. Агент читает user-spec, tech-spec и decisions.md
2. Обновляет затронутые файлы Project Knowledge
3. Архивирует `work/{feature}/` в `work/completed/{feature}/`
4. Делает финальный коммит

**Результат:** Фича завершена, документация обновлена.

## Доступные команды

| Команда | Описание |
|---------|----------|
| `/init-project` | Создаёт структуру проекта из шаблона, инициализирует git, создаёт GitHub репозиторий |
| `/init-project-knowledge` | Проводит интервью о проекте, заполняет Project Knowledge, создаёт бэклог |
| `/new-user-spec` | Интервью с пользователем → user-spec.md с требованиями |
| `/new-tech-spec` | Исследование кода → tech-spec.md с архитектурой и планом |
| `/decompose-tech-spec` | Tech-spec → атомарные task-файлы |
| `/do-task` | Выполняет одну задачу: TDD → код → ревью |
| `/do-feature` | Создаёт команду агентов, выполняет все задачи параллельно |
| `/write-code` | Быстрое написание кода без спецификации |
| `/done` | Завершает фичу, обновляет документацию |

## Доступные скиллы

### Apify-скиллы (веб-скрапинг и автоматизация)

| Скилл | Описание |
|-------|----------|
| `apify-actor-development` | Разработка и деплой Apify Actors |
| `apify-actorization` | Конвертация существующих проектов в Actors |
| `apify-audience-analysis` | Анализ аудитории соцсетей |
| `apify-brand-reputation-monitoring` | Мониторинг репутации бренда |
| `apify-competitor-intelligence` | Анализ конкурентов |
| `apify-content-analytics` | Аналитика контента и ROI кампаний |
| `apify-ecommerce` | Сбор данных с маркетплейсов |
| `apify-influencer-discovery` | Поиск и оценка инфлюенсеров |
| `apify-lead-generation` | Генерация лидов |
| `apify-market-research` | Маркетинговые исследования |
| `apify-trend-analysis` | Анализ трендов |
| `apify-ultimate-scraper` | Универсальный веб-скрапер |

### Скиллы разработки

| Скилл | Описание |
|-------|----------|
| `code-writing` | Процесс написания кода с TDD |
| `code-reviewing` | Методология code review |
| `test-master` | Стратегия тестирования |
| `security-auditor` | Аудит безопасности по OWASP |

### Скиллы планирования

| Скилл | Описание |
|-------|----------|
| `project-planning` | Интервью и заполнение Project Knowledge |
| `user-spec-planning` | Создание user-spec |
| `tech-spec-planning` | Создание tech-spec |
| `task-decomposition` | Декомпозиция на задачи |

## MCP-серверы

### Apify MCP

Позволяет AI-агентам запускать Apify Actors напрямую.

**Установка:**
```bash
cd mcp/apify
npm install
```

**Настройка:**
```bash
# Добавьте в .env
APIFY_TOKEN=your_token
```

**Использование:**
В Claude Code MCP-сервер автоматически подключается. Агенты могут вызывать инструмент `run_actor` для запуска Apify Actors.

### Context7 MCP

Предоставляет актуальную документацию по библиотекам.

Установлен по умолчанию. Агенты используют его для получения документации зависимостей.

## Настройка для разных AI-ассистентов

### Claude Code

```bash
# Установка через плагин
/plugin marketplace add https://github.com/skysamurai/ai-dev-framework
/plugin install ai-dev-framework
```

### Cursor

1. Скопируйте `adapters/cursor/settings.json` в `.cursor/` вашего проекта
2. Или добавьте вручную в `.cursor/settings.json`:
```json
{
  "skills": {
    "enabled": true,
    "paths": ["./skills"]
  }
}
```

### Gemini CLI

1. Убедитесь, что в корне проекта есть `gemini-extension.json`
2. Он уже сконфигурирован для работы с фреймворком

### Codex

Фреймворк использует `agents/AGENTS.md` — Codex автоматически прочитает его.

## Создание своих скиллов

### 1. Создайте папку скилла

```bash
mkdir -p skills/domains/my-domain/my-skill
```

### 2. Создайте SKILL.md

```markdown
---
name: my-skill
description: Что делает этот скилл и когда его использовать
depends_on: []
mcp_required: []
---

# My Skill

## Описание
Подробное описание функциональности.

## Пример использования
```prompt
Используй my-skill для анализа данных из CSV
```

## Инструкции
1. Сначала сделай это
2. Потом это
3. Затем проверь результат
```

### 3. Проверьте скилл

```bash
# Запустите валидатор
/validate-skill my-skill
```

### 4. Добавьте в AGENTS.md

Скилл автоматически добавится при следующем запуске `python3 scripts/generate_agents.py`

## Требования

- **Node.js** 20.6.0 или выше
- **Python** 3.8 или выше
- **Git** 2.30.0 или выше
- **Claude Code** (рекомендуется) или другой поддерживаемый AI-ассистент
- **Apify аккаунт** (для использования Apify-скиллов)
- **Apify API токен** (получите на https://console.apify.com/account/integrations)

## Лицензия

MIT License — используйте свободно.

## Поддержка

- [Документация Apify](https://docs.apify.com)
- [Claude Code Docs](https://docs.anthropic.com/en/docs/claude-code)
- [Discord Apify](https://discord.gg/apify)

## Автор

Pavel Molyanov — @pavel-molyanov  
Apify Team — @apify

---

**Сделано с ❤️ для AI-First разработки**
EOF
```

## Сохраните и закоммитьте README

```bash
# Проверьте, что файл создан
cat README.md | head -20

# Добавьте в git
git add README.md
git commit -m "Add comprehensive README with installation and usage instructions"
git push
```

## Готово!

Теперь у вашего фреймворка есть полная документация, включающая:
- ✅ Подробную инструкцию по запуску нового проекта
- ✅ Описание всех команд и скиллов
- ✅ Пошаговые примеры
- ✅ Настройку для разных AI-ассистентов
- ✅ Создание своих скиллов
- ✅ Требования и поддержку

Любой разработчик (даже школьник) сможет начать новый проект, следуя этой инструкции!
