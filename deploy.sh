#!/bin/bash
echo "============================================"
echo "  GUARA SIX - Automotive 3D Engine"
echo "  Setup e Deploy Local"
echo "============================================"
echo

echo "[1/2] Instalando dependencias..."
npm install
if [ $? -ne 0 ]; then
  echo "ERRO: Falha na instalacao. Verifique se o Node.js esta instalado."
  exit 1
fi

echo
echo "[2/2] Iniciando servidor de desenvolvimento..."
echo
echo "Acesse: http://localhost:5173"
echo
npm run dev
