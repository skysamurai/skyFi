#!/usr/bin/env python3
"""Check if Python virtual environment is needed for this project."""

import sys
from pathlib import Path

def check_venv_needed():
    """Return True if project needs Python virtual environment."""
    
    # Check for Python dependency files
    python_files = [
        "requirements.txt",
        "pyproject.toml",
        "setup.py",
        "setup.cfg",
        "Pipfile",
        "poetry.lock"
    ]
    
    for file in python_files:
        if Path(file).exists():
            return True
    
    # Check for Python source files (excluding venv itself)
    python_source = list(Path(".").glob("**/*.py"))
    if python_source:
        # Exclude files in venv, .git, __pycache__
        python_source = [p for p in python_source 
                        if "venv" not in str(p) 
                        and ".git" not in str(p)
                        and "__pycache__" not in str(p)]
        if python_source:
            return True
    
    return False

if __name__ == "__main__":
    if check_venv_needed():
        print("true")
        sys.exit(0)
    else:
        print("false")
        sys.exit(1)
