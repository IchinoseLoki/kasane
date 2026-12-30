Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
sh.CurrentDirectory = fso.GetParentFolderName(WScript.ScriptFullName)
sh.Run "taskkill /f /im vcclient-server.exe", 0, True
sh.Run "vcclient-server.exe --web-dir web", 0, False
WScript.Sleep 3000

profile = sh.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\IchinoseLokiProfile"
sh.Run "cmd /c start msedge --app=http://127.0.0.1:18888/ --user-data-dir=""" & profile & """ --no-first-run --disable-background-mode", 0, False

' wait until the app window is closed, then stop the engine
Set wmi = GetObject("winmgmts:\\.\root\cimv2")
q = "Select ProcessId From Win32_Process Where Name='msedge.exe' And CommandLine Like '%IchinoseLokiProfile%'"
WScript.Sleep 8000
Do While wmi.ExecQuery(q).Count > 0
  WScript.Sleep 2000
Loop
sh.Run "taskkill /f /im vcclient-server.exe", 0, True
