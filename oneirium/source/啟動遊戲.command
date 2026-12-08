#!/bin/zsh
cd "${0:A:h}/dist" || exit 1
python3 - <<'PY'
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import webbrowser
with ThreadingHTTPServer(('127.0.0.1',58713),SimpleHTTPRequestHandler) as server:
    webbrowser.open('http://127.0.0.1:%s'%server.server_port)
    try: server.serve_forever()
    except KeyboardInterrupt: pass
PY
