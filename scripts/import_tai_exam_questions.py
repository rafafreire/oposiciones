#!/usr/bin/env python3
"""Import authorized TAI AGE question data from CSV or JSON into the exam format."""

from __future__ import annotations

import argparse
import csv
import json
import sys
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIRECTORY = ROOT / "OPOSICIONES" / "TAI AGE" / "EXAMENES" / "JSON"
SUPPORTED_YEARS = (2018, 2019, 2022, 2024, 2025)
CSV_FIELDS = (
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
)
OPTION_LABELS = ("A", "B", "C", "D")
class ImportDataError(ValueError):
    """Raised when source data does not match the TAI exam question format."""


def _integer(value: Any, field: str, record: int, *, optional: bool = False) -> int | None:
    if optional and (value is None or str(value).strip() == ""):
        return None
    try:
        number = int(value)
    except (TypeError, ValueError) as error:
        raise ImportDataError(f"Registro {record}: «{field}» debe ser un número entero.") from error
    return number


def _normalize_question(item: dict[str, Any], record: int) -> dict[str, Any]:
    number = _integer(item.get("numero"), "numero", record)
    if number is None or number < 1:
        raise ImportDataError(f"Registro {record}: «numero» debe ser mayor que cero.")

    question = item.get("pregunta")
    if not isinstance(question, str) or not question.strip():
        raise ImportDataError(f"Registro {record}: falta el enunciado «pregunta».")

    raw_options = item.get("opciones")
    if not isinstance(raw_options, dict):
        raw_options = {
            label: item.get(f"opcion_{label.lower()}")
            for label in OPTION_LABELS
        }
    options = {str(label).strip().upper(): text for label, text in raw_options.items()}
    if set(options) != set(OPTION_LABELS):
        raise ImportDataError(f"Registro {record}: «opciones» debe incluir A, B, C y D.")
    if any(not isinstance(options[label], str) or not options[label].strip() for label in OPTION_LABELS):
        raise ImportDataError(f"Registro {record}: cada opción A-D debe tener texto.")

    answer = item.get("respuesta_correcta")
    answer = str(answer).strip().upper() if answer is not None else ""
    if answer.casefold() == "anulada":
        answer = "Anulada"
    elif answer in ("", "NULL", "N/A", "-"):
        answer = None
    elif answer not in OPTION_LABELS:
        raise ImportDataError(f"Registro {record}: «respuesta_correcta» debe ser A-D, «Anulada» o estar vacía.")

    topic_number = _integer(item.get("tema_numero"), "tema_numero", record, optional=True)
    if topic_number is not None and not 1 <= topic_number <= 34:
        raise ImportDataError(f"Registro {record}: «tema_numero» debe estar entre 1 y 34.")

    explanation = item.get("explicacion")
    if explanation is not None and not isinstance(explanation, str):
        raise ImportDataError(f"Registro {record}: «explicacion» debe ser texto o null.")
    source = item.get("fuente_oficial")
    if source is None:
        source = ""
    if not isinstance(source, str):
        raise ImportDataError(f"Registro {record}: «fuente_oficial» debe ser texto.")

    return {
        "numero": number,
        "pregunta": question.strip(),
        "opciones": {label: options[label].strip() for label in OPTION_LABELS},
        "respuesta_correcta": answer,
        "explicacion": explanation.strip() if explanation else None,
        "tema_numero": topic_number,
        "fuente_oficial": source.strip(),
    }


def _read_csv(path: Path) -> list[dict[str, Any]]:
    with path.open(encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source)
        if reader.fieldnames is None:
            raise ImportDataError("El CSV está vacío o no tiene una fila de encabezados.")
        missing_fields = [field for field in CSV_FIELDS if field not in reader.fieldnames]
        if missing_fields:
            raise ImportDataError(f"Faltan columnas en el CSV: {', '.join(missing_fields)}.")
        return [
            _normalize_question(row, record)
            for record, row in enumerate(reader, start=2)
            if any(value and value.strip() for value in row.values())
        ]


def _read_json(path: Path) -> list[dict[str, Any]]:
    try:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    except json.JSONDecodeError as error:
        raise ImportDataError(f"JSON no válido en línea {error.lineno}, columna {error.colno}.") from error
    if not isinstance(data, list):
        raise ImportDataError("El JSON de entrada debe ser una lista de preguntas.")
    if not data:
        raise ImportDataError("El JSON de entrada no contiene preguntas.")
    questions = []
    for record, item in enumerate(data, start=1):
        if not isinstance(item, dict):
            raise ImportDataError(f"Registro {record}: cada pregunta debe ser un objeto JSON.")
        questions.append(_normalize_question(item, record))
    return questions


def import_questions(path: Path) -> list[dict[str, Any]]:
    suffix = path.suffix.lower()
    if suffix == ".csv":
        questions = _read_csv(path)
    elif suffix == ".json":
        questions = _read_json(path)
    else:
        raise ImportDataError("El archivo de entrada debe ser CSV o JSON.")
    if not questions:
        raise ImportDataError("El archivo de entrada no contiene preguntas.")

    numbers = [question["numero"] for question in questions]
    if len(numbers) != len(set(numbers)):
        raise ImportDataError("Hay números de pregunta repetidos.")
    return sorted(questions, key=lambda question: question["numero"])


def write_questions(questions: list[dict[str, Any]], output: Path, *, overwrite: bool = False) -> None:
    if output.exists() and not overwrite:
        try:
            existing_data = json.loads(output.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            existing_data = None
        if existing_data != []:
            raise ImportDataError(f"El archivo ya contiene datos: {output}. Usa --overwrite para sustituirlo.")
    output.parent.mkdir(parents=True, exist_ok=True)
    temporary = output.with_suffix(output.suffix + ".tmp")
    try:
        temporary.write_text(
            json.dumps(questions, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        temporary.replace(output)
    finally:
        temporary.unlink(missing_ok=True)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, required=True, help="Archivo CSV o JSON con preguntas autorizadas.")
    parser.add_argument("--year", type=int, required=True, choices=SUPPORTED_YEARS, help="Año de la convocatoria.")
    parser.add_argument("--output", type=Path, help="Ruta JSON de salida (por defecto, carpeta JSON de TAI AGE).")
    parser.add_argument("--overwrite", action="store_true", help="Permite sustituir un JSON de salida que ya tenga datos.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    output = args.output or OUTPUT_DIRECTORY / f"EXAMEN_TAIAGE_{args.year}.json"
    if args.input.resolve() == output.resolve():
        print("Error: el archivo de entrada y el de salida no pueden ser el mismo.", file=sys.stderr)
        return 2
    try:
        questions = import_questions(args.input)
        write_questions(questions, output, overwrite=args.overwrite)
    except (ImportDataError, OSError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    print(f"Importadas {len(questions)} preguntas en {output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
