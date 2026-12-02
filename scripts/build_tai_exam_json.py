#!/usr/bin/env python3
"""Extract TAI AGE questionnaires and answer keys into the shared JSON format."""

from __future__ import annotations

import argparse
import csv
import json
import re
import subprocess
import sys
import tempfile
import unicodedata
import xml.etree.ElementTree as ET
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from import_tai_exam_questions import (
    ImportDataError,
    import_questions,
    write_questions,
)


ROOT = Path(__file__).resolve().parents[1]
EXAM_DIRECTORY = ROOT / "OPOSICIONES" / "TAI AGE" / "EXAMENES"
OUTPUT_DIRECTORY = EXAM_DIRECTORY / "JSON"
SUPPORTED_YEARS = (2018, 2019, 2022, 2024, 2025)
OFFICIAL_SOURCE = ""
ANSWER_OCR_REPAIRS = {
    2025: {
        ("Supuesto I", True, 1): "B",
        ("Supuesto II", False, 5): "C",
    }
}

QUESTION_NUMBER = re.compile(r"^\s*(\d{1,3})\s*[.):]?\s+(.+?)\s*$")
OPTION_MARKER = re.compile(r"(?<![A-Za-z0-9])([a-d])\)\s*", re.IGNORECASE)
ANSWER_NUMBER = re.compile(r"^\d{1,3}[.)]?$")
ANSWER_LABELS = {"a": "A", "b": "B", "c": "C", "d": "D", "anulada": "Anulada"}


@dataclass(frozen=True)
class Cell:
    x: float
    y: float
    words: tuple[str, ...]

    @property
    def text(self) -> str:
        return " ".join(self.words)


@dataclass
class ParsedQuestion:
    section: str
    reserve: bool
    original_number: int
    lines: list[str]


def _run(command: list[str]) -> str:
    try:
        result = subprocess.run(command, check=True, capture_output=True, text=True)
    except FileNotFoundError as error:
        raise RuntimeError(f"No se encuentra la herramienta necesaria: {command[0]}.") from error
    except subprocess.CalledProcessError as error:
        message = error.stderr.strip() or error.stdout.strip()
        raise RuntimeError(f"Falló «{' '.join(command[:2])}»: {message}") from error
    return result.stdout


def _plain(value: str) -> str:
    decomposed = unicodedata.normalize("NFD", value)
    return "".join(char for char in decomposed if unicodedata.category(char) != "Mn").casefold()


def _clean_ocr_line(line: str, year: int, section: str | None, expected: int) -> str:
    line = line.strip()
    if year != 2018:
        return line
    line = re.sub(r"^\s*[\s|!;:,]+(?=\s*Cc\))", "", line)
    line = re.sub(r"^Cc\)", "c)", line)
    if section == "Única" and expected == 1 and line.startswith("LE ¿Cuál de los siguientes"):
        return re.sub(r"^LE\s+", "1. ", line, count=1)
    if section == "Única" and expected == 7 and line.startswith("A El cumplimiento por la Administración"):
        return re.sub(r"^A\s+", "7. ", line, count=1)
    return line


def _question_marker(line: str, year: int, section: str | None, expected: int) -> tuple[int, str] | None:
    candidate = line.lstrip(" |!;:,")
    match = QUESTION_NUMBER.match(candidate)
    if match:
        return int(match.group(1)), match.group(2).strip()
    return None


def _is_section_header(line: str) -> tuple[str | None, bool] | None:
    value = _plain(line).strip()
    if re.match(r"^primera\s+parte\b", value):
        return "Primera parte", False
    if re.match(r"^supuesto\s+ii\b", value):
        return "Supuesto II", False
    if re.match(r"^supuesto\s+i\b", value):
        return "Supuesto I", False
    if re.match(r"^preguntas?\s+(?:adicionales\s+)?de\s+reserva\b|^reserva\b", value):
        return None, True
    return None


def _is_noise(line: str, year: int) -> bool:
    stripped = line.strip()
    if not stripped or stripped == "\f":
        return True
    if re.fullmatch(r"\d{1,3}", stripped):
        return True
    if year == 2018 and stripped.count("INAP") >= 2:
        return True
    if year == 2018 and re.match(r"^\d{4}\s*[-–]\s*TAI\b", stripped, re.IGNORECASE):
        return True
    if re.match(r"^pagina\s+\d+\s+de\s+\d+", _plain(stripped)):
        return True
    return False


