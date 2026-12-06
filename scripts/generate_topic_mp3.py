#!/usr/bin/env python3
"""Generate downloadable Spanish MP3s from local GVA or TAI topic files."""

from __future__ import annotations

import argparse
import asyncio
import json
import re
from datetime import datetime, timezone
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
TEMARIO_ROOT = PROJECT_ROOT / "OPOSICIONES" / "AUX ADM GVA" / "TEMARIO"
AUDIO_DIR = PROJECT_ROOT / "assets" / "audio"


def topic_path(number: int, opposition: str = "gva") -> Path:
    if opposition == "tai-age":
        blocks = (
            [(number, "BLOQUE I") for number in range(1, 10)]
            + [(number, "BLOQUE II") for number in range(10, 16)]
            + [(number, "BLOQUE III") for number in range(16, 25)]
            + [(number, "BLOQUE IV") for number in range(25, 35)]
        )
        block = dict(blocks)[number]
        return PROJECT_ROOT / "OPOSICIONES" / "TAI AGE" / "TEMARIO" / block / f"Tema {number:02}.md"
    section = "PARTE GENERAL" if number <= 10 else "PARTE ESPECIFICA"
    return TEMARIO_ROOT / section / f"TEMA {number:02}.md"


def markdown_to_speech(markdown: str) -> str:
    """Remove Markdown/UI markup while retaining the readable study text."""
    text = re.sub(r"(?m)^\[\[EXAM-REF:.*?\]\]\s*$", "", markdown)
    text = re.sub(r"\[\[HIGHLIGHT\]\](.*?)\[\[/HIGHLIGHT\]\]", r"\1", text, flags=re.S)
    text = re.sub(r"(?s)<!--.*?-->", " ", text)
    text = re.sub(r"!\[([^\]]*)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"\[([^\]]+)\]\((?:https?://|#)[^)]+\)", r"\1", text)
    text = re.sub(r"https?://\S+", "", text)
    text = re.sub(r"(?m)^\s*\|[-|: ]+\|\s*$", "", text)
    text = re.sub(
        r"(?m)^\s*\|(.+?)\|\s*$",
        lambda match: ". ".join(cell.strip() for cell in match.group(1).split("|") if cell.strip()),
        text,
    )
    text = re.sub(r"(?m)^\s*#{1,6}\s*", "", text)
    text = re.sub(r"(?m)^\s*(?:[-*+] |\d+[.)] )", "", text)
    text = re.sub(r"(?m)^\s*>\s?", "", text)
    text = re.sub(r"(?m)^\s*[-—_=]{3,}\s*$", "", text)
    text = re.sub(r"\*\*|__|~~|`{1,3}", "", text)
    text = re.sub(r"(?m)^\s*\[[ xX]\]\s*", "", text)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def update_manifest(opposition: str = "gva") -> None:
    prefix = "tai-" if opposition == "tai-age" else ""
    file_glob = f"{prefix}tema-*.mp3"
    available = sorted(
        int(match.group(1))
        for path in AUDIO_DIR.glob(file_glob)
        if (match := re.fullmatch(rf"{re.escape(prefix)}tema-(\d{{2}})\.mp3", path.name))
    )
    manifest = {
        "available": available,
        "generated_at": datetime.now(timezone.utc).isoformat(),
    }
    manifest_name = "tai-manifest.json" if opposition == "tai-age" else "manifest.json"
    (AUDIO_DIR / manifest_name).write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


async def generate(number: int, voice: str, rate: str, opposition: str = "gva") -> None:
    try:
        import edge_tts
    except ImportError as error:
        raise SystemExit("Falta edge-tts. Instala Python estandar con pip y ejecuta: py -m pip install -r scripts/requirements-audio.txt") from error

    source = topic_path(number, opposition)
    if not source.is_file():
        raise SystemExit(f"No se encuentra el archivo del Tema {number:02} de {opposition}: {source}")

    speech_text = markdown_to_speech(source.read_text(encoding="utf-8-sig"))
    if opposition == "tai-age":
        ui_line = re.compile(
            r"^\s*(?:\d+\s+(?:ley(?:es)?|artículos?)(?:\b|$)|\d+\s+de\s+\d+\s+artículos?\b|"
            r"Actualizado a?\b|Regístrate para recibir actualizaciones\b|Escuchar$|Configurar$|"
            r"Subir$|Elegir cuántas$|Hacer test\b|AA$|🔧|Aprovecha el transporte\b)",
            re.IGNORECASE,
        )
        speech_text = "\n".join(line for line in speech_text.splitlines() if not ui_line.match(line)).strip()
    if not speech_text:
        raise SystemExit(f"El Tema {number:02} no contiene texto para convertir.")

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    prefix = "tai-" if opposition == "tai-age" else ""
    destination = AUDIO_DIR / f"{prefix}tema-{number:02}.mp3"
    label = "TAI " if opposition == "tai-age" else ""
    print(f"Generando {label}Tema {number:02} ({len(speech_text.split())} palabras)...")
    await edge_tts.Communicate(speech_text, voice=voice, rate=rate).save(str(destination))
    update_manifest(opposition)
    print(f"Guardado: {destination.relative_to(PROJECT_ROOT)} ({destination.stat().st_size:,} bytes)")


def main() -> None:
    parser = argparse.ArgumentParser(description="Genera audios MP3 de Auxiliar GVA o TAI AGE.")
    parser.add_argument("--tema", type=int, help="Genera solo un tema. El rango depende de --oposicion.")
    parser.add_argument("--oposicion", choices=("gva", "tai-age"), default="gva", help="Oposición que se va a sintetizar.")
    parser.add_argument("--voz", default="es-ES-ElviraNeural", help="Voz de Edge TTS (por defecto: es-ES-ElviraNeural).")
    parser.add_argument("--velocidad", default="+0%", help="Velocidad de voz, por ejemplo +10%% o -10%%.")
    args = parser.parse_args()

    maximum = 34 if args.oposicion == "tai-age" else 24
    minimum = 1 if args.oposicion == "tai-age" else 12
    default_numbers = range(1, 35) if args.oposicion == "tai-age" else range(12, 25)
    numbers = [args.tema] if args.tema is not None else list(default_numbers)
    if any(number < minimum or number > maximum for number in numbers):
        parser.error(f"--tema debe estar entre {minimum} y {maximum}")

    async def run_all() -> None:
        for number in numbers:
            await generate(number, args.voz, args.velocidad, args.oposicion)

    asyncio.run(run_all())


if __name__ == "__main__":
    main()
