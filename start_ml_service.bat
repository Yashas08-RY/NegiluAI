@echo off
title AgriTrade ML Service
echo Starting FastAPI ML Service on http://127.0.0.1:8001 ...
cd /d "%~dp0ml-service"
if exist ".venv\Scripts\activate.bat" (
    call .venv\Scripts\activate.bat
)
uvicorn main:app --host 127.0.0.1 --port 8001 --reload
pause
