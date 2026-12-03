@echo off
title AgriTrade Backend
echo Starting Django Backend Server on http://127.0.0.1:8000 ...
cd /d "%~dp0backend"
if exist ".venv\Scripts\activate.bat" (
    call .venv\Scripts\activate.bat
) else (
    call venv\Scripts\activate.bat
)
python manage.py runserver 127.0.0.1:8000
pause
