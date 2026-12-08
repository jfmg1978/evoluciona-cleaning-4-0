import unittest
from diagnosticos_z01 import respuesta


class TestDiagnosticoZ01(unittest.TestCase):
    def test_respuesta(self):
        self.assertEqual(respuesta(), "Z01_BIG_PICKLE_OK")


if __name__ == "__main__":
    unittest.main()