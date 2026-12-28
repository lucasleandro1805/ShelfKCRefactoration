#!/bin/bash
# Gera docs/correspondencia-v2-novo.md a partir de js/correspondencia.js (precisa de tools/serve.py na porta 8765).
cd "$(dirname "$0")/.." || exit 1
CH=$(ls -d ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1)
mkdir -p docs
timeout 60 "$CH" --headless --no-sandbox --disable-gpu --dump-dom "http://localhost:8765/tools/correspondencia.html?r=$RANDOM" 2>/dev/null \
  | python3 -c 'import sys,re,html; m=re.search(r"<pre id=\"out\">(.*?)</pre>", sys.stdin.read(), re.S); sys.exit("SEM RESULTADO") if not m else open("docs/correspondencia-v2-novo.md","w",encoding="utf-8").write(html.unescape(m.group(1)))'
echo "docs/correspondencia-v2-novo.md: $(wc -l < docs/correspondencia-v2-novo.md) linhas"
