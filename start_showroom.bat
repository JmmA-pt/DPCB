@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js not found. Open index.html directly in your browser.
  pause
  exit /b 1
)
echo Building TypeScript and starting Board Map at http://127.0.0.1:8080 ...
call npm run start
pause
