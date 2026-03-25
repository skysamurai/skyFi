---
status: planned
depends_on: [1, 2, 3, 4, 5, 6]
wave: 4
skills: [pre-deploy-qa]
verify: bash
reviewers: []
---

# Task 7: Pre-deploy QA

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:pre-deploy-qa` — [skills/pre-deploy-qa/SKILL.md](~/.claude/skills/pre-deploy-qa/SKILL.md)

## Description

Приёмочное тестирование онбординга перед мержем в dev. Запустить все автотесты, пройти ручной чеклист, убедиться что все acceptance criteria из user-spec и tech-spec выполнены.

## What to do

1. Запустить полный тест-сьют с покрытием
2. Проверить типизацию и линтинг
3. Пройти ручной чеклист из user-spec "Как проверить"
4. Зафиксировать результат в QA-отчёте

## Acceptance Criteria

### Автоматические
- [ ] `npm test -- --coverage` — все тесты зелёные (NameValidator, SaveManager, GameMath, OnboardingManager)
- [ ] `npm run typecheck` — нет ошибок TypeScript
- [ ] `npm run lint` — нет ошибок ESLint
- [ ] Покрытие ≥ 60% (порог из jest.config.js)

### Онбординг (ручные)
- [ ] Первый запуск → 4 экрана в правильном порядке
- [ ] Текст появляется посимвольно; тап ускоряет; повторный тап — следующий экран
- [ ] Screen 3: баланс в диапазоне 800 000–2 000 000
- [ ] Screen 4: кнопка появляется только после завершения текста
- [ ] Skip с любого экрана → CharacterCreation, баланс показан

### Character Creation (ручные)
- [ ] Confirm неактивен без пола / имени < 2 символов / имени из пробелов
- [ ] Тап по Confirm → подсказка видна
- [ ] 21-й символ → не вводится; emoji → не принимаются
- [ ] Выбор пола → силуэт меняется
- [ ] Confirm → MainMenu.scene

### Маршрутизация (ручные)
- [ ] Второй запуск → MainMenu.scene
- [ ] Частичное сохранение → CharacterCreation.scene

## Context Files

- [decisions.md](../decisions.md)
- [user-spec.md](../user-spec.md) — все acceptance criteria и "Как проверить"
- [tech-spec.md](../tech-spec.md) — Verification Plan, Testing Strategy
- [project.md](../../../../.claude/skills/project-knowledge/references/project.md)
- [architecture.md](../../../../.claude/skills/project-knowledge/references/architecture.md)

## Verification Steps

- Шаг 1: `npm test -- --coverage` — все тесты зелёные, coverage ≥ 60%
- Шаг 2: `npm run typecheck && npm run lint` — нет ошибок
- Шаг 3: Пройти ручной чеклист в Cocos Preview
- Шаг 4: Записать результат в `logs/working/task-7/qa-report.json`

## Details

**Files:** нет новых файлов — только запуск существующих тестов и ручная проверка.

**Dependencies:** все задачи 1–6 должны быть выполнены.

**Edge cases:**
- Симуляция частичного сохранения: DevTools → Application → Local Storage → добавить `skyfi_player = {"balance":1500000}` (без name/gender)
- Очистка сохранения: DevTools → Application → Local Storage → удалить ключ `skyfi_player`

**Implementation hints:** при обнаружении багов — завести фикс-задачи с `depends_on: [7]` перед мержем в dev.

## Reviewers

*(нет — задача QA)*

## Post-completion

- [ ] Записать QA-отчёт в `logs/working/task-7/qa-report.json`
- [ ] Если найдены баги — завести задачи на фикс перед мержем
- [ ] После успешного QA — обновить статус tech-spec на `approved` и мержить в dev
