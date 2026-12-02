import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))

from classify_valencia_exam_topics import classify_question


class ClassifyValenciaExamTopicsTests(unittest.TestCase):
    def test_classifies_procedure_phases_and_appeals_separately(self):
        self.assertEqual(classify_question({
            "pregunta": "T1+2 Según el artículo 66 de la Ley 39/2015, para las solicitudes de iniciación:",
            "opciones": {},
        }), 7)
        self.assertEqual(classify_question({
            "pregunta": "T1+2 De acuerdo con la Ley 39/2015, son nulos los actos administrativos:",
            "opciones": {},
        }), 8)

    def test_classifies_other_legal_topics_and_ignores_test_prefix(self):
        self.assertEqual(classify_question({
            "pregunta": "T4 Según la Ley 4/2021 de la Función Pública Valenciana, el personal funcionario:",
            "opciones": {},
        }), 16)
        self.assertEqual(classify_question({
            "pregunta": "T3 Según el Reglamento Municipal de Participación Ciudadana, el Pleno:",
            "explicacion": "Conforme a la Ley 39/2015 del Procedimiento Administrativo Común.",
            "opciones": {},
        }), 12)

    def test_leaves_question_unclassified_without_a_topic_signal(self):
        self.assertIsNone(classify_question({
            "pregunta": "T1 ¿Cuál de las siguientes afirmaciones es correcta?",
            "opciones": {"a": "La primera", "b": "La segunda"},
        }))


if __name__ == "__main__":
    unittest.main()
