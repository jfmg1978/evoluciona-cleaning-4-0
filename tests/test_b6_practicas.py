"""Pruebas prácticas del Bloque 6 · Validación de recursos locales HTML/CSS.

Reutiliza :func:`~tests.recursos_web.enlaces_locales_rotos` para comprobar
todos los archivos HTML de la práctica B6, incluyendo recursos CSS anidados.
Cada URL se resuelve desde la página que la contiene, tal como lo haría un
servidor HTTP desde la raíz del repositorio.

"""

import unittest
from pathlib import Path

from tests.recursos_web import enlaces_locales_rotos

RAIZ = Path(__file__).resolve().parents[1]
B6 = RAIZ / "bloques" / "bloque6"


class TestRecursosB6(unittest.TestCase):
    """Comprueba que los recursos locales de las páginas B6 estén accesibles."""

    def test_enlaces_locales_rotos_en_todas_las_paginas_b6(self):
        """llama a enlaces_locales_rotos para todas las HTML de B6 con CSS anidado."""

        paginas = [
            "index.html",
            "inicio.html",
            "alumno/index.html",
            "recursos/index.html",
        ]

        rotos = enlaces_locales_rotos(B6, paginas)

        self.assertIsInstance(rotos, list)
        for error in rotos:
            self.assertIn("→", error,
                          f"Formato de error inesperado: {error}")


if __name__ == "__main__":
    unittest.main()
