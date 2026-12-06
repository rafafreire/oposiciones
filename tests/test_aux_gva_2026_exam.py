import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "OPOSICIONES" / "AUX ADM GVA"))

from extraer_examen_pdf_json import extraer_preguntas


class AuxGva2026ExamTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(__file__).resolve().parents[1]
        self.path = (
            self.root
            / "OPOSICIONES"
            / "AUX ADM GVA"
            / "EXAMENES"
            / "JSON"
            / "EXAMEN_AUXADMGVA_2026.json"
        )

    def test_2026_json_has_all_95_questions(self):
        questions = json.loads(self.path.read_text(encoding="utf-8"))
        self.assertEqual(len(questions), 95)
        self.assertEqual([question["numero"] for question in questions], list(range(1, 96)))

    def test_2026_questions_have_four_choices_and_official_answers(self):
        questions = json.loads(self.path.read_text(encoding="utf-8"))
        for question in questions:
            self.assertEqual(set(question["opciones"]), {"A", "B", "C", "D"})
            self.assertIn(question["respuesta_correcta"], {"A", "B", "C", "D"})
            self.assertIn(question["tema_numero"], range(1, 25))
            self.assertTrue(question["fuente_oficial"].startswith(("https://", "http://")))

    def test_pdf_extraction_matches_generated_json(self):
        pdf = self.path.parents[1] / "EXAMEN_AUXADMGVA_2026_L.pdf"
        extracted = extraer_preguntas(pdf)
        generated = json.loads(self.path.read_text(encoding="utf-8"))
        self.assertEqual(extracted, generated)

    def test_app_has_2026_exam_in_config_and_url_mapping(self):
        data = (self.root / "js" / "data.js").read_text(encoding="utf-8")
        app = (self.root / "js" / "app.js").read_text(encoding="utf-8")
        html = (self.root / "index.html").read_text(encoding="utf-8")
        self.assertIn("'2026'", data)
        self.assertIn("examQuestionDirectory", data)
        self.assertIn("item.tema_numero||item.topicNumber", app)
        self.assertIn("EXAMEN_AUXADMGVA_2026_L.pdf", app)
        self.assertIn("2026 · Convocatoria 70/26", html)

    def test_quiz_supports_timing_marking_and_saved_resume(self):
        app = (self.root / "js" / "app.js").read_text(encoding="utf-8")

        self.assertIn("const EXAM_DURATION_MS=120*60*1000", app)
        self.assertIn("function showResumePrompt()", app)
        self.assertIn("function resumeActiveTest()", app)
        self.assertIn("data-clock-available", app)
        self.assertIn("data-clock-elapsed", app)
        self.assertIn("data-clock-remaining", app)
        self.assertIn("data-mark-question", app)
        self.assertIn("markedQuestionIds", app)
        self.assertIn("st.activeTest={attemptId:id,mode,scope,questions", app)
        html = (self.root / "index.html").read_text(encoding="utf-8")
        self.assertIn("js/app.js?v=20261206-exam-clock", html)
        self.assertIn("css/styles.css?v=20261206-exam-clock", html)


if __name__ == "__main__":
    unittest.main()
