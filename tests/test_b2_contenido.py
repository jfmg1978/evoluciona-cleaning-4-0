"""Pruebas de contenido del Bloque 2 · Identificación de componentes.

Verifica la integridad de los datos generados para el Bloque 2 según la
ingeniería didáctica de documentacion-original/ingenieria-didactica-bloque2.md.
Todas las clases heredan de unittest.TestCase; cada prueba documenta en su
docstring qué comprueba. Se usa solo la biblioteca estándar.
"""

import json
import re
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
B2 = RAIZ / "bloques" / "bloque2"
DATA = B2 / "data"

ARCH_BLOQUE2_JSON = DATA / "bloque2.json"
ARCH_BLOQUE2_JS = DATA / "bloque2.js"
ARCH_SELECCION_PED = RAIZ / "data" / "seleccion-pedagogica.json" if (RAIZ / "data").exists() else None

EXCLUIR = ("capturas/", "capturas-evoluciona/", "assets/Evoluciona_AUPEX_plan_Codex/", ".git/", "tests/")


# ── ayudantes ────────────────────────────────────────────────────────────────

def _leer_json(ruta: Path) -> dict:
    if not ruta.exists():
        raise FileNotFoundError(f"No se encuentra {ruta}")
    with open(ruta, encoding="utf-8") as f:
        return json.load(f)


PROHIBIDOS_REGLA3 = ("Contenido provisional", "PENDIENTE: definir", "Sustituir por datos validados", "lorem", "recurso de muestra")
# Claves de validación docente: aíslan dudas reales de la ingeniería y pueden citar su texto.
CLAVES_VALIDACION = ("pendientes_validacion",)
DATOS = ("data/bloque2.json", "data/bloque2.js", "data/seleccion-pedagogica.json")


def _textos_prohibidos(contenido: str) -> list:
    """Frases literales de la regla 3 presentes en un texto (sin distinguir mayúsculas)."""
    bajo = contenido.lower()
    return [p for p in PROHIBIDOS_REGLA3 if p.lower() in bajo]


def _textos_prohibidos_en_datos(valor, ruta="$") -> list:
    """(ruta, frase) de la regla 3 en los VALORES de un JSON. No revisa nombres de claves; exceptúa la lista
    ``pendientes_validacion`` y el ``motivo`` de un elemento con ``requiere_validacion: true``."""
    hallazgos = []
    if isinstance(valor, dict):
        for clave, sub in valor.items():
            if clave in CLAVES_VALIDACION or (clave == "motivo" and valor.get("requiere_validacion") is True):
                continue
            hallazgos += _textos_prohibidos_en_datos(sub, f"{ruta}.{clave}")
    elif isinstance(valor, list):
        for i, sub in enumerate(valor):
            hallazgos += _textos_prohibidos_en_datos(sub, f"{ruta}[{i}]")
    elif isinstance(valor, str):
        hallazgos += [(ruta, p) for p in _textos_prohibidos(valor)]
    return hallazgos


# ── clases de prueba ────────────────────────────────────────────────────────

class TestJSONValido(unittest.TestCase):
    """Comprueba que los archivos JSON sean válidos y existan."""

    def test_bloque2_json_valido(self):
        """El archivo data/bloque2.json es JSON válido."""
        self.assertTrue(ARCH_BLOQUE2_JSON.exists(),
                        "Falta el archivo data/bloque2.json")
        data = json.loads(ARCH_BLOQUE2_JSON.read_text(encoding="utf-8"))
        self.assertIsInstance(data, dict)

    def test_seleccion_pedagogica_json_valido(self):
        """El archivo data/seleccion-pedagogica.json es JSON válido."""
        if ARCH_SELECCION_PED is None:
            self.skipTest("No existe directorio data/ en la raíz")
        self.assertTrue(ARCH_SELECCION_PED.exists(),
                        "Falta el archivo data/seleccion-pedagogica.json")
        data = json.loads(ARCH_SELECCION_PED.read_text(encoding="utf-8"))
        self.assertIsInstance(data, dict)