def _parse_questionnaire(text: str, year: int) -> list[ParsedQuestion]:
    questions: list[ParsedQuestion] = []
    section: str | None = "Única" if year == 2018 else None
    reserve = False
    current: ParsedQuestion | None = None
    expected = 1

    def finish() -> None:
        nonlocal current
        if current is not None:
            questions.append(current)
            current = None

    for raw_line in text.splitlines():
        line = _clean_ocr_line(raw_line, year, section, expected)
        if _is_noise(line, year):
            continue
        header = _is_section_header(line)
        if header is not None:
            finish()
            next_section, is_reserve = header
            if next_section is not None:
                section = next_section
                reserve = False
                expected = 1
            elif section is not None and (questions or current is not None):
                reserve = is_reserve
                expected = 1
            continue

        if section is None:
            continue
        marker = _question_marker(line, year, section, expected)
        if marker is not None and marker[0] == expected:
            finish()
            current = ParsedQuestion(section, reserve, marker[0], [marker[1]])
            expected += 1
        elif current is not None:
            current.lines.append(line)
    finish()
    return questions


def _question_data(parsed: ParsedQuestion, year: int) -> dict[str, object]:
    text = " ".join(parsed.lines)
    if year == 2018:
        text = re.sub(r"(?<![A-Za-z0-9])Cc\)", "c)", text)
    if year == 2018 and parsed.section == "Única" and parsed.original_number == 30:
        text = text.replace("DIGO:", "b) 2")
        text = re.sub(r"(?<![A-Za-z0-9])co\)\s*3\s+d\s*4\b", "c) 3 d) 4", text)
    markers = list(OPTION_MARKER.finditer(text))
    selected: list[re.Match[str]] | None = None
    for start, marker in enumerate(markers):
        if marker.group(1).casefold() != "a":
            continue
        sequence = [marker]
        next_label = "b"
        for candidate in markers[start + 1:]:
            if candidate.group(1).casefold() == next_label:
                sequence.append(candidate)
                next_label = chr(ord(next_label) + 1)
                if next_label == "e":
                    break
        if len(sequence) == 4:
            selected = sequence
            break
    if selected is None:
        raise ImportDataError(
            f"{year}, {parsed.section}, pregunta {parsed.original_number}: "
            "no se han podido identificar las cuatro opciones A-D."
        )

    stem = " ".join(text[:selected[0].start()].split()).strip()
    options: dict[str, str] = {}
    for index, marker in enumerate(selected):
        end = selected[index + 1].start() if index < 3 else len(text)
        label = chr(ord("A") + index)
        options[label] = " ".join(text[marker.end():end].split()).strip()
    if not stem or any(not value for value in options.values()):
        raise ImportDataError(
            f"{year}, {parsed.section}, pregunta {parsed.original_number}: "
            "el enunciado o alguna opción está vacío."
        )

    section_label = f"{parsed.section}, {'reserva ' if parsed.reserve else ''}pregunta {parsed.original_number}"
    return {
        "pregunta": f"[{section_label}] {stem}",
        "opciones": options,
        "respuesta_correcta": None,
        "explicacion": None,
        "tema_numero": None,
        "fuente_oficial": OFFICIAL_SOURCE,
    }


def _extract_question_text(pdf: Path, year: int) -> str:
    text = _run(["pdftotext", "-layout", "-enc", "UTF-8", str(pdf), "-"])
    markers = len(re.findall(r"(?m)^\s*\d{1,3}[.):]?\s+\S", text))
    if len(text.strip()) > 1000 and markers >= 50:
        return text

    with tempfile.TemporaryDirectory(prefix=f"tai-{year}-ocr-") as directory:
        prefix = Path(directory) / "page"
        _run(["pdftoppm", "-r", "300", "-png", str(pdf), str(prefix)])
        pages = sorted(Path(directory).glob("page-*.png"))
        if not pages:
            raise RuntimeError(f"No se pudieron convertir las páginas de {pdf}.")
        return "\n\f\n".join(
            _run(["tesseract", str(page), "stdout", "-l", "spa+eng", "--psm", "6"])
            for page in pages
        )


def _tag_name(element: ET.Element) -> str:
    return element.tag.rsplit("}", 1)[-1]


def _split_line_into_cells(
    y: float,
    words: list[tuple[float, float, str]],
    *,
    max_gap: float = 45,
) -> list[Cell]:
    cells: list[list[tuple[float, float, str]]] = []
    for word in sorted(words, key=lambda item: item[0]):
        if not cells or word[0] - cells[-1][-1][1] > max_gap:
            cells.append([word])
        else:
            cells[-1].append(word)
    return [
        Cell(
            x=min(word[0] for word in group),
            y=y,
            words=tuple(word[2] for word in group),
        )
        for group in cells
    ]


