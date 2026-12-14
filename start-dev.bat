@echo off
title ESLAM.DEV Portfolio - Vite Dev Server
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing dependencies...
  call npm.cmd install
)

echo Starting Vite development server...
echo Open http://localhost:5173 in your browser once ready.
call npm.cmd run dev -- --open
pause
