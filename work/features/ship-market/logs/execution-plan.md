# Execution Plan: Ship Market

**Feature:** work/features/ship-market
**Created:** 2026-03-25

## Waves

### Wave 1 — Business Logic (sequential due to deps)

| Order | Task | Depends On | Reviewers |
|---|---|---|---|
| 1a | Task 1: Types & ships.json | — | code-reviewer |
| 1b | Task 2: ShipLotGenerator | Task 1 | code-reviewer, test-reviewer |
| 1c | Task 3: ShipMarket | Task 1, 2 | code-reviewer, test-reviewer |

### Wave 2 — UI

| Order | Task | Depends On | Reviewers |
|---|---|---|---|
| 2 | Task 4: ShipMarketController + scene | Task 1,2,3 | code-reviewer |

## User Checks (Wave 2 complete)

- [ ] Play → Onboarding → CharacterCreation → ShipMarket — 3 карточки с кораблями
- [ ] Тап на карточку → детализация со всеми характеристиками
- [ ] Кнопка "Назад" → возврат к списку
- [ ] "Купить" → баланс списан → MainMenu
- [ ] "Летим на другой рынок" — первый раз бесплатно, второй 5 000

## Status

- [x] Wave 1 complete
- [x] Wave 2 complete
- [ ] User review passed
