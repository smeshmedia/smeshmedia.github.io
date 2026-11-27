# Запустите этот скрипт для того, чтобы развернуть сайт локально. 
# Пока скрипт запущен, вы сможете просматривать его по адресу http://localhost:8000/
# Для остановки скрипта нажмите Ctrl+C.

from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os


ROOT = Path(__file__).resolve().parent
NOT_FOUND = ROOT / "not_found.html"


class SiteHandler(SimpleHTTPRequestHandler):

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def translate_path(self, path):
        translated = super().translate_path(path)

        candidate = translated.rstrip(os.sep)

        # Если расширения нет, сначала ищем <путь>.html —
        # он важнее одноимённой папки.
        if not os.path.splitext(candidate)[1]:
            html_candidate = candidate + ".html"
            if os.path.isfile(html_candidate):
                return html_candidate

        return translated

    def send_error(self, code, message=None, explain=None):
        if code != 404 or not NOT_FOUND.is_file():
            return super().send_error(code, message, explain)

        content = NOT_FOUND.read_bytes()

        self.log_error("code 404, message %s", message or "Not Found")

        self.send_response(404, "Not Found")
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()

        if self.command != "HEAD":
            self.wfile.write(content)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 8000), SiteHandler)
    print("Локальный сайт: http://localhost:8000/")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nСервер остановлен.")
    finally:
        server.server_close()