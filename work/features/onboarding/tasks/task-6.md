---
status: planned
depends_on: [2, 4, 5]
wave: 3
skills: [code-writing]
verify: user
reviewers: [code-reviewer]
---

# Task 6: BootController

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:code-writing` — [skills/code-writing/SKILL.md](~/.claude/skills/code-writing/SKILL.md)

## Description

Создать `BootController` — тонкий Cocos Component для Boot.scene, реализующий маршрутизацию при запуске. Читает SaveManager и направляет в нужную сцену. Прикрепляется к Boot.scene в Cocos Editor и устанавливается как Launch Scene.

## What to do

1. Создать `game/assets/scripts/managers/BootController.ts` (extends Cocos `Component`) с методом `start()`, реализующим три маршрута через SaveManager.

2. Прикрепить `BootController` к корневому ноду `Boot.scene` в Cocos Editor.

3. Убедиться что Boot.scene установлена как Launch Scene в настройках Cocos проекта.


## Acceptance Criteria

- [ ] `npm run typecheck` без ошибок
- [ ] Boot.scene установлена как Launch Scene в настройках проекта
- [ ] Вручную: чистый localStorage → загружается Onboarding.scene
- [ ] Вручную: валидное сохранение (name + gender) → загружается MainMenu.scene
- [ ] Вручную: частичное сохранение (без name) → загружается CharacterCreation.scene с `balance: 0`

## Context Files

- [decisions.md](../decisions.md)
- [user-spec.md](../user-spec.md) — Repeat Play, Edge Cases (partial save, SaveManager failure)
- [tech-spec.md](../tech-spec.md) — Task 6, BootController design, Architecture data flow
- [SaveManager.ts](../../../../game/assets/scripts/managers/SaveManager.ts) — `hasPlayerData()`, `hasPartialPlayerData()`
- [project.md](../../../../.claude/skills/project-knowledge/references/project.md)
- [architecture.md](../../../../.claude/skills/project-knowledge/references/architecture.md) — Boot.scene в дереве сцен
- [patterns.md](../../../../.claude/skills/project-knowledge/references/patterns.md)

## Verification Steps

- Шаг 1: `npm run typecheck` — нет ошибок
- Шаг 2: Очистить localStorage (DevTools → Application → Clear Storage), запустить Boot.scene → Onboarding.scene
- Шаг 3: После полного онбординга + подтверждения персонажа — перезапуск → MainMenu.scene
- Шаг 4: Вручную установить в localStorage `skyfi_player = {"balance":1000000}` (без name/gender), перезапуск → CharacterCreation.scene

## Details

**Files:**
- `game/assets/scripts/managers/BootController.ts` — новый файл (~25 строк)

**Dependencies:** Task 2 (SaveManager), Task 4 (Onboarding.scene должна существовать для полного теста), Task 5 (CharacterCreation.scene).

**Edge cases:**
- SaveManager read failure (приватный режим браузера) → `hasPlayerData()` вернёт `false`, `hasPartialPlayerData()` вернёт `false` → маршрут в Onboarding. Это правильное поведение, не требует отдельной обработки в BootController.

**Implementation hints:**
- Логика `start()`: `if (sm.hasPlayerData()) → MainMenu; else if (sm.hasPartialPlayerData()) → CharacterCreation (balance:0); else → Onboarding`
- Boot.scene как Launch Scene: Cocos Editor → Project → Project Settings → Scenes → Launch Scene → выбрать Boot.scene

## Reviewers

- **code-reviewer** → `logs/working/task-6/code-reviewer-1.json`

## Post-completion

- [ ] Записать краткий отчёт в decisions.md (Summary, ревью ссылки)
- [ ] Если отклонились от спека — описать отклонение и причину
- [ ] Обновить user-spec/tech-spec если что-то изменилось
