@ECHO OFF
ECHO ============================================
ECHO   GUARA SIX - Automotive 3D Engine
ECHO   Setup e Deploy Local
ECHO ============================================
ECHO.

ECHO [1/2] Instalando dependencias...
npm install
IF ERRORLEVEL 1 (
  ECHO ERRO: Falha na instalacao. Verifique se o Node.js esta instalado.
  PAUSE
  EXIT /B 1
)

ECHO.
ECHO [2/2] Iniciando servidor de desenvolvimento...
ECHO.
ECHO Acesse: http://localhost:5173
ECHO.
npm run dev
