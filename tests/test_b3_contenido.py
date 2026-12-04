"""Pruebas de contenido del Bloque 3 (Puesta en marcha supervisada).
Solo biblioteca estándar; heredan de unittest.TestCase.
Cada prueba explica en su docstring qué comprueba y FALLA si no encuentra
el archivo o el dato; sin skip.
"""
import json
import os
import re
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
B3 = RAIZ / "bloques" / "bloque3"
DATA = B3 / "data"


class JSONValidoTest(unittest.TestCase):
    """Comprueba que los archivos JSON del Bloque 3 sean válidos y el .js sea idéntico."""

    def test_json_bloque3_valido(self):
        """JSON válido en bloque3.json y bloque3.js coherente."""
        json_path = DATA / "bloque3.json"
        js_path = DATA / "bloque3.js"
        self.assertTrue(json_path.exists(),
                        "No encontrado: " + str(json_path))
        with open(json_path, "r", encoding="utf-8") as f:
            json.load(f)
        with open(js_path, "r", encoding="utf-8") as f:
            contenido = f.read()
        self.assertTrue(contenido.startswith("window.EDUSDK_BLOQUE = "),
                        "El .js debe empezar con 'window.EDUSDK_BLOQUE = '")
        self.assertTrue(contenido.endswith(";"),
                        "El .js debe terminar con ';'")
        json_text = contenido[len("window.EDUSDK_BLOQUE = "):-1]
        with open(json_path, "r", encoding="utf-8") as f:
            json_original = json.load(f)
        # Comparar estructuralmente (cargar ambos y comparar objetos)
        json_reparsed = json.loads(json_text)
        self.assertEqual(json_reparsed, json_original,
                         "El contenido entre window.EDUSDK_BLOQUE = y ; debe ser idéntico al JSON estructuralmente")


class SinTextosProhibidosTest(unittest.TestCase):
    """Comprueba que no haya textos prohibidos en bloques/bloque3/ (regla 3)."""

    def test_sin_textos_prohibidos(self):
        """Ningún texto prohibido (regla 3) en bloques/bloque3/."""
        prohibidos = [
            "Contenido provisional",
            "PENDIENTE: definir",
            "Sustituir por datos validados",
            "lorem",
            "recurso de muestra",
        ]
        for raiz, _, archivos in os.walk(B3):
            for arch in archivos:
                ruta_completa = os.path.join(raiz, arch)
                if ruta_completa.endswith((".json", ".js")):
                    continue
                with open(ruta_completa, "r", encoding="utf-8") as f:
                    texto = f.read()
                for patron in prohibidos:
                    if patron.lower() in texto.lower():
                        self.fail(
                            f"Texto prohibido encontrado en {ruta_completa}: '{patron}'"
                        )


PROHIBIDOS_REGLA3 = ("Contenido provisional", "PENDIENTE: definir", "Sustituir por datos validados", "lorem", "recurso de muestra")
# Claves de validación docente: aíslan dudas reales de la ingeniería y pueden citar su texto («pendiente de confirmación»…).
CLAVES_VALIDACION = ("pendientes_validacion",)


def textos_prohibidos_en_datos(valor, ruta="$"):
    """Lista de (ruta, patrón) con textos prohibidos (regla 3) en los VALORES de un JSON. No se revisan los nombres de las
    claves; se exceptúa la lista ``pendientes_validacion`` y el ``motivo`` de un elemento con ``requiere_validacion: true``."""
    hallazgos = []
    if isinstance(valor, dict):
        for clave, sub in valor.items():
            if clave in CLAVES_VALIDACION or (clave == "motivo" and valor.get("requiere_validacion") is True):
                continue
            hallazgos += textos_prohibidos_en_datos(sub, f"{ruta}.{clave}")
    elif isinstance(valor, list):
        for i, sub in enumerate(valor):
            hallazgos += textos_prohibidos_en_datos(sub, f"{ruta}[{i}]")
    elif isinstance(valor, str):
        hallazgos += [(ruta, p) for p in PROHIBIDOS_REGLA3 if p.lower() in valor.lower()]
    return hallazgos


class SinTextosProhibidosEnDatosTest(unittest.TestCase):
    """Comprueba la regla 3 también en los datos del bloque (JSON y su .js), donde vive el contenido."""

    def test_detector_encuentra_relleno_y_respeta_la_validacion_docente(self):
        """El detector señala un relleno real y no señala las dudas aisladas para validación docente."""
        self.assertEqual(textos_prohibidos_en_datos({"slides": [{"titulo": "Contenido provisional"}]}),
                         [("$.slides[0].titulo", "Contenido provisional")])
        self.assertEqual(textos_prohibidos_en_datos({"pendientes_validacion": ["PENDIENTE: definir el descanso"],
                                                     "x": {"requiere_validacion": True, "motivo": "PENDIENTE: definir"}}), [])
        self.assertTrue(textos_prohibidos_en_datos({"x": {"requiere_validacion": False, "motivo": "lorem"}}))

    def test_sin_textos_prohibidos_en_los_datos(self):
        """Ningún texto prohibido en bloque3.json, seleccion-pedagogica.json ni en el objeto de bloque3.js."""
        for nombre in ("bloque3.json", "seleccion-pedagogica.json", "bloque3.js"):
            ruta = DATA / nombre
            self.assertTrue(ruta.exists(), "No encontrado: " + str(ruta))
            texto = ruta.read_text(encoding="utf-8")
            if nombre.endswith(".js"):
                texto = texto[texto.index("{"):texto.rindex("}") + 1]
            self.assertEqual(textos_prohibidos_en_datos(json.loads(texto)), [], nombre)