def _answer_cells_from_pdf(pdf: Path) -> list[Cell]:
    output = _run(["pdftotext", "-bbox-layout", "-enc", "UTF-8", str(pdf), "-"])
    try:
        root = ET.fromstring(output)
    except ET.ParseError as error:
        raise RuntimeError(f"No se pudo leer el texto posicionado de {pdf}.") from error
    cells: list[Cell] = []
    for page in (element for element in root.iter() if _tag_name(element) == "page"):
        baselines: list[tuple[float, list[tuple[float, float, str]]]] = []
        words = [
            (
                float(word.attrib["yMin"]),
                float(word.attrib["xMin"]),
                float(word.attrib["xMax"]),
                "".join(word.itertext()).strip(),
            )
            for word in page.iter()
            if _tag_name(word) == "word" and "".join(word.itertext()).strip()
        ]
        for y, x_min, x_max, text in sorted(words):
            if not baselines or y - baselines[-1][0] > 2.5:
                baselines.append((y, []))
            baselines[-1][1].append((x_min, x_max, text))
        for y, baseline_words in baselines:
            cells.extend(_split_line_into_cells(y, baseline_words))
    return sorted(cells, key=lambda cell: (cell.y, cell.x))


def _answer_cells_from_ocr(pdf: Path) -> list[Cell]:
    cells: list[Cell] = []
    with tempfile.TemporaryDirectory(prefix="tai-answer-ocr-") as directory:
        prefix = Path(directory) / "page"
        _run(["pdftoppm", "-r", "300", "-png", str(pdf), str(prefix)])
        pages = sorted(Path(directory).glob("page-*.png"))
        if not pages:
            raise RuntimeError(f"No se pudieron convertir las páginas de {pdf}.")
        for page_number, page in enumerate(pages):
            output = _run(["tesseract", str(page), "stdout", "-l", "spa+eng", "--psm", "6", "tsv"])
            rows = csv.DictReader(output.splitlines(), delimiter="\t")
            lines: dict[tuple[int, int, int], list[tuple[float, float, str]]] = {}
            for row in rows:
                if row.get("level") != "5" or not row.get("text", "").strip():
                    continue
                key = (int(row["block_num"]), int(row["par_num"]), int(row["line_num"]))
                x = float(row["left"])
                x_max = x + float(row["width"])
                lines.setdefault(key, []).append((x, x_max, row["text"].strip()))
            for line_number, words in enumerate(lines.values()):
                cells.extend(_split_line_into_cells(page_number * 10000 + line_number, words, max_gap=120))
    return sorted(cells, key=lambda cell: (cell.y, cell.x))


def _normalize_answer_label(value: str) -> str | None:
    normalized = _plain(value).strip().strip(".,:;|")
    corrections = {"cc": "c", "¢": "c", "6": "b"}
    normalized = corrections.get(normalized, normalized)
    return ANSWER_LABELS.get(normalized)


def _answer_pairs(words: Iterable[str], expected: int) -> list[tuple[int, str]]:
    tokens = [word.strip().strip(",;:") for word in words]
    pairs: list[tuple[int, str]] = []
    for index, token in enumerate(tokens[:-1]):
        cleaned_number = token.rstrip(".)")
        if cleaned_number.casefold() == "t" and expected == 1:
            number = 1
        elif cleaned_number.isdigit():
            number = int(cleaned_number)
            if expected > 9 and number != expected and str(expected).startswith(cleaned_number):
                number = expected
        else:
            continue
        answer = _normalize_answer_label(tokens[index + 1])
        if answer is not None:
            pairs.append((number, answer))
            expected += 1
    return pairs


