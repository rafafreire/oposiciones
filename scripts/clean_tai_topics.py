#!/usr/bin/env python3
"""Remove copied interface text and normalize headings in the TAI topic files."""

from __future__ import annotations

import argparse
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
TOPIC_ROOT = ROOT / "OPOSICIONES" / "TAI AGE" / "TEMARIO"
TOPIC_FILES = sorted(
    (*TOPIC_ROOT.glob("BLOQUE */Tema *.md"), *TOPIC_ROOT.glob("BLOQUE */TEMA *.md")),
    key=lambda path: int(re.search(r"\d+", path.stem).group()),
)
TOPIC_TITLE = re.compile(r"^#?\s*Tema\s+\d+\s*:\s*(.+)$", re.IGNORECASE)
TOPIC_SCOPE = re.compile(r"^>\s*\*\*Programa:\*\*\s*(.+)$")
UPDATE_DATE = re.compile(
    r"^(?:Temario de este tema actualizado el|Actualizado a?)\s+(.+?)(?:\.\s*Regístrate.*)?\.?$",
    re.IGNORECASE,
)
COUNTER = re.compile(
    r"^(?:\d+\s+ley(?:es)?|"
    r"\d+\s+artículos?(?: de tu programa| con preguntas de examen)?|"
    r"\d+\s+de\s+\d+\s+artículos?.*|"
    r"\d+\s+artículo(?:s)?\s+cay(?:ó|eron) en examen)$",
    re.IGNORECASE,
)
ARTICLE = re.compile(r"^Art\.\s*(\d+|preámbulo)\s*$", re.IGNORECASE)
EXAM_COUNT = re.compile(r"^·\s*(\d+)\s*$")
EXAM_CHANGE = re.compile(r"^\d{1,2}\s+de\s+\w+\s+de\s+\d{4}\s+·")
INTERFACE_LINE = re.compile(
    r"^(?:Escuchar|Configurar|Subir|AA|Audio:|Esta ley|Todo el tema|"
    r"Elegir cuántas|Hacer test\b|🔊 Aprovecha el transporte\b|"
    r"🔧 Elegir qué artículos entran|¿Quieres verla completa\b|"
    r"TAI Bloque\s+(?:[IVX]+|\d+)\s*·\s*Tema\s+\d+\s*$|"
    r"Son cambios en qué artículos forman parte de este tema\b)",
    re.IGNORECASE,
)


def _normalized(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", value.casefold().translate(
        str.maketrans("áéíóúüñ", "aeiouun")
    ))


