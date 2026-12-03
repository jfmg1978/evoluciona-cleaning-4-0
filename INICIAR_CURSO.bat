@echo off
setlocal
cd /d "%~dp0"

where python >nul 2>&1
if errorlevel 1 (
  echo No se encontro Python en PATH.
  pause
  exit /b 1
)

start "Evoluciona Cleaning 4.0 - servidor" /b python -m http.server 8000 --bind 127.0.0.1
timeout /t 1 /nobreak >nul
start "" "http://localhost:8000/inicio.html"

echo Servidor iniciado en http://127.0.0.1:8000/
echo Cierra esta ventana cuando termines la revision.
endlocal
