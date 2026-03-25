---
created: 2026-03-25
status: draft
type: feature
size: M
---

# User Spec: Onboarding & Character Creation

## Зачем

**Кто:** Новый игрок, запускающий SkyFi впервые.
**Что хочет:** Понять кто его персонаж и почему он отправляется в космос, прежде чем делать игровые решения.
**Проблема:** Без нарративного контекста рынок кораблей выглядит как набор цифр без смысла. Онбординг создаёт эмоциональную привязку к стартовому капиталу и мотивацию к игре.

---

## Что делаем

Визуально-новелльный онбординг из 4 кадров с постепенно появляющимся текстом → экран создания персонажа (пол + имя) → переход на рынок кораблей.

Только для новых игроков (нет сохранения). Повторные запуски пропускают онбординг.

---

## Как должно работать

### User Flow

```
Launch → Boot Scene → [first-time player?]
    YES → Onboarding (4 screens) → Character Creation → Ship Market
    NO  → Ship Market (or last known scene)
```

Skip button available on any onboarding screen — jumps directly to Character Creation.

### Screen 1 — House Exterior

**Art:** Static background — father's house exterior, daytime.
**Text:** Gradually appears (visual novel style, character-by-character).
**Content:** Narrator sets the scene. The player's character stands outside, looking at the house for the last time.
**Advance:** Tap/click anywhere to speed up text; tap again (after text complete) to advance to Screen 2.

### Screen 2 — Father's Room

**Art:** Static background — interior, father's room with personal items.
**Text:** Gradually appears.
**Content:** Brief memory. Father left nothing but the house — and a note to "go further than he did."
**Advance:** Tap to speed up / advance.

### Screen 3 — Sale Notification

**Art:** Static background — document or notification UI overlay on the house exterior.
**Text:** Gradually appears.
**Content:** Official notification: house sold. Starting sum displayed (randomized: 800,000–2,000,000 KosmoCoins).
**Mechanic:** Starting sum randomly rolled once when Screen 3 is first displayed. Value stored in session (committed to PlayerData on Character Creation confirm).
**Advance:** Tap to speed up / advance.

### Screen 4 — Exit to Space

**Art:** Static background — night sky or launch pad. Player character shown as silhouette (no face/gender).
**Text:** Gradually appears. Content: "The universe doesn't owe you anything. Let's go."
**Advance:** Button **"Пора двигаться дальше"** appears only after text fully completes. Tapping before that speeds up text first. Skip button remains visible alongside this button.

### Character Creation Screen

Appears after onboarding completes or after Skip.

**Elements:**
- Silhouette visual (updates to reflect chosen gender after selection)
- Gender selector: two options — Мужской / Женский. No default selected.
- Name input field: placeholder "Введи имя пилота"
- Inline hint under name field: shown when player taps disabled Confirm — "Выбери пол и введи имя (2–20 символов)"
- Confirm button **"Поехали"** — disabled until gender selected AND name valid
- Starting sum shown here when skipped (e.g. "Стартовый капитал: 1 240 000 KK")

