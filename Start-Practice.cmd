@echo off
cd /d "%~dp0"
node poc/server.mjs --open
if errorlevel 1 pause
