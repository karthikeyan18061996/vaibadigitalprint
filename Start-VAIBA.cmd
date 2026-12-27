@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is missing. Install Node.js 20.19+ or 22.12+ and try again.
  pause
  exit /b 1
)
if not exist "node_modules\concurrently" goto install
if not exist "frontend\node_modules\vite" goto install
goto start
:install
echo Installing project dependencies...
call npm.cmd run install:all
if errorlevel 1 (
  echo Installation failed. Check your internet connection and try again.
  pause
  exit /b 1
)
:start
echo Starting VAIBA. Keep this window open while using the website.
set "VAIBA_OPEN_BROWSER=1"
call npm.cmd run dev
pause