class CodosRATest(unittest.TestCase):
    """Comprueba que cada código RA de la ingeniería esté en resultados_aprendizaje."""

    def test_codigos_ra_estan_en_resultados(self):
        """Cada código RA que aparece en la ingeniería está en resultados_aprendizaje."""
        codigos_esperados = {"RA3.1", "RA3.2", "RA3.3", "RA3.4", "RA3.5"}
        with open(DATA / "bloque3.json", "r", encoding="utf-8") as f:
            datos = json.load(f)
        ra_en_datos = {item["codigo"] for item in datos.get("resultados_aprendizaje", [])}
        faltantes = codigos_esperados - ra_en_datos
        self.assertEqual(
            faltantes,
            set(),
            f"Faltan códigos RA en resultados_aprendizaje: {faltantes}",
        )


class SlidesTest(unittest.TestCase):
    """Comprueba que haya al menos 6 slides con los campos requeridos."""

    def test_slides_suficientes_y_completos(self):
        """≥ 6 slides con los cinco campos no vacíos y fuente que empieza por 'Ingeniería Bloque 3 §'."""
        with open(DATA / "bloque3.json", "r", encoding="utf-8") as f:
            datos = json.load(f)
        slides = datos.get("slides", [])
        self.assertGreaterEqual(
            len(slides),
            6,
            f"Se esperan al menos 6 slides, hallaron {len(slides)}",
        )
        for i, slide in enumerate(slides):
            with self.subTest(slide=i):
                self.assertIn("titulo", slide, f"Slide {i} falta 'titulo'")
                self.assertIn("objetivo", slide, f"Slide {i} falta 'objetivo'")
                self.assertIn("guion", slide, f"Slide {i} falta 'guion'")
                self.assertIn("pregunta", slide, f"Slide {i} falta 'pregunta'")
                self.assertIn("fuente", slide, f"Slide {i} falta 'fuente'")
                self.assertTrue(
                    slide["titulo"].strip(),
                    f"Slide {i} titulo vacío",
                )
                self.assertTrue(
                    slide["objetivo"].strip(),
                    f"Slide {i} objetivo vacío",
                )
                self.assertTrue(
                    slide["guion"].strip(),
                    f"Slide {i} guion vacío",
                )
                self.assertTrue(
                    slide["pregunta"].strip(),
                    f"Slide {i} pregunta vacía",
                )
                self.assertTrue(
                    slide["fuente"].strip().startswith("Ingeniería Bloque 3 §"),
                    f"Slide {i} fuente no empieza por 'Ingeniería Bloque 3 §': '{slide['fuente']}'",
                )


class DuracionTest(unittest.TestCase):
    """Comprueba que la duración contenga los minutos de la ingeniería."""

    def test_duracion_contiene_minutos_ingenieria(self):
        """La duración contiene los minutos de la ingeniería (420 min / 7,0 h)."""
        with open(DATA / "bloque3.json", "r", encoding="utf-8") as f:
            datos = json.load(f)
        duracion = datos.get("duracion", "")
        self.assertIn(
            "420",
            duracion,
            f"La duración debe contener los 420 minutos de la ingeniería, halló: '{duracion}'",
        )


class PendientesValidacionTest(unittest.TestCase):
    """Comprueba que pendientes_validacion no esté vacío."""

    def test_pendientes_validacion_no_vacio(self):
        """pendientes_validacion no vacío."""
        with open(DATA / "bloque3.json", "r", encoding="utf-8") as f:
            datos = json.load(f)
        pendientes = datos.get("pendientes_validacion", [])
        self.assertGreater(
            len(pendientes),
            0,
            "pendientes_validacion debe tener al menos una entrada",
        )


class ModoOscuroTest(unittest.TestCase):
    """Comprueba que no haya marcas de modo oscuro en bloques/bloque3/."""

    def test_sin_marca_oscuro(self):
        """Ninguna marca de modo oscuro en bloques/bloque3/."""
        oscuro = re.compile(
            r"theme-toggle|data-theme-(toggle|icon|label)|data-theme\s*=\s*[\"']?dark"
            r"|prefers-color-scheme\s*:\s*dark|color-scheme\s*:\s*(light\s+)?dark"
            r"|[Mm]odo oscuro",
            re.I,
        )
        for raiz, _, archivos in os.walk(B3):
            for arch in archivos:
                ruta = os.path.join(raiz, arch)
                if ruta.endswith((".json", ".js")):
                    continue
                with open(ruta, "r", encoding="utf-8", errors="replace") as f:
                    texto = f.read()
                matches = oscuro.findall(texto)
                self.assertEqual(
                    matches,
                    [],
                    f"Modo oscuro encontrado en {ruta}: {matches}",
                )


if __name__ == "__main__":
    unittest.main()