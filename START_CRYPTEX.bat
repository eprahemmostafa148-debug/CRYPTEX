@echo off
set "ROOT=%~dp0"

if not exist "%ROOT%backend\venv\Scripts\python.exe" (
    echo Creating Python environment...
    python -m venv "%ROOT%backend\venv"
)

echo Installing required packages...
"%ROOT%backend\venv\Scripts\python.exe" -m pip install -r "%ROOT%backend\requirements.txt"

start "CRYPTEX Backend" cmd /k "cd /d "%ROOT%" && "%ROOT%backend\venv\Scripts\python.exe" -m uvicorn main:app --reload --app-dir backend"

start "CRYPTEX Frontend" cmd /k "cd /d "%ROOT%frontend" && python -m http.server 5500"

timeout /t 4 >nul
start http://127.0.0.1:5500/index.html
