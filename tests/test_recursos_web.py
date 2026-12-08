"""Pruebas del verificador reutilizable de recursos HTML/CSS locales."""
import tempfile
import unittest
from pathlib import Path

from tests.recursos_web import enlaces_locales_rotos


class RecursosWebTest(unittest.TestCase):
    def test_resuelve_urls_relativas_y_desde_raiz_incluido_css(self):
        """Resuelve rutas relativas a la página y absolutas desde raíz HTTP, también en CSS."""
        with tempfile.TemporaryDirectory() as temporal:
            raiz = Path(temporal)
            pagina = raiz / "bloques" / "bloque3" / "alumno" / "index.html"
            pagina.parent.mkdir(parents=True)
            (raiz / "assets" / "css").mkdir(parents=True)
            (raiz / "assets" / "img").mkdir()
            (raiz / "bloques" / "bloque3" / "alumno" / "app.js").write_text("", encoding="utf-8")
            (raiz / "assets" / "img" / "icon.svg").write_text("<svg/>", encoding="utf-8")
            (raiz / "assets" / "css" / "site.css").write_text(
                "body { background-image: url('../img/icon.svg'); }", encoding="utf-8")
            pagina.write_text(
                '<link rel="stylesheet" href="/assets/css/site.css">'
                '<script src="app.js"></script>', encoding="utf-8")
            self.assertEqual([], enlaces_locales_rotos(raiz, [pagina]))

    def test_detecta_href_src_script_y_dependencia_css_inexistentes(self):
        """Falla ante recursos locales ausentes incluso cuando se referencian desde CSS."""
        with tempfile.TemporaryDirectory() as temporal:
            raiz = Path(temporal)
            pagina = raiz / "bloques" / "bloque4" / "index.html"
            pagina.parent.mkdir(parents=True)
            (raiz / "assets" / "css").mkdir(parents=True)
            (raiz / "assets" / "css" / "site.css").write_text(
                "@font-face { src: url('/assets/fonts/missing.woff2'); }", encoding="utf-8")
            pagina.write_text(
                '<link rel="stylesheet" href="/assets/css/site.css">'
                '<script src="/bloques/bloque4/missing.js"></script>'
                '<img src="/assets/img/missing.svg">', encoding="utf-8")
            rotos = enlaces_locales_rotos(raiz, [pagina])
            self.assertEqual(3, len(rotos), "Debe detectar script, imagen y URL CSS inexistentes")
            self.assertTrue(any("missing.js" in r for r in rotos))
            self.assertTrue(any("missing.svg" in r for r in rotos))
            self.assertTrue(any("missing.woff2" in r for r in rotos))

    def test_rechaza_recursos_que_salen_de_la_raiz_http(self):
        """Detecta rutas relativas que escapan del árbol que sirve el sitio."""
        with tempfile.TemporaryDirectory() as temporal:
            raiz = Path(temporal) / "sitio"
            pagina = raiz / "bloques" / "bloque5" / "index.html"
            pagina.parent.mkdir(parents=True)
            (Path(temporal) / "fuera.html").write_text("fuera", encoding="utf-8")
            pagina.write_text('<a href="../../../fuera.html">salida</a>', encoding="utf-8")
            rotos = enlaces_locales_rotos(raiz, [pagina])
            self.assertEqual(1, len(rotos))
            self.assertIn("sale de la raíz servida", rotos[0])


if __name__ == "__main__":
    unittest.main()
