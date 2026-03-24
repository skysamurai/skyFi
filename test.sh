#!/bin/bash
echo "=== Тестирование создания фичи ==="

# Создаём тестовую папку
cd /tmp
rm -rf test-project
mkdir test-project
cd test-project

# Копируем фреймворк
cp -r ~/aid-projects-ai-dev/ai-dev-framework/* .
rm -rf .git

# Создаём тестовый user-spec
mkdir -p work/test-feature
cat > work/test-feature/user-spec.md << 'USERSPEC'
# User Spec: Test Feature

## Цель
Проверить работу фреймворка

## Требования
- Возможность запуска тестового скрапинга
- Использование Apify-скиллов

## Acceptance Criteria
- [ ] Тестовый Actor запускается
- [ ] Данные успешно собираются
USERSPEC

echo "✅ Тестовый user-spec создан"

# Проверяем, что файлы команд существуют
echo "Проверка команд:"
for cmd in init-project new-user-spec new-tech-spec do-task done; do
    if [ -f "commands/$cmd.md" ]; then
        echo "✅ commands/$cmd.md найден"
    else
        echo "❌ commands/$cmd.md отсутствует"
    fi
done

echo ""
echo "Проверка агентов:"
for agent in code-reviewer security-auditor skeptic completeness-validator; do
    if [ -f "agents/$agent.md" ]; then
        echo "✅ agents/$agent.md найден"
    else
        echo "❌ agents/$agent.md отсутствует"
    fi
done

echo ""
echo "✅ Тестовая структура создана успешно"

