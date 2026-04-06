@echo off
setlocal
cd /d "%~dp0"
echo Starting Resume Builder...
echo Please wait 10 seconds for the server to initialize...
start http://localhost:3000/builder
npm run dev
pause
