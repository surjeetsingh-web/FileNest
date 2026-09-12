@echo off
setlocal
cd /d "%~dp0"

echo ==========================================
echo FileNest MERN Setup
 echo ==========================================

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or not in PATH.
  echo Install Node.js 20+ and run this file again.
  pause
  exit /b 1
)

where mongosh >nul 2>nul
if errorlevel 1 (
  echo WARNING: mongosh was not found in PATH.
  echo MongoDB may still be installed as a Windows service.
)

sc query MongoDB >nul 2>nul
if not errorlevel 1 (
  sc query MongoDB | findstr /I "RUNNING" >nul
  if errorlevel 1 (
    echo Starting MongoDB Windows service...
    net start MongoDB >nul 2>nul
  )
)

if not exist .env (
  copy .env.example .env >nul
  echo Created .env from .env.example
)

echo Installing npm dependencies...
call npm install
if errorlevel 1 goto fail

echo Seeding admin account...
call npm run db:seed
if errorlevel 1 goto fail

echo.
echo Setup complete.
echo Run start.bat to launch FileNest.
pause
exit /b 0

:fail
echo.
echo SETUP FAILED. Read the error above.
pause
exit /b 1
