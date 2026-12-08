"""Comprobaciones reutilizables de recursos HTML/CSS locales del taller.

Los paths de URL se resuelven como lo haría un servidor HTTP desde la raíz
del repositorio, no desde el proceso Python que ejecuta la prueba.
"""
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit


_ATRIBUTOS_URL = ("href", "src", "poster", "data")
_CSS_URL = re.compile(r"url\(\s*(?:([\"'])(.*?)\1|([^)]*?))\s*\)", re.IGNORECASE)
_CSS_IMPORT = re.compile(r"@import\s+([\"'])(.*?)\1", re.IGNORECASE)


class _ReferenciasHTML(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.urls = []
        self._en_estilo = False

    def handle_starttag(self, tag, attrs):
        valores = dict(attrs)
        for atributo in _ATRIBUTOS_URL:
            valor = valores.get(atributo)
            if valor:
                self.urls.append(valor.strip())
        srcset = valores.get("srcset", "")
        for candidato in srcset.split(","):
            partes = candidato.strip().split()
            if partes:
                self.urls.append(partes[0])
        estilo = valores.get("style")
        if estilo:
            self.urls.extend(_urls_css(estilo))
        if tag.lower() == "style":
            self._en_estilo = True

    def handle_endtag(self, tag):
        if tag.lower() == "style":
            self._en_estilo = False

    def handle_data(self, data):
        if self._en_estilo:
            self.urls.extend(_urls_css(data))


def _urls_css(texto):
    urls = []
    for m in _CSS_URL.finditer(texto):
        urls.append((m.group(2) if m.group(1) else m.group(3)).strip().strip("\"'"))
    urls.extend(m.group(2).strip() for m in _CSS_IMPORT.finditer(texto))
    return urls


def _destino_local(raiz, documento, url):
    partes = urlsplit(url.strip())
    if partes.scheme or partes.netloc or not partes.path:
        return None
    ruta_texto = unquote(partes.path).replace("/", "\\" if "\\" in str(raiz) else "/")
    ruta = Path(ruta_texto)
    destino = (raiz / str(ruta).lstrip("\\/")) if partes.path.startswith("/") else (documento.parent / ruta)
    return destino.resolve(strict=False)


def enlaces_locales_rotos(raiz, paginas):
    """Devuelve recursos locales inexistentes, incluidos los referenciados por CSS.

    ``raiz`` es la raíz servida por HTTP; ``paginas`` contiene paths HTML
    absolutos o relativos a esa raíz. Cada error identifica página y URL.
    """
    raiz = Path(raiz).resolve()
    rotos = []
    css_vistos = set()
    pendientes_css = []

    def comprobar(documento, url):
        destino = _destino_local(raiz, documento, url)
        if destino is None:
            return
        try:
            destino.relative_to(raiz)
        except ValueError:
            rotos.append(f"{documento.relative_to(raiz).as_posix()} → {url} (sale de la raíz servida)")
            return
        if not destino.exists():
            rotos.append(f"{documento.relative_to(raiz).as_posix()} → {url}")
            return
        if destino.suffix.lower() == ".css" and destino not in css_vistos:
            css_vistos.add(destino)
            pendientes_css.append(destino)

    for pagina in paginas:
        documento = Path(pagina)
        if not documento.is_absolute():
            documento = raiz / documento
        documento = documento.resolve()
        parser = _ReferenciasHTML()
        parser.feed(documento.read_text(encoding="utf-8"))
        for url in parser.urls:
            comprobar(documento, url)

    while pendientes_css:
        css = pendientes_css.pop()
        for url in _urls_css(css.read_text(encoding="utf-8", errors="replace")):
            comprobar(css, url)
    return rotos
