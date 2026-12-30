@echo off
cd /d "%~dp0"
echo Keep this window open (you can minimise it). Close it to stop IchinoseLoki.
start "" /min cmd /c "timeout /t 3 >nul & start msedge --app=http://127.0.0.1:18888/"
vcclient-server.exe --web-dir web
pause
