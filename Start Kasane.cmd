@echo off
setlocal DisableDelayedExpansion
rem Start a local app window. No driver installation or system setting changes.
set "page=%~dp0index.html"
if not exist "%page%" (
  echo Extract the entire Kasane ZIP first. Keep this file beside index.html.
  pause
  exit /b 1
)
set "uri=file:///%page:\=/%"
for %%B in (
 "%ProgramFiles%\Google\Chrome\Application\chrome.exe"
 "%LocalAppData%\Google\Chrome\Application\chrome.exe"
 "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
 "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
 "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
 "%LocalAppData%\Microsoft\Edge\Application\msedge.exe"
) do if exist "%%~B" (
  start "Kasane" "%%~B" --app="%uri%"
  exit /b
)
start "" "%page%"
