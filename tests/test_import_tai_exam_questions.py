import csv
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))

from import_tai_exam_questions import ImportDataError, import_questions, write_questions


class ImportTaiExamQuestionsTests(unittest.TestCase):
    def test_imports_and_normalizes_csv_questions(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            source = Path(temporary_directory) / "questions.csv"
            with source.open("w", encoding="utf-8", newline="") as file:
                writer = csv.DictWriter(
                    file,
                    fieldnames=(
                        "numero",
                        "pregunta",
                        "opcion_a",
                        "opcion_b",
                        "opcion_c",
                        "opcion_d",
                        "respuesta_correcta",
                        "explicacion",
                        "tema_numero",
                        "fuente_oficial",
                    ),
                )
                writer.writeheader()
                writer.writerow({
                    "numero": "2",
                    "pregunta": "Pregunta de prueba",
                    "opcion_a": "A",
                    "opcion_b": "B",
                    "opcion_c": "C",
                    "opcion_d": "D",
                    "respuesta_correcta": "b",
                    "explicacion": "",
                    "tema_numero": "4",
                    "fuente_oficial": "",
                })
                writer.writerow({
                    "numero": "1",
                    "pregunta": "Otra pregunta",
                    "opcion_a": "A1",
                    "opcion_b": "B1",
                    "opcion_c": "C1",
                    "opcion_d": "D1",
                    "respuesta_correcta": "Anulada",
                    "explicacion": "Explicación",
                    "tema_numero": "",
                    "fuente_oficial": "https://example.test/",
                })

            questions = import_questions(source)

        self.assertEqual([question["numero"] for question in questions], [1, 2])
        self.assertEqual(questions[0]["respuesta_correcta"], "Anulada")
        self.assertIsNone(questions[0]["tema_numero"])
        self.assertEqual(questions[1]["opciones"]["B"], "B")
        self.assertEqual(questions[1]["respuesta_correcta"], "B")
        self.assertIsNone(questions[1]["explicacion"])

    def test_rejects_json_with_missing_options(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            source = Path(temporary_directory) / "questions.json"
            source.write_text(json.dumps([{
                "numero": 1,
                "pregunta": "Pregunta de prueba",
                "opciones": {"A": "A"},
                "respuesta_correcta": "A",
            }]), encoding="utf-8")

            with self.assertRaisesRegex(ImportDataError, "A, B, C y D"):
                import_questions(source)

    def test_writes_into_empty_year_placeholder_without_overwriting_existing_data(self):
        question = {
            "numero": 1,
            "pregunta": "Pregunta de prueba",
            "opciones": {"A": "A", "B": "B", "C": "C", "D": "D"},
            "respuesta_correcta": "A",
            "explicacion": None,
            "tema_numero": 1,
            "fuente_oficial": "",
        }
        with tempfile.TemporaryDirectory() as temporary_directory:
            output = Path(temporary_directory) / "EXAMEN_TAIAGE_2025.json"
            output.write_text("[]\n", encoding="utf-8")
            write_questions([question], output)
            self.assertEqual(json.loads(output.read_text(encoding="utf-8")), [question])

            with self.assertRaisesRegex(ImportDataError, "ya contiene datos"):
                write_questions([question], output)


if __name__ == "__main__":
    unittest.main()