**Name validation rules:**
- Minimum 2 characters, maximum 20 characters (after trim)
- Leading/trailing spaces trimmed before validation
- All-whitespace input treated as empty (invalid)
- Allowed: letters (Latin + Cyrillic), digits, hyphen, underscore, space within name
- Disallowed: emoji, special characters (!, @, #, etc.)
- Exceeding 20 characters: input field blocks further typing (hard cap)
- Emoji input: blocked at input level (not accepted, not pasted)

**On confirm:**
- PlayerData.name = trimmed name
- PlayerData.gender = selected gender
- PlayerData.balance = starting sum
- Transition to Ship Market scene

### Skip Behavior

- Skip button visible on all 4 onboarding screens (top-right corner)
- Pressing Skip → Character Creation immediately
- Starting sum rolled on Character Creation screen if not already rolled
- Starting sum displayed below silhouette

### Repeat Play

- Onboarding shown only when SaveManager returns no PlayerData (or read failure — see Edge Cases)
- On subsequent launches: Boot → Ship Market directly
- Onboarding not replayable in MVP

---

## Критерии приёмки

### Онбординг
- [ ] На первом запуске показываются 4 экрана в порядке: House Exterior → Father's Room → Sale Notification → Exit to Space (идентифицируются по уникальному фоновому спрайту каждого экрана)
- [ ] Текст появляется постепенно; тап ускоряет его до конца; второй тап переходит к следующему экрану
- [ ] Кнопка Skip видна на всех 4 экранах; нажатие переводит на Character Creation
- [ ] На Screen 3 отображается случайная сумма в диапазоне 800 000–2 000 000 KK
- [ ] Кнопка "Пора двигаться дальше" появляется только после завершения текста Screen 4
- [ ] Персонаж показан силуэтом без лица/пола на всех 4 экранах

### Character Creation
- [ ] Gender selector: нет пола по умолчанию; Confirm неактивен до выбора
- [ ] Name field: принимает 2–20 символов после trim; меньше 2 — Confirm неактивен
- [ ] Name field: все пробелы → trim → пусто → Confirm неактивен
- [ ] Name field: 21-й символ не принимается (hard cap)
- [ ] Name field: emoji не принимаются (блокируются на уровне ввода)
- [ ] Тап по неактивному Confirm → показывается подсказка "Выбери пол и введи имя (2–20 символов)"
- [ ] После подтверждения: PlayerData содержит name (trimmed), gender, balance
- [ ] Переход на Ship Market после Confirm

### Skip
- [ ] Skip с любого экрана → Character Creation; сумма показана на экране создания персонажа
- [ ] Сумма при Skip: значение в диапазоне 800 000–2 000 000 KK

### Повторный запуск
- [ ] Второй запуск при наличии валидного PlayerData → онбординг не показывается, переход на Ship Market
- [ ] SaveManager read failure → онбординг показывается как при первом запуске
- [ ] Закрытие приложения в середине Character Creation → следующий запуск начинается с Character Creation, баланс перегенерируется

---

## Edge Cases

| Ситуация | Поведение |
|---|---|
| PlayerData существует, но gender/name отсутствуют | Показать только Character Creation (онбординг пропускается) |
| Приложение закрыто в середине онбординга | При следующем запуске: онбординг с Screen 1, баланс перегенерируется |
| Приложение закрыто в середине Character Creation | При следующем запуске: Character Creation с начала, баланс перегенерируется |
| Только пробелы в поле имени | Trim → пусто → Confirm неактивен |
| Вставка emoji в поле имени | Вставка блокируется; поле принимает только допустимые символы |
| SaveManager read failure (приватный режим, квота) | Трактуется как отсутствие сохранения → показывается онбординг |

---

## Ограничения

- Арт для 4 экранов создаётся отдельно; placeholder-спрайты допустимы для разработки
- Язык текстов: русский (English локализация — отдельная фича)
- Онбординг работает без Yandex SDK (SDK инициализируется в Boot до онбординга)
- Нет сохранения прогресса внутри онбординга — только финальный коммит при "Поехали"

---

## Риски

| Риск | Вероятность | Митигация |
|---|---|---|
| Арт для 4 кадров не готов к старту разработки | Высокая | Placeholder (цветные прямоугольники + текст) для разработки |
| Медленная анимация текста раздражает игрока | Средняя | Tap-to-complete + Skip решают |

---

## Технические решения

- Онбординг реализуется как отдельная сцена `Onboarding.scene` в Cocos Creator
- Character Creation — отдельная сцена `CharacterCreation.scene`
- Стартовый баланс: `Math.floor(Math.random() * (2_000_000 - 800_000 + 1)) + 800_000`
- Состояние онбординга (пройден/не пройден) хранится в SaveManager
- Переходы между экранами онбординга — через компонент внутри сцены (не смена сцен Cocos)

---

## Тестирование

**Unit тесты:**
- Функция генерации стартового баланса: результат всегда в диапазоне [800 000, 2 000 000] — 1000 прогонов
- Валидация имени: все граничные случаи (пустое, 1 символ, 2 символа, 20 символов, 21 символ, только пробелы, emoji, спецсимволы, trim)

**Интеграционные тесты:** не делаем в MVP — flow изолирован, SaveManager покрыт unit-тестами.

**Manual тесты:**
- Визуальная анимация текста, переходы между экранами, Skip, выбор пола/имени, финальный переход
- E2E тест Cocos-сцен не автоматизируется в MVP (нет headless Cocos runner в CI); покрывается ручным тестированием по чеклисту "Как проверить"

---

## Как проверить

### Агент проверяет (автотесты)
- Стартовый баланс в диапазоне [800 000, 2 000 000] — 1000 прогонов
- Валидация имени: все граничные случаи из таблицы Edge Cases

### Пользователь проверяет (вручную)
- Первый запуск → 4 кадра онбординга в правильном порядке
- Screen 3: случайная сумма в формате "X XXX XXX KK"
- Screen 4: кнопка появляется только после завершения текста
- Skip с Screen 2 → Character Creation, сумма отображается
- Confirm недоступен без пола / при имени < 2 символов
- Тап по неактивному Confirm → подсказка видна
- После подтверждения → Ship Market
- Второй запуск → онбординг не показывается

---

## Out of Scope

- Voice acting
- Animated backgrounds or parallax
- More character customization (appearance, callsign)
- Language switching (separate feature)
- Tutorial hints during onboarding
- Replay onboarding from settings
