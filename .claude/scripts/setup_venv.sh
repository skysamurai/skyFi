#!/bin/bash
# Автоматическая настройка виртуального окружения Python

# Проверяем, нужно ли виртуальное окружение
if [ ! -f "requirements.txt" ] && [ ! -f "pyproject.toml" ] && [ ! -d "scripts" ]; then
    # Нет Python-зависимостей, venv не нужен
    exit 0
fi

# Проверяем, существует ли venv
if [ ! -d "venv" ]; then
    echo "🔧 Creating Python virtual environment..."
    python3 -m venv venv
    source venv/bin/activate
    
    # Устанавливаем зависимости
    if [ -f "requirements.txt" ]; then
        echo "📦 Installing dependencies from requirements.txt..."
        pip install -r requirements.txt
    fi
    
    if [ -f "pyproject.toml" ]; then
        echo "📦 Installing dependencies from pyproject.toml..."
        pip install -e .
    fi
    
    echo "✅ Virtual environment created"
else
    echo "✅ Virtual environment already exists"
fi
