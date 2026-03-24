cd ~/aid-projects-ai-dev/ya-game-SectorOfDeath

mkdir -p skills/python

cat > skills/python/python-env-manager.md << 'EOF'
---
name: python-env-manager
description: Automatically manage Python virtual environments when needed
---

# Python Environment Manager

This skill automatically manages Python virtual environments for projects.

## When to use

- When a project has Python dependencies
- When running Python scripts
- When testing Python code

## How it works

1. **Check if venv is needed:**
   - Look for `requirements.txt`, `pyproject.toml`, or `setup.py`
   - Look for Python files in the project

2. **Create venv if needed:**
   - Run `python3 -m venv venv`
   - Activate and install dependencies

3. **Add to .gitignore automatically:**
   - Ensure `venv/` is in `.gitignore`

4. **Use in commands:**
   - All Python commands automatically use the venv
   - Never push venv to git

## Usage

This skill is automatically invoked when:
- A command needs Python
- The project has Python dependencies
- User asks to run Python code

## Environment variables

- `PYTHON_VENV_PATH`: Path to virtual environment (default: `venv`)
- `AUTO_VENV`: Enable/disable auto venv (default: `true`)

## Commands that use this skill

- `/write-code` - Automatically sets up venv for Python code
- `/do-task` - Uses venv for Python tasks
- `/new-tech-spec` - Checks Python dependencies

## Implementation

This skill uses two scripts:
- `.claude/scripts/check_venv_needed.py` - Detects if venv is needed
- `.claude/scripts/setup_venv.sh` - Creates and configures venv

## Configuration

Settings are stored in `.claude/settings.json`:

```json
{
  "python": {
    "auto_venv": true,
    "venv_path": "venv",
    "check_script": ".claude/scripts/check_venv_needed.py",
    "setup_script": ".claude/scripts/setup_venv.sh"
  }
}
