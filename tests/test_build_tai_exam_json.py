import sys
import unittest
import json
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))

from build_tai_exam_json import (
    Cell,
    ParsedQuestion,
    _answer_pairs,
    _parse_answer_key,
    _parse_questionnaire,
    _question_data,
)


class BuildTaiExamJsonTests(unittest.TestCase):
    def test_all_tai_exam_json_files_have_topic_assignments(self):
        root = Path(__file__).resolve().parents[1]
        directory = root / "OPOSICIONES" / "TAI AGE" / "EXAMENES" / "JSON"
        for year in (2018, 2019, 2022, 2024, 2025):
            path = directory / f"EXAMEN_TAIAGE_{year}.json"
            data = json.loads(path.read_text(encoding="utf-8"))
            questions = data if isinstance(data, list) else data.get("preguntas", [])
            self.assertTrue(questions, f"El examen {year} no contiene preguntas.")
            assigned = [question for question in questions if question.get("tema_numero") is not None]
            self.assertEqual(len(assigned), len(questions), f"Hay preguntas sin tema en el examen {year}.")
            self.assertTrue(all(1 <= question["tema_numero"] <= 34 for question in assigned))

    def test_parses_question_sections_and_keeps_original_number(self):
        text = """PRIMERA PARTE
1. Enunciado inicial:
a) Primera opción b) Segunda opción
c) Tercera opción d) Cuarta opción
Preguntas de reserva
1. Enunciado de reserva:
a) A b) B c) C d) D
SUPUESTO I
1. Enunciado práctico:
a) A b) B c) C d) D
"""
        parsed = _parse_questionnaire(text, 2024)

        self.assertEqual(
            [(question.section, question.reserve, question.original_number) for question in parsed],
            [
                ("Primera parte", False, 1),
                ("Primera parte", True, 1),
                ("Supuesto I", False, 1),
            ],
        )
        data = _question_data(parsed[1], 2024)
        self.assertTrue(data["pregunta"].startswith("[Primera parte, reserva pregunta 1]"))
        self.assertEqual(data["opciones"]["D"], "D")

    def test_parses_answer_columns_with_independent_section_state(self):
        cells = [
            Cell(10, 0, ("Primera", "parte")),
            Cell(10, 1, ("1.", "a")),
            Cell(220, 0, ("2.", "b")),
            Cell(430, 0, ("Supuesto", "I")),
            Cell(430, 1, ("1.", "d")),
            Cell(10, 2, ("Preguntas", "de", "reserva")),
            Cell(10, 3, ("1.", "c")),
        ]

        answers = _parse_answer_key(cells, 2024)

        self.assertEqual(
            answers,
            {
                ("Primera parte", False, 1): "A",
                ("Primera parte", False, 2): "B",
                ("Supuesto I", False, 1): "D",
                ("Primera parte", True, 1): "C",
            },
        )

    def test_normalizes_common_ocr_answer_glyphs(self):
        self.assertEqual(_answer_pairs(("1.", "Cc", "2.", "6"), 1), [(1, "C"), (2, "B")])

    def test_rejects_questions_without_four_choices(self):
        question = ParsedQuestion(
            "Única",
            False,
            1,
            ["Enunciado", "a) A b) B c) C"],
        )
        with self.assertRaisesRegex(ValueError, "cuatro opciones A-D"):
            _question_data(question, 2018)


if __name__ == "__main__":
    unittest.main()
