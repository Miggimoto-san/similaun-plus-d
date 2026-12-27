# Builds dist\Similaun-Plus-D-Setup.exe with the compiler that comes with Windows.
$root = Split-Path $PSScriptRoot
$net = "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319"
New-Item -ItemType Directory -Force "$root\dist" | Out-Null
# Only the pen name may ever be shown.
if (-not (Select-String -Path "$root\src\About-the-author.txt" -Pattern '^Name: Miggimoto-san\s*$' -Quiet)) { throw 'About-the-author.txt must say: Name: Miggimoto-san' }
$res = Get-ChildItem "$root\src" | ForEach-Object { "/resource:$($_.FullName),src/$($_.Name)" }
& "$net\csc.exe" /nologo /target:winexe /platform:x64 /optimize+ /codepage:65001 "/out:$root\dist\Similaun-Plus-D-Setup.exe" "/win32icon:$root\src\similaun.ico" $res `
  "/resource:$root\LICENSE,LICENSE" "/resource:$root\THIRD-PARTY.md,THIRD-PARTY.md" `
  /r:System.Windows.Forms.dll /r:System.Drawing.dll /r:System.IO.Compression.dll /r:System.IO.Compression.FileSystem.dll "$PSScriptRoot\Setup.cs"