def _clean_body(lines: list[str], title: str) -> list[str]:
    cleaned: list[str] = []
    title_key = _normalized(title)
    index = 0
    while index < len(lines):
        line = lines[index].strip()

        if not line:
            cleaned.append("")
            index += 1
            continue

        update = UPDATE_DATE.match(line)
        if update:
            cleaned.append(f"> **Actualizado:** {update.group(1).rstrip('.')}")
            index += 1
            continue

        if line.startswith("🆕 Qué ha cambiado en este tema"):
            cleaned.append("## Cambios recientes")
            index += 1
            continue

        if line.startswith("📝 ") or EXAM_CHANGE.match(line):
            cleaned.append(f"- {line}")
            index += 1
            continue

        if re.fullmatch(r"Art\.\s*0", line, re.IGNORECASE):
            index += 1
            continue

        exam_match = re.match(r"^Cayó en examen$", line, re.IGNORECASE)
        if exam_match:
            next_index = index + 1
            while next_index < len(lines) and not lines[next_index].strip():
                next_index += 1
            count = EXAM_COUNT.match(lines[next_index].strip()) if next_index < len(lines) else None
            if count:
                cleaned.append(f"> **Examen:** relacionado con {count.group(1)} preguntas oficiales.")
                index = next_index + 1
            else:
                cleaned.append("> **Examen:** relacionado con una pregunta oficial.")
                index += 1
            continue

        if COUNTER.match(line) or INTERFACE_LINE.match(line):
            index += 1
            continue

        if re.fullmatch(r"Actualizado a .+Regístrate para recibir actualizaciones.*", line, re.IGNORECASE):
            index += 1
            continue

        if re.fullmatch(r"(?:CE|LO\s+\d+/\d+)", line) and index + 1 < len(lines):
            following = lines[index + 1].strip()
            if re.match(r"^(?:Constitución|Ley Orgánica)\b", following, re.IGNORECASE):
                index += 1
                continue

        if line.casefold() == "título estructura":
            index += 1
            continue

        if title_key and _normalized(re.sub(r"^#\s*", "", line)) == title_key:
            index += 1
            continue

        if line.endswith(("…", "...")) and len(line) < 240:
            index += 1
            continue

        article = ARTICLE.match(line)
        if article:
            if article.group(1).casefold() == "preámbulo":
                cleaned.append("### Preámbulo")
            else:
                cleaned.append(f"### Artículo {article.group(1)}")
            index += 1
            continue

        if re.match(r"^(?:Título|Capítulo|Sección|Parte)\b", line, re.IGNORECASE):
            cleaned.append(f"#### {line}")
            index += 1
            continue

        if re.match(r"^(?:Ley(?: Orgánica)?\b|Real Decreto(?: Legislativo)?\b|"
                    r"Constitución(?: Española)?\b|Estatuto(?: de Autonomía)?\b|"
                    r"Reglamento(?: \(UE\))?\b)", line, re.IGNORECASE):
            cleaned.append(line if line.startswith("#") else f"## {line}")
            index += 1
            continue

        cleaned.append(line)
        index += 1

    compacted: list[str] = []
    for line in cleaned:
        if line or (compacted and compacted[-1]):
            compacted.append(line)
    while compacted and not compacted[0]:
        compacted.pop(0)
    while compacted and not compacted[-1]:
        compacted.pop()
    return compacted


def clean_topic_markdown(source: str, topic_number: int) -> str:
    lines = source.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    if len(lines) < 2:
        raise ValueError(f"El tema {topic_number:02} no contiene título y programa.")

    title_match = TOPIC_TITLE.match(lines[0].strip())
    if title_match:
        title = title_match.group(1).strip()
    else:
        existing_title = re.match(r"^#\s*Tema\s+\d+\s*:\s*(.+)$", lines[0].strip(), re.IGNORECASE)
        if not existing_title:
            raise ValueError(f"No se reconoce el título del tema {topic_number:02}.")
        title = existing_title.group(1).strip()

    scope_index = 2 if not lines[1].strip() and len(lines) > 2 else 1
    scope_match = TOPIC_SCOPE.match(lines[scope_index].strip())
    scope = scope_match.group(1).strip() if scope_match else lines[1].strip()
    heading = f"# Tema {topic_number}: {title}"
    output = [heading, "", f"> **Programa:** {scope}"]

    body = _clean_body(lines[scope_index + 1:], title)
    if body:
        output.extend(["", *body])
    return "\n".join(output) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Solo informa de los temas que necesitan limpieza.")
    args = parser.parse_args()

    changed = 0
    for path in TOPIC_FILES:
        number = int(re.search(r"\d+", path.stem).group())
        original = path.read_text(encoding="utf-8-sig")
        cleaned = clean_topic_markdown(original, number)
        if cleaned == original:
            continue
        changed += 1
        removed = max(0, len(original.splitlines()) - len(cleaned.splitlines()))
        print(f"{path.relative_to(ROOT)}: {removed} líneas redundantes")
        if not args.check:
            path.write_text(cleaned, encoding="utf-8")

    if len(TOPIC_FILES) != 34:
        raise RuntimeError(f"Se esperaban 34 temas TAI y se encontraron {len(TOPIC_FILES)}.")
    if args.check and changed:
        raise SystemExit(1)
    print(f"{changed} de 34 temas {'necesitan limpieza' if args.check else 'limpiados'}.")


if __name__ == "__main__":
    main()
