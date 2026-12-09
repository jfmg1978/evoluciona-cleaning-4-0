"""Comprobaciones del material práctico y de evaluación añadido a B6."""

import unittest
from pathlib import Path

from tests.recursos_web import enlaces_locales_rotos

RAIZ = Path(__file__).resolve().parents[1]
B6 = RAIZ / "bloques" / "bloque6"


class TestMaterialDidacticoB6(unittest.TestCase):
    def test_practicas_y_evaluacion_existen_y_tienen_contenido(self):
        practicas = B6 / "recursos" / "practicas" / "index.html"
        evaluacion = B6 / "recursos" / "evaluacion" / "index.html"
        self.assertTrue(practicas.is_file())
        self.assertTrue(evaluacion.is_file())
        texto_practicas = practicas.read_text(encoding="utf-8")
        texto_evaluacion = evaluacion.read_text(encoding="utf-8")
        for marcador in (
            "Actividad 0", "Actividad 1", "Actividad 2", "Actividad 3",
            "Actividad 4", "Actividad 5", "3.000 ÷ 1.833",
            "RD 1215/1997", "Terminal Logística Sur",
        ):
            with self.subTest(marcador=marcador):
                self.assertIn(marcador, texto_practicas)
        for marcador in (
            "4.000 ÷ 1.833", "RA6.1", "RA6.2", "RA6.3", "RA6.4",
            "RA6.5", "Nivel 1", "Nivel 4", "Guía de revisión docente",
        ):
            with self.subTest(marcador=marcador):
                self.assertIn(marcador, texto_evaluacion)

    def test_enlaces_locales_de_paginas_didacticas_b6(self):
        paginas = [
            "bloques/bloque6/index.html",
            "bloques/bloque6/inicio.html",
            "bloques/bloque6/alumno/index.html",
            "bloques/bloque6/recursos/index.html",
            "bloques/bloque6/recursos/practicas/index.html",
            "bloques/bloque6/recursos/evaluacion/index.html",
        ]
        rotos = enlaces_locales_rotos(RAIZ, paginas)
        self.assertEqual(rotos, [])


if __name__ == "__main__":
    unittest.main()
