#!/usr/bin/env python3
"""Bundle ADMIN GVA Markdown topics for the static web application."""
import base64
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TOPIC_ROOT = ROOT / "OPOSICIONES" / "ADMIN GVA" / "TEMARIO"
OUTPUT = ROOT / "js" / "admin-materials.js"


def main():
    topics = sorted(TOPIC_ROOT.glob("BLOQUE */TEMA *.md"))
    if len(topics) != 35:
        raise SystemExit(f"Expected 35 ADMIN GVA topics, found {len(topics)}")

    lines = ["window.topicMaterialB64=window.topicMaterialB64||{};"]
    for path in topics:
        number = int(path.stem.removeprefix("TEMA "))
        encoded = base64.b64encode(path.read_bytes()).decode("ascii")
        lines.append(f"window.topicMaterialB64['{number}']='{encoded}';")
    OUTPUT.write_text("\n".join(lines) + "\n", encoding="ascii")


if __name__ == "__main__":
    main()