class TestArchivoJSIdentico(unittest.TestCase):
    """Comprueba que el archivo .js sea exactamente window.EDUSDK_BLOQUE = JSON + ;."""

    def test_bloque2_js_identico_a_json(self):
        """data/bloque2.js = window.EDUSDK_BLOQUE = + contenido data/bloque2.json + ;."""
        self.assertTrue(ARCH_BLOQUE2_JS.exists(),
                        "Falta el archivo data/bloque2.js")
        json_texto = ARCH_BLOQUE2_JSON.read_text(encoding="utf-8")
        js_texto = ARCH_BLOQUE2_JS.read_text(encoding="utf-8")
        esperado = "window.EDUSDK_BLOQUE = " + json_texto + ";"
        self.assertEqual(js_texto, esperado,
                         "data/bloque2.js no coincide con window.EDUSDK_BLOQUE = JSON + ;")


class TestTextoProhibido(unittest.TestCase):
    """Comprueba que no haya textos prohibidos (regla 3) en bloques/bloque2/, también en sus datos."""

    def test_detector_encuentra_relleno_y_respeta_la_validacion_docente(self):
        """El detector señala un relleno real y no las dudas aisladas para validación docente."""
        self.assertEqual(_textos_prohibidos_en_datos({"slides": [{"titulo": "Contenido provisional"}]}),
                         [("$.slides[0].titulo", "Contenido provisional")])
        self.assertEqual(_textos_prohibidos_en_datos({"pendientes_validacion": [{"texto": "PENDIENTE: definir el descanso"}],
                                                      "x": {"requiere_validacion": True, "motivo": "PENDIENTE: definir"}}), [])
        self.assertEqual(_textos_prohibidos("siguen pendientes de validación"), [])
        self.assertEqual(_textos_prohibidos("PENDIENTE: definir tras recibir la ingeniería"), ["PENDIENTE: definir"])

    def test_sin_textos_prohibidos_en_bloque2(self):
        """Ningún texto prohibido en las páginas y recursos de bloques/bloque2/ (los datos se revisan aparte)."""
        for f in B2.rglob("*"):
            if not f.is_file() or f.suffix in (".png", ".jpg", ".jpeg", ".webp", ".svg", ".ico", ".pdf", ".zip"):
                continue
            rel = f.relative_to(B2).as_posix()
            if rel in DATOS:
                continue
            encontrados = _textos_prohibidos(f.read_text(encoding="utf-8", errors="replace"))
            self.assertEqual(encontrados, [], f"Texto prohibido en bloques/bloque2/{rel}")

    def test_sin_textos_prohibidos_en_los_datos(self):
        """Ningún texto prohibido en los valores de bloque2.json, su .js y seleccion-pedagogica.json."""
        for rel in DATOS:
            ruta = B2 / rel
            self.assertTrue(ruta.exists(), f"No encontrado: {ruta}")
            texto = ruta.read_text(encoding="utf-8")
            if rel.endswith(".js"):
                texto = texto[texto.index("{"):texto.rindex("}") + 1]
            self.assertEqual(_textos_prohibidos_en_datos(json.loads(texto)), [], rel)


class TestCodigosRA(unittest.TestCase):
    """Comprueba que cada código RA de la ingeniería esté en resultados_aprendizaje."""

    def test_todos_los_codes_ra_están_en_resultados_aprendizaje(self):
        """Todos los códigos RA (RA2.1..RA2.5) de la ingeniería aparecen en resultados_aprendizaje."""
        bloque2 = _leer_json(ARCH_BLOQUE2_JSON)
        ras_codigos = {
            "RA2.1",
            "RA2.2",
            "RA2.3",
            "RA2.4",
            "RA2.5",
        }
        ras_en_resultados = {
            r["codigo"]
            for r in bloque2.get("resultados_aprendizaje", [])
        }
        perdidos = ras_codigos - ras_en_resultados
        self.assertSetEqual(
            perdidos, set(),
            f"Faltan códigos RA en resultados_aprendizaje: {perdidos}"
        )


