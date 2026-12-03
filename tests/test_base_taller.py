"""Pruebas de base del taller (supervisor, 03/12/2026). Solo biblioteca estándar; se ejecutan en Windows y en los zombis.

1. Solo modo claro: el modo oscuro se retiró por decisión de la persona; no puede volver (ni selector, ni estilos, ni script).
2. El Bloque 1 se conserva: huella de cada archivo en tests/bloque1.sha256 (finales de línea normalizados).
3. Todos los JSON de datos y recursos son válidos.
4. Ningún enlace local (href/src) de las páginas comunes y del Bloque 1 apunta a un archivo inexistente (los bloques 2-7 los
   comprueba la prueba de cada misión).
"""
import hashlib
import json
import re
import unittest
from pathlib import Path
from urllib.parse import unquote, urlsplit

RAIZ = Path(__file__).resolve().parents[1]
EXCLUIR = ("capturas/", "capturas-evoluciona/", "assets/Evoluciona_AUPEX_plan_Codex/", ".git/", "tests/")
OSCURO = re.compile(r"theme-toggle|data-theme-(toggle|icon|label)|data-theme\s*=\s*[\"']?dark|prefers-color-scheme\s*:\s*dark"
                    r"|color-scheme\s*:\s*(light\s+)?dark|[Mm]odo oscuro|localStorage[^;]*theme", re.I)


def archivos(*sufijos):
    for f in sorted(RAIZ.rglob("*")):
        rel = f.relative_to(RAIZ).as_posix()
        if f.is_file() and f.suffix in sufijos and not any(rel.startswith(e) for e in EXCLUIR):
            yield f, rel


class SoloModoClaroTest(unittest.TestCase):
    def test_no_hay_restos_de_modo_oscuro(self):
        restos = [rel for f, rel in archivos(".html", ".css", ".js") if OSCURO.search(f.read_text(encoding="utf-8", errors="replace"))]
        self.assertEqual(restos, [], "el modo oscuro está retirado: no recuperar selector, estilos ni script")

    def test_no_existe_el_script_del_selector(self):
        self.assertFalse((RAIZ / "assets" / "js" / "theme-toggle.js").exists())


class Bloque1ConservadoTest(unittest.TestCase):
    def test_bloque1_sin_cambios(self):
        esperado = {}
        for linea in (RAIZ / "tests" / "bloque1.sha256").read_text(encoding="utf-8").splitlines():
            h, ruta = linea.split("  ", 1)
            esperado[ruta] = h
        actual = {p.relative_to(RAIZ).as_posix(): hashlib.sha256(p.read_bytes().replace(b"\r\n", b"\n")).hexdigest()
                  for p in (RAIZ / "bloques" / "bloque1").rglob("*") if p.is_file()}
        self.assertEqual(sorted(set(actual) ^ set(esperado)), [], "archivos añadidos o quitados en el Bloque 1")
        self.assertEqual([r for r in esperado if actual.get(r) != esperado[r]], [], "archivos del Bloque 1 modificados")


class DatosValidosTest(unittest.TestCase):
    def test_json_validos(self):
        malos = []
        for f, rel in archivos(".json"):
            try:
                json.loads(f.read_text(encoding="utf-8"))
            except ValueError as exc:
                malos.append(f"{rel}: {exc}")
        self.assertEqual(malos, [])


class EnlacesLocalesTest(unittest.TestCase):
    def test_enlaces_locales_existentes(self):
        rotos = []
        for f, rel in archivos(".html"):
            if re.match(r"bloques/bloque[2-7]/", rel):
                continue  # cada bloque 2-7 lo comprueba su propia misión (enlaces a recursos aún por crear)
            for destino in re.findall(r'(?:href|src)\s*=\s*"([^"]+)"', f.read_text(encoding="utf-8", errors="replace")):
                partes = urlsplit(destino)
                plantilla = any(x in destino for x in ("${", "'+", "+'", "' +", "+ '"))  # rutas construidas por JavaScript
                if partes.scheme or destino.startswith(("#", "mailto:", "data:", "javascript:")) or not partes.path or plantilla:
                    continue
                if not (f.parent / unquote(partes.path)).resolve().exists():
                    rotos.append(f"{rel} -> {destino}")
        self.assertEqual(rotos, [])


if __name__ == "__main__":
    unittest.main()
