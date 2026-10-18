#!/usr/bin/env pwsh
<#
.SYNOPSIS
    Starts both the Django backend and ML FastAPI service for local development.

.DESCRIPTION
    1. Loads backend/.env into the current shell session
    2. Starts the ML service (FastAPI) on port 8001 in a new window
    3. Starts the Django backend on port 8000 in the current window

.USAGE
    From the project root:
        .\start-dev.ps1
#>

$ProjectRoot = $PSScriptRoot

# ── Load backend/.env ──────────────────────────────────────────────────────
$EnvFile = Join-Path $ProjectRoot "backend\.env"
if (Test-Path $EnvFile) {
    Get-Content $EnvFile | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]*?)\s*=\s*(.*)\s*$') {
            [System.Environment]::SetEnvironmentVariable($Matches[1].Trim(), $Matches[2].Trim(), "Process")
            Write-Host "  ENV  $($Matches[1].Trim())" -ForegroundColor DarkGray
        }
    }
    Write-Host "[✓] Loaded $EnvFile" -ForegroundColor Green
} else {
    Write-Warning ".env not found at $EnvFile"
}

# ── Start ML Service (FastAPI on port 8001) ────────────────────────────────
$MlDir = Join-Path $ProjectRoot "ml-service"
$MlVenv = Join-Path $MlDir ".venv\Scripts\python.exe"

if (-not (Test-Path $MlVenv)) {
    Write-Host "[ML] Creating virtual environment…" -ForegroundColor Yellow
    & "C:\Users\Yashas\AppData\Local\Programs\Python\Python313\python.exe" -m venv (Join-Path $MlDir ".venv")
    & (Join-Path $MlDir ".venv\Scripts\pip.exe") install -r (Join-Path $MlDir "requirements.txt") -q
}

Write-Host "[ML] Starting NegiluAI ML Service on http://127.0.0.1:8001 …" -ForegroundColor Cyan
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "cd '$MlDir'; .\.venv\Scripts\uvicorn.exe main:app --host 127.0.0.1 --port 8001 --reload"
) -WindowStyle Normal

Start-Sleep -Seconds 3

# ── Start Django Backend (port 8000) ───────────────────────────────────────
$BackendDir = Join-Path $ProjectRoot "backend"
$BackendVenv = Join-Path $BackendDir ".venv\Scripts\python.exe"

Write-Host "[Django] Starting backend on http://127.0.0.1:8000 …" -ForegroundColor Cyan
Set-Location $BackendDir
& $BackendVenv manage.py runserver 8000
