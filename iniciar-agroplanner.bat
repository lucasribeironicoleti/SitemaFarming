@echo off
cd /d "%~dp0"
echo Iniciando FS22 AgroPlanner...
echo.
set PORT=3333
node --no-warnings server.js
pause
