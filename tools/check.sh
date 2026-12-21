#!/bin/bash
# Conferência do protótipo sem navegador aberto.
# Uso: tools/check.sh [ids separados por vírgula]  (precisa de tools/serve.py rodando na porta 8765)
CH=$(ls -d ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1)
timeout 60 "$CH" --headless --no-sandbox --disable-gpu --dump-dom "http://localhost:8765/tools/check.html?ids=$1&r=$RANDOM" 2>/dev/null \
  | python3 -c 'import sys,re,html,json; m=re.search(r"<pre id=\"out\">(.*?)</pre>", sys.stdin.read(), re.S); print(html.unescape(m.group(1)) if m else "SEM RESULTADO (erro de carga: verifique a sintaxe dos arquivos)")'
