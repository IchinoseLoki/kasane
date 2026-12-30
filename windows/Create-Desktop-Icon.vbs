Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
f = fso.GetParentFolderName(WScript.ScriptFullName)
Set s = sh.CreateShortcut(sh.SpecialFolders("Desktop") & "\IchinoseLoki.lnk")
s.TargetPath = f & "\IchinoseLoki.vbs"
s.WorkingDirectory = f
s.IconLocation = f & "\IchinoseLoki.ico,0"
s.Save
MsgBox "IchinoseLoki shortcut added to your Desktop."
