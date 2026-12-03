#!/usr/bin/env pwsh
<#
.SYNOPSIS
    Starts the ML FastAPI service, Django backend, and Vite frontend for local development.

.DESCRIPTION
    1. Stops any stale listeners on ports 8001, 8000, and 8443 so restarts succeed cleanly
    2. Loads backend/.env into the current shell session
    3. Starts the ML service (FastAPI) on port 8001 in a new window
    4. Starts the Django backend on port 8000 in a new window and waits until it is listening
    5. Starts the Vite frontend on port 8443 in the current window

.USAGE
    From the project root:
        .\start-dev.ps1
#>

$ProjectRoot = $PSScriptRoot

function Stop-PortListener {
    param([int]$Port)
    $conns = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
    if ($conns) {
        $pids = $conns | Select-Object -ExpandProperty OwningProcess -Unique
        foreach ($procId in $pids) {
            if ($procId -gt 0) {
                Write-Host "[!] Stopping existing process (PID $procId) on port $Port..." -ForegroundColor Yellow
                Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
            }
        }
        Start-Sleep -Milliseconds 500
    }
}

function Wait-ForPort {
    param(
        [string]$HostName = "127.0.0.1",
        [int]$Port,
        [int]$TimeoutSeconds = 20
    )
    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
    while ((Get-Date) -lt $deadline) {
        $client = New-Object System.Net.Sockets.TcpClient
        try {
            $async = $client.BeginConnect($HostName, $Port, $null, $null)
            if ($async.AsyncWaitHandle.WaitOne(300, $false) -and $client.Connected) {
                $client.EndConnect($async)
                return $true
            }
        } catch {
        } finally {
            $client.Dispose()
        }
        Start-Sleep -Milliseconds 300
    }
    return $false
}

# ── Clear stale listeners before (re)starting ──────────────────────────────
Stop-PortListener -Port 8001
Stop-PortListener -Port 8000
Stop-PortListener -Port 8443

# ── Load backend/.env ──────────────────────────────────────────────────────
$EnvFile = Join-Path $ProjectRoot "backend\.env"
if (Test-Path $EnvFile) {
    Get-Content $EnvFile | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]*?)\s*=\s*(.*)\s*$') {
            [System.Environment]::SetEnvironmentVariable($Matches[1].Trim(), $Matches[2].Trim(), "Process")
            Write-Host "  ENV  $($Matches[1].Trim())" -ForegroundColor DarkGray
        }
    }
    Write-Host "[OK] Loaded $EnvFile" -ForegroundColor Green
} else {
    Write-Warning ".env not found at $EnvFile"
}

# ── Start ML Service (FastAPI on port 8001) ────────────────────────────────
$MlDir = Join-Path $ProjectRoot "ml-service"
$MlVenv = Join-Path $MlDir ".venv\Scripts\python.exe"

if (-not (Test-Path $MlVenv)) {
    Write-Host "[ML] Creating virtual environment..." -ForegroundColor Yellow
    python -m venv (Join-Path $MlDir ".venv")
    & (Join-Path $MlDir ".venv\Scripts\pip.exe") install -r (Join-Path $MlDir "requirements.txt") -q
}

Write-Host "[ML] Starting NegiluAI ML Service on http://127.0.0.1:8001 ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$MlDir'; .\.venv\Scripts\uvicorn.exe main:app --host 127.0.0.1 --port 8001 --reload"
) -WindowStyle Normal

# ── Start Django Backend (port 8000) ───────────────────────────────────────
$BackendDir = Join-Path $ProjectRoot "backend"
$BackendVenv = Join-Path $BackendDir ".venv\Scripts\python.exe"
if (-not (Test-Path $BackendVenv)) {
    $BackendVenv = Join-Path $BackendDir "venv\Scripts\python.exe"
}

Write-Host "[Django] Starting backend on http://127.0.0.1:8000 ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$BackendDir'; & '$BackendVenv' manage.py runserver 127.0.0.1:8000"
) -WindowStyle Normal

if (Wait-ForPort -HostName "127.0.0.1" -Port 8000 -TimeoutSeconds 20) {
    Write-Host "[OK] Django backend is listening on http://127.0.0.1:8000" -ForegroundColor Green
} else {
    Write-Warning "Django backend did not respond on port 8000 within 20s; check the Django window."
}

# ── Start Frontend (Vite on port 8443) ─────────────────────────────────────
$FrontendDir = Join-Path $ProjectRoot "frontend"
if (-not (Test-Path (Join-Path $FrontendDir "node_modules"))) {
    Write-Host "[Frontend] Installing npm dependencies..." -ForegroundColor Yellow
    Push-Location $FrontendDir
    npm.cmd install
    Pop-Location
}

Write-Host "[Frontend] Starting Vite dev server on http://localhost:8443 ..." -ForegroundColor Cyan
Set-Location $FrontendDir
npm.cmd run dev