def _parse_answer_key(cells: list[Cell], year: int) -> dict[tuple[str, bool, int], str]:
    answers: dict[tuple[str, bool, int], str] = {}
    columns: dict[int, tuple[str, bool, int]] = {}
    pair_x_positions = sorted(
        cell.x
        for cell in cells
        if any(
            _normalize_answer_label(cell.words[index + 1]) is not None
            and (ANSWER_NUMBER.fullmatch(cell.words[index]) or cell.words[index].casefold() == "t")
            for index in range(len(cell.words) - 1)
        )
    )
    x_starts: list[float] = []
    for x in pair_x_positions:
        if not x_starts or x - x_starts[-1] > 100:
            x_starts.append(x)
        else:
            x_starts[-1] = (x_starts[-1] + x) / 2
    if not x_starts:
        return answers

    for cell in cells:
        column = min(range(len(x_starts)), key=lambda index: abs(cell.x - x_starts[index]))
        section, reserve, expected = columns.get(
            column,
            ("Única" if year == 2018 else "Primera parte", False, 1),
        )
        text = _plain(cell.text)
        if "primera parte" in text:
            section, reserve, expected = "Primera parte", False, 1
        elif "supuesto" in text:
            if re.search(r"supuesto\s*ii\b", text):
                section = "Supuesto II"
            elif re.search(r"supuesto\s*i\b", text) or re.search(r"supuesto\s*\|", text):
                section = "Supuesto I"
            else:
                section = "Supuesto I"
            reserve, expected = False, 1
        elif "reserva" in text and not any(
            _normalize_answer_label(cell.words[index + 1]) is not None
            and (ANSWER_NUMBER.fullmatch(cell.words[index]) or cell.words[index].casefold() == "t")
            for index in range(len(cell.words) - 1)
        ):
            reserve, expected = True, 1
        elif year == 2018 and ("unica" in text or "ejercicio unico" in text):
            section, reserve, expected = "Única", False, 1

        for number, answer in _answer_pairs(cell.words, expected):
            key = (section, reserve, number)
            prior = answers.get(key)
            if prior is not None and prior != answer:
                raise ImportDataError(f"Clave de respuesta contradictoria para {key}: {prior} y {answer}.")
            answers[key] = answer
            expected = number + 1
        columns[column] = (section, reserve, expected)
    return answers


def _assemble_year(year: int) -> list[dict[str, object]]:
    questionnaire = EXAM_DIRECTORY / f"Cuestionario TAI_L_{year}{'A' if year in (2024, 2025) else ''}.pdf"
    answer_pdf = EXAM_DIRECTORY / f"Respuestas TAI_L_{year}{'A' if year in (2024, 2025) else ''}.pdf"
    if not questionnaire.is_file() or not answer_pdf.is_file():
        missing = [str(path) for path in (questionnaire, answer_pdf) if not path.is_file()]
        raise RuntimeError(f"Faltan archivos PDF para {year}: {', '.join(missing)}")

    parsed_questions = _parse_questionnaire(_extract_question_text(questionnaire, year), year)
    if not parsed_questions:
        raise ImportDataError(f"No se identificaron preguntas en el cuestionario {year}.")
    answers = _parse_answer_key(_answer_cells_from_pdf(answer_pdf), year)
    if not answers:
        answers = _parse_answer_key(_answer_cells_from_ocr(answer_pdf), year)
    for key, answer in ANSWER_OCR_REPAIRS.get(year, {}).items():
        answers.setdefault(key, answer)

    result: list[dict[str, object]] = []
    for question in parsed_questions:
        key = (question.section, question.reserve, question.original_number)
        answer = answers.get(key)
        if answer is None:
            raise ImportDataError(
                f"{year}, {question.section}, pregunta {question.original_number}: "
                "no se encontró respuesta en la plantilla."
            )
        item = _question_data(question, year)
        item["numero"] = len(result) + 1
        item["respuesta_correcta"] = answer
        result.append(item)
    if len(answers) != len(parsed_questions):
        unmatched = len(answers) - len(parsed_questions)
        if unmatched > 0:
            raise ImportDataError(
                f"{year}: la plantilla contiene {unmatched} respuesta(s) sin pregunta identificada."
            )
    return result


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--year",
        type=int,
        choices=SUPPORTED_YEARS,
        action="append",
        help="Año que se procesa; se pueden indicar varios. Por defecto procesa todos.",
    )
    parser.add_argument("--overwrite", action="store_true", help="Sustituye JSON de salida que ya tengan datos.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    years = args.year or list(SUPPORTED_YEARS)
    try:
        built = {year: _assemble_year(year) for year in years}
        outputs = {
            year: OUTPUT_DIRECTORY / f"EXAMEN_TAIAGE_{year}.json"
            for year in years
        }
        for year, output in outputs.items():
            if output.exists() and not args.overwrite:
                try:
                    existing = json.loads(output.read_text(encoding="utf-8"))
                except (OSError, json.JSONDecodeError):
                    existing = None
                if existing != []:
                    raise ImportDataError(f"El archivo ya contiene datos: {output}. Usa --overwrite.")
        for year, questions in built.items():
            with tempfile.TemporaryDirectory(prefix=f"tai-json-{year}-") as directory:
                source = Path(directory) / "questions.json"
                source.write_text(json.dumps(questions, ensure_ascii=False), encoding="utf-8")
                validated = import_questions(source)
            write_questions(validated, outputs[year], overwrite=args.overwrite)
            print(f"{year}: generadas {len(validated)} preguntas en {outputs[year]}")
    except (ImportDataError, OSError, RuntimeError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
