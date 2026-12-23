@echo off
cd /d "%~dp0"
if not exist node_modules\.bin\vite.cmd (
  call npm ci || goto failed
)
call npm run build || goto failed
node src/server/start.ts --open
if errorlevel 1 goto failed
exit /b
:failed
echo Deutsch could not start. Check the message above.
pause
exit /b 1
