#!/usr/bin/env python3
"""Heuristically assign València city-council exam questions to syllabus topics."""

from __future__ import annotations

import argparse
import json
import re
import unicodedata
from collections import Counter
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
EXAM_PATH = ROOT / "OPOSICIONES" / "AUX ADM AYUNT VALENCIA" / "EXAMENES" / "EXAMEN_AUXADMVAL_2025.json"

TOPIC_KEYWORDS: dict[int, tuple[str, ...]] = {
    1: ("constitucion espanola", "derechos fundamentales", "derechos y libertades", "defensor del pueblo"),
    2: ("corona", "cortes generales", "congreso de los diputados", "senado", "tribunal constitucional"),
    3: ("gobierno", "proteccion de datos", "datos personales", "transparencia", "ley 19/2013"),
    4: ("estatuto de autonomia", "organizacion territorial", "comunidad valenciana", "autonomia"),
    5: ("fuentes del derecho", "jerarquia normativa", "principios generales del derecho", "costumbre"),
    6: ("ley 39/2015", "procedimiento administrativo comun", "interesados", "capacidad de obrar", "registro electronico"),
    7: ("iniciacion del procedimiento", "instruccion del procedimiento", "terminacion del procedimiento", "silencio administrativo", "caducidad", "tramite de audiencia", "notificacion"),
    8: ("nulidad", "anulabilidad", "validez de los actos", "eficacia de los actos", "recurso de alzada", "recurso potestativo", "recursos administrativos"),
    9: ("prevencion de riesgos", "riesgos laborales", "seguridad y salud en el trabajo"),
    10: ("ley 40/2015", "regimen juridico del sector publico", "sector publico institucional", "organos administrativos"),
    11: ("regimen local", "provincia", "diputacion provincial", "ley 7/1985"),
    12: ("municipio", "poblacion", "padron municipal", "participacion ciudadana"),
    13: ("competencias municipales", "alcaldia", "pleno municipal", "junta de gobierno local", "organos municipales"),
    14: ("ordenanzas", "reglamentos de las entidades locales", "reglamento organico", "mayoria absoluta"),
    15: ("organos colegiados", "sesiones del pleno", "convocatoria y orden del dia", "acta de la sesion"),
    16: ("funcion publica", "personal funcionario", "personal al servicio", "situaciones administrativas", "empleado publico"),
    17: ("contratos del sector publico", "contratacion publica", "ley 9/2017"),
    18: ("licencias municipales", "servicios publicos locales", "actividad municipal"),
    19: ("haciendas locales", "ordenanzas fiscales", "tributos locales", "impuestos municipales"),
    20: ("igualdad efectiva", "violencia de genero", "igualdad entre mujeres y hombres"),
    21: ("piae", "plataforma integral de administracion electronica"),
}


def normalize(value: str) -> str:
    decomposed = unicodedata.normalize("NFD", value.casefold())
    return "".join(char for char in decomposed if unicodedata.category(char) != "Mn")


def question_text(record: dict[str, Any]) -> str:
    prompt = str(record.get("pregunta") or "")
    prompt = re.sub(r"^\s*T\d+(?:\+\d+)*\s*[-–:]?\s*", "", prompt, flags=re.IGNORECASE)
    options = record.get("opciones") or {}
    return normalize(" ".join([
        prompt,
        *(str(value) for value in options.values()),
    ]))


def classify_question(record: dict[str, Any]) -> int | None:
    text = question_text(record)
    prompt = normalize(str(record.get("pregunta") or ""))

    if "sector publico institucional" in prompt or "ley 40/2015" in prompt:
        return 10
    if "ley 39/2015" in prompt or "procedimiento administrativo comun" in prompt:
        if re.search(r"\b(?:nulidad|nulos?|anulabilidad|anulables?|recursos? administrativos?|recurso de alzada|recurso potestativo|validez|eficacia de los actos|ejecucion de los actos)\b", prompt):
            return 8
        if re.search(r"\b(?:silencio|caducidad|terminacion|iniciacion|instruccion|tramitacion|tramite de audiencia|resolucion expresa|plazo para resolver|notificacion|fase de prueba)\b", prompt):
            return 7
        article = re.search(r"\b(?:art(?:iculo)?s?|arts?)\.?\s*(\d+)", prompt)
        if article:
            number = int(article.group(1))
            if 35 <= number <= 40 or 47 <= number <= 52 or 97 <= number <= 126:
                return 8
            if 21 <= number <= 27 or 30 <= number <= 34 or 41 <= number <= 96:
                return 7
        if re.search(r"\b(?:nulidad|anulabilidad|recurso|validez|eficacia)\b", text):
            return 8
        return 6

    scores: Counter[int] = Counter()
    for topic_number, keywords in TOPIC_KEYWORDS.items():
        for keyword in keywords:
            if re.search(rf"(?<!\w){re.escape(normalize(keyword))}(?!\w)", text):
                scores[topic_number] += 1
    if not scores:
        return None
    best_topic, best_score = scores.most_common(1)[0]
    if best_score == 1 and len(scores) > 1:
        return None
    return best_topic


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true", help="Muestra cobertura sin modificar el JSON.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    data = json.loads(EXAM_PATH.read_text(encoding="utf-8"))
    questions = data.get("preguntas")
    if not isinstance(questions, list):
        raise ValueError(f"{EXAM_PATH} no contiene una lista de preguntas.")

    counts: Counter[int | str] = Counter()
    changed = 0
    for record in questions:
        topic_number = record.get("tema_numero")
        if topic_number is None:
            topic_number = classify_question(record)
            if topic_number is not None:
                changed += 1
                if not args.dry_run:
                    record["tema_numero"] = topic_number
        counts[topic_number if topic_number is not None else "sin clasificar"] += 1

    if not args.dry_run and changed:
        EXAM_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=4) + "\n", encoding="utf-8")
    print(f"{EXAM_PATH.name}: {dict(counts)}")
    print(f"{changed}/{len(questions)} preguntas clasificadas automáticamente.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