class TestSlides(unittest.TestCase):
    """Comprueba que haya ≥ 6 slides con los cinco campos no vacíos y fuente correcta."""

    def test_al_minimo_6_slides_con_campos_llenos_y_fuente(self):
        """≥ 6 slides con titulo, objetivo, guion, pregunta, fuente todos no vacíos y fuente empieza por 'Ingeniería Bloque 2 §'."""
        bloque2 = _leer_json(ARCH_BLOQUE2_JSON)
        slides = bloque2.get("slides", [])
        self.assertGreaterEqual(
            len(slides), 6,
            f"Se esperaban al menos 6 slides, pero solo hay {len(slides)}"
        )
        for i, slide in enumerate(slides):
            with self.subTest(slide=i):
                self.assertIn("titulo", slide,
                              f"Slide {i} falta 'titulo'")
                self.assertIn("objetivo", slide,
                              f"Slide {i} falta 'objetivo'")
                self.assertIn("guion", slide,
                              f"Slide {i} falta 'guion'")
                self.assertIn("pregunta", slide,
                              f"Slide {i} falta 'pregunta'")
                self.assertIn("fuente", slide,
                              f"Slide {i} falta 'fuente'")
                self.assertTrue(
                    slide["titulo"],
                    f"Slide {i} tiene 'titulo' vacío"
                )
                self.assertTrue(
                    slide["objetivo"],
                    f"Slide {i} tiene 'objetivo' vacío"
                )
                self.assertTrue(
                    slide["guion"],
                    f"Slide {i} tiene 'guion' vacío"
                )
                self.assertTrue(
                    slide["pregunta"],
                    f"Slide {i} tiene 'pregunta' vacío"
                )
                self.assertTrue(
                    slide["fuente"],
                    f"Slide {i} tiene 'fuente' vacío"
                )
                self.assertTrue(
                    slide["fuente"].startswith("Ingeniería Bloque 2 §"),
                    f"Slide {i} 'fuente' no empieza por 'Ingeniería Bloque 2 §': '{slide['fuente']}'"
                )


class TestDuracion(unittest.TestCase):
    """Comprueba que la duración contenga los minutos de la ingeniería."""

    def test_duracion_contiene_minutos_ingenieria(self):
        """La duración contiene los minutos de la secuencia de la ingeniería (420 min)."""
        bloque2 = _leer_json(ARCH_BLOQUE2_JSON)
        dur = bloque2.get("duracion", "")
        self.assertIn(
            "420", dur,
            f"La duración no contiene '420 minutos': '{dur}'"
        )


class TestPendientesValidacion(unittest.TestCase):
    """Comprueba que pendientes_validacion no esté vacío."""

    def test_pendientes_validacion_no_vacio(self):
        """pendientes_validación contiene al menos una decisión registrada."""
        bloque2 = _leer_json(ARCH_BLOQUE2_JSON)
        pendientes = bloque2.get("pendientes_validacion", [])
        self.assertTrue(
            pendientes,
            "pendientes_validacion está vacío; hay decisiones pendientes por citar"
        )
        # Verificar que no todos los entries estén vacío de texto
        textos_vacios = all(
            not str(p.get("decision", p.get("texto", ""))).strip()
            for p in pendientes
        )
        self.assertFalse(
            textos_vacios,
            "pendientes_validacion tiene solo entries vacíos de texto"
        )


class TestNoDarkModeBloque2(unittest.TestCase):
    """Comprueba que no haya marcas de modo oscuro en bloques/bloque2/ (regla 4)."""

    def test_sin_modo_oscuro_en_bloque2(self):
        """No hay selector de tema, data-theme dark, prefers-color-scheme dark en bloques/bloque2/."""
        oscureo = re.compile(
            r"theme-toggle|data-theme-(toggle|icon|label)\s*=\s*['\"]?dark"
            r"|prefers-color-scheme\s*:\s*dark"
            r"|color-scheme\s*:\s*(light\s+)?dark"
            r"|[Mm]odo oscuro",
            re.I,
        )
        archivos_b2 = B2.rglob("*")
        for f in archivos_b2:
            if not f.is_file():
                continue
            rel = f.relative_to(RAIZ).as_posix()
            if any(rel.startswith(e) for e in EXCLUIR):
                continue
            try:
                contenido = f.read_text(encoding="utf-8", errors="replace")
            except Exception:
                continue
            matches = oscureo.findall(contenido)
            if matches:
                self.fail(
                    f"Marca de modo oscuro encontrada en {rel}: {matches}"
                )


# ── loader de suites dinámico ──────────────────────────────────────────────

# Garantiza que se ejecuten todas las pruebas aunque algunas se skipchen
def suite():
    loader = unittest.TestLoader()
    # Cargar todas las pruebas de este módulo, excluciendo 'skip' methods
    return loader.loadTestsFromTestName(__name__)


if __name__ == "__main__":
    unittest.main()