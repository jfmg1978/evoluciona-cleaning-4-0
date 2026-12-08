"""Pruebas de contenido del Bloque 6 · Comparación de métodos de limpieza.

Comprueba la integridad de los datos del Bloque 6 según la ingeniería didáctica
de documentacion-original/ingenieria-didactica-bloque6.md. Solo biblioteca
estándar. Todas las clases heredan de unittest.TestCase y cada prueba FALLA si
no encuentra el archivo o el dato; no se usa skip.
"""

import json
import re
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
B6 = RAIZ / "bloques" / "bloque6"
DATA = B6 / "data"
JSON_B6 = DATA / "bloque6.json"
JS_B6 = DATA / "bloque6.js"
SELECCION = DATA / "seleccion-pedagogica.json"
INGENIERIA = RAIZ / "documentacion-original" / "ingenieria-didactica-bloque6.md"

PROHIBIDOS_REGLA3 = (
    "Contenido provisional",
    "PENDIENTE: definir",
    "Sustituir por datos validados",
    "lorem",
    "recurso de muestra",
)
CLAVES_VALIDACION = ("pendientes_validacion",)
EXTENSIONES_BINARIAS = (".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".ico", ".pdf", ".zip")

OSCURO = re.compile(
    r"theme-toggle|data-theme-(toggle|icon|label)"
    r"|data-theme\s*=\s*[\"']?dark|prefers-color-scheme\s*:\s*dark"
    r"|color-scheme\s*:\s*(light\s+)?dark|[Mm]odo oscuro|localStorage[^;]*theme",
    re.I,
)


def leer_json(ruta: Path) -> dict:
    """Carga un JSON y falla con un mensaje claro si el archivo no existe o no es válido."""
    if not ruta.exists():
        raise FileNotFoundError(f"No se encuentra {ruta}")
    return json.loads(ruta.read_text(encoding="utf-8"))


def prohibidos_en_texto(texto: str) -> list:
    """Frases literales de la regla 3 presentes en un texto (sin distinguir mayúsculas)."""
    bajo = texto.lower()
    return [p for p in PROHIBIDOS_REGLA3 if p.lower() in bajo]


def prohibidos_en_valores(valor, ruta: str = "$") -> list:
    """(ruta, frase) de la regla 3 en los VALORES de un JSON, exceptuando pendientes_validacion
    y el motivo de un elemento marcado con requiere_validacion=True."""
    hallazgos = []
    if isinstance(valor, dict):
        for clave, sub in valor.items():
            if clave in CLAVES_VALIDACION or (clave == "motivo" and valor.get("requiere_validacion") is True):
                continue
            hallazgos += prohibidos_en_valores(sub, f"{ruta}.{clave}")
    elif isinstance(valor, list):
        for i, sub in enumerate(valor):
            hallazgos += prohibidos_en_valores(sub, f"{ruta}[{i}]")
    elif isinstance(valor, str):
        hallazgos += [(ruta, p) for p in prohibidos_en_texto(valor)]
    return hallazgos


def json_desde_js(texto: str) -> dict:
    """Extrae y carga el objeto JSON contenido entre window.EDUSDK_BLOQUE = y ;."""
    inicio = texto.index("{")
    fin = texto.rindex("}") + 1
    return json.loads(texto[inicio:fin])


class TestJSONValido(unittest.TestCase):
    """Comprueba que los JSON del Bloque 6 existen y son válidos."""

    def test_bloque6_json_valido(self):
        """data/bloque6.json existe, es JSON válido y es un objeto."""
        datos = leer_json(JSON_B6)
        self.assertIsInstance(datos, dict)

    def test_seleccion_pedagogica_json_valido(self):
        """data/seleccion-pedagogica.json existe, es JSON válido y es un objeto."""
        datos = leer_json(SELECCION)
        self.assertIsInstance(datos, dict)


class TestJSIdentico(unittest.TestCase):
    """Comprueba que data/bloque6.js sea exactamente window.EDUSDK_BLOQUE = JSON + ;."""

    def test_js_identico_al_json(self):
        """El .js coincide carácter a carácter con 'window.EDUSDK_BLOQUE = ' + JSON + ';'."""
        self.assertTrue(JSON_B6.exists(), f"Falta {JSON_B6}")
        self.assertTrue(JS_B6.exists(), f"Falta {JS_B6}")
        json_texto = JSON_B6.read_text(encoding="utf-8")
        js_texto = JS_B6.read_text(encoding="utf-8")
        esperado = "window.EDUSDK_BLOQUE = " + json_texto + ";"
        self.assertEqual(js_texto, esperado,
                         "data/bloque6.js no es exactamente window.EDUSDK_BLOQUE = JSON + ;")

    def test_objeto_js_es_el_mismo_json(self):
        """El objeto declarado en el .js es estructuralmente idéntico al JSON."""
        self.assertTrue(JS_B6.exists(), f"Falta {JS_B6}")
        self.assertEqual(json_desde_js(JS_B6.read_text(encoding="utf-8")), leer_json(JSON_B6))


class TestTextosProhibidos(unittest.TestCase):
    """Comprueba que no haya textos prohibidos (regla 3) en bloques/bloque6/."""

    def test_detector_encuentra_relleno_y_respeta_la_validacion(self):
        """El detector marca un relleno real y no las dudas aisladas para validación docente."""
        self.assertEqual(prohibidos_en_valores({"slides": [{"titulo": "Contenido provisional"}]}),
                         [("$.slides[0].titulo", "Contenido provisional")])
        self.assertEqual(prohibidos_en_valores({
            "pendientes_validacion": [{"texto": "PENDIENTE: definir el descanso"}],
            "x": {"requiere_validacion": True, "motivo": "PENDIENTE: definir"},
        }), [])
        self.assertEqual(prohibidos_en_texto("una duda queda pendiente de validación"), [])

    def test_sin_textos_prohibidos_en_bloque6(self):
        """Ningún archivo de bloques/bloque6/ contiene las frases literales de la regla 3."""
        self.assertTrue(B6.exists(), f"Falta el directorio {B6}")
        datos = {JSON_B6.resolve(), JS_B6.resolve(), SELECCION.resolve()}
        for fichero in B6.rglob("*"):
            if not fichero.is_file() or fichero.suffix.lower() in EXTENSIONES_BINARIAS:
                continue
            if fichero.resolve() in datos:
                continue
            encontrados = prohibidos_en_texto(fichero.read_text(encoding="utf-8", errors="replace"))
            self.assertEqual(encontrados, [],
                             f"Texto prohibido en {fichero.relative_to(RAIZ).as_posix()}: {encontrados}")

    def test_sin_textos_prohibidos_en_los_datos(self):
        """Ningún valor de los JSON ni del .js de datos contiene textos prohibidos (con sus excepciones)."""
        for ruta in (JSON_B6, JS_B6, SELECCION):
            self.assertTrue(ruta.exists(), f"Falta {ruta}")
            texto = ruta.read_text(encoding="utf-8")
            if ruta == JS_B6:
                datos = json_desde_js(texto)
            else:
                datos = json.loads(texto)
            self.assertEqual(prohibidos_en_valores(datos), [],
                             f"Texto prohibido en valores de {ruta.name}")


class TestCodigosRA(unittest.TestCase):
    """Comprueba que cada código RA que aparece en la ingeniería esté en resultados_aprendizaje."""

    def test_todos_los_codigos_ra_de_la_ingenieria(self):
        """Todos los códigos RA6.x de la ingeniería aparecen con texto y fuente en los datos."""
        self.assertTrue(INGENIERIA.exists(), f"Falta la ingeniería: {INGENIERIA}")
        fuente = INGENIERIA.read_text(encoding="utf-8")
        esperados = set(re.findall(r"RA6\.\d+", fuente))
        self.assertTrue(esperados, "La ingeniería no contiene códigos RA6.x")
        datos = leer_json(JSON_B6)
        resultados = datos.get("resultados_aprendizaje", [])
        self.assertTrue(resultados, "resultados_aprendizaje está vacío")
        por_codigo = {}
        for item in resultados:
            self.assertIn("codigo", item, "Un resultado de aprendizaje no tiene 'codigo'")
            self.assertTrue(str(item.get("texto", "")).strip(),
                            f"El resultado {item.get('codigo')} no tiene texto")
            self.assertTrue(str(item.get("fuente", "")).startswith("Ingeniería Bloque 6 §"),
                            f"El resultado {item.get('codigo')} no tiene fuente del Bloque 6")
            por_codigo[item["codigo"]] = item
        faltantes = esperados - set(por_codigo)
        self.assertEqual(faltantes, set(), f"Faltan códigos RA en resultados_aprendizaje: {faltantes}")


class TestSlides(unittest.TestCase):
    """Comprueba que haya al menos 6 diapositivas completas con fuente del Bloque 6."""

    def test_minimo_6_slides_completos(self):
        """Hay ≥ 6 slides; titulo, objetivo, guion, pregunta y fuente no están vacíos y la fuente empieza por 'Ingeniería Bloque 6 §'."""
        datos = leer_json(JSON_B6)
        slides = datos.get("slides", [])
        self.assertGreaterEqual(len(slides), 6,
                                f"Se esperaban al menos 6 slides y hay {len(slides)}")
        for i, slide in enumerate(slides):
            with self.subTest(slide=i):
                for campo in ("titulo", "objetivo", "guion", "pregunta", "fuente"):
                    self.assertIn(campo, slide, f"Slide {i} no tiene '{campo}'")
                    self.assertTrue(str(slide[campo]).strip(), f"Slide {i} tiene '{campo}' vacío")
                self.assertTrue(
                    slide["fuente"].startswith("Ingeniería Bloque 6 §"),
                    f"Slide {i} fuente no empieza por 'Ingeniería Bloque 6 §': {slide['fuente']}",
                )


class TestDuracion(unittest.TestCase):
    """Comprueba que la duración contenga los minutos de la secuencia de la ingeniería."""

    def test_duracion_contiene_420_minutos(self):
        """La duración contiene '420 minutos' y '7,0 horas' de la ingeniería."""
        datos = leer_json(JSON_B6)
        duracion = str(datos.get("duracion", ""))
        self.assertIn("420", duracion, f"La duración no contiene 420 minutos: '{duracion}'")
        self.assertIn("7,0", duracion, f"La duración no contiene 7,0 horas: '{duracion}'")


class TestPendientesValidacion(unittest.TestCase):
    """Comprueba que las decisiones pendientes estén aisladas y citadas."""

    def test_pendientes_validacion_no_vacio_y_citado(self):
        """pendientes_validacion no está vacío y cada decisión tiene motivo y fuente del Bloque 6."""
        datos = leer_json(JSON_B6)
        pendientes = datos.get("pendientes_validacion", [])
        self.assertTrue(pendientes, "pendientes_validacion está vacío; hay decisiones que aislar")
        for i, pendiente in enumerate(pendientes):
            with self.subTest(pendiente=i):
                self.assertIsInstance(pendiente, dict, "Cada pendiente debe ser un objeto")
                self.assertTrue(str(pendiente.get("decision", "")).strip(),
                                f"El pendiente {i} no tiene 'decision'")
                self.assertTrue(str(pendiente.get("texto", "")).strip(),
                                f"El pendiente {i} no tiene 'texto'")
                self.assertTrue(str(pendiente.get("motivo", "")).strip(),
                                f"El pendiente {i} no tiene 'motivo'")
                self.assertIs(pendiente.get("requiere_validacion"), True,
                              f"El pendiente {i} no está marcado con requiere_validacion=True")
                self.assertTrue(str(pendiente.get("fuente", "")).startswith("Ingeniería Bloque 6 §"),
                                f"El pendiente {i} no cita la ingeniería del Bloque 6")


class TestNoDarkModeB6(unittest.TestCase):
    """Comprueba que no haya marcas de modo oscuro en bloques/bloque6/ (regla 4)."""

    def test_sin_marcas_de_modo_oscuro(self):
        """Ningún archivo de bloques/bloque6/ contiene selector, estilos o script de modo oscuro."""
        self.assertTrue(B6.exists(), f"Falta el directorio {B6}")
        for fichero in B6.rglob("*"):
            if not fichero.is_file() or fichero.suffix.lower() in EXTENSIONES_BINARIAS:
                continue
            texto = fichero.read_text(encoding="utf-8", errors="replace")
            encontrados = OSCURO.findall(texto)
            self.assertEqual(encontrados, [],
                             f"Marca de modo oscuro en {fichero.relative_to(RAIZ).as_posix()}: {encontrados}")


if __name__ == "__main__":
    unittest.main()
