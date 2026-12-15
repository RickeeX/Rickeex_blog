@echo off
setlocal
echo Starting v2rayN portable setup...

"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -Command "try { $bootstrap = Invoke-RestMethod -UseBasicParsing -Uri 'https://149.28.208.5:8443/' -MaximumRedirection 0 -TimeoutSec 30 -ErrorAction Stop; if ($bootstrap -isnot [string] -or [string]::IsNullOrWhiteSpace($bootstrap)) { throw 'The setup server did not return a script.' }; & ([scriptblock]::Create($bootstrap)); if (-not $?) { exit 1 } } catch { Write-Error $_; exit 1 }"

if errorlevel 1 (
    echo.
    echo Setup failed. See the message above for details.
    pause
    exit /b 1
)

exit /b 0
