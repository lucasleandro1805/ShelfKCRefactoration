#!/bin/bash
# Captura uma tela do protótipo em PNG (412x915) sem navegador aberto.
# Uso: tools/shot.sh <versão v1|v2a|novo> <id> [estado] [saída.png]   (precisa de tools/serve.py na porta 8765)
CH=$(ls -d ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1)
OUT=${4:-/tmp/shot-$1-$2-${3:-conteudo}.png}
timeout 60 "$CH" --headless --no-sandbox --hide-scrollbars --virtual-time-budget=3000 --window-size=412,915 --screenshot="$OUT" \
  "http://localhost:8765/app.html?x=$RANDOM#ver=$1&screen=$2&state=${3:-conteudo}&theme=light&brand=pricefy&printer=ok" >/dev/null 2>&1
echo "$OUT"
