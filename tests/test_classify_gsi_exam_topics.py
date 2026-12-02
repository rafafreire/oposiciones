import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))

from classify_gsi_exam_topics import classify_question


class ClassifyGsiExamTopicsTests(unittest.TestCase):
    def test_classifies_questions_by_specific_technical_terms(self):
        self.assertEqual(
            classify_question({
                "pregunta": "¿Qué tecnología se usa para la orquestación de contenedores?",
                "opciones": {"a": "Kubernetes", "b": "SMTP"},
            }),
            17,
        )
        self.assertEqual(
            classify_question({
                "pregunta": "Según el artículo 63.3 de la Constitución Española, ¿quién declara la guerra?",
                "opciones": {},
            }),
            1,
        )

    def test_leaves_question_unclassified_without_a_topic_signal(self):
        self.assertIsNone(classify_question({
            "pregunta": "¿Cuál de las siguientes afirmaciones es correcta?",
            "opciones": {"a": "La primera", "b": "La segunda"},
        }))


if __name__ == "__main__":
    unittest.main()
