#!/usr/bin/env python3
"""Assign TAI AGE official exam questions to the 34 syllabus topics."""

from __future__ import annotations

import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
JSON_DIRECTORY = ROOT / "OPOSICIONES" / "TAI AGE" / "EXAMENES" / "JSON"
YEARS = (2018, 2019, 2022, 2024, 2025)


RULES = (
    (5, ("igualdad", "género", "violencia", "lgtbi", "discapacidad", "dependencia", "mujer")),
    (7, ("datos personales", "rgpd", "protección de datos", "derechos digitales", "tratamiento de datos")),
    (6, ("dni electrónico", "dnie", "firma electrónica", "identidad electrónica", "certificado", "firma")),
    (8, ("administración electrónica", "procedimiento electrónico", "ens", "eni", "nacional de seguridad", "interoperabilidad")),
    (9, ("identificación", "sede electrónica", "registro electrónico", "notificación", "interconexión", "servicios comunes")),
    (4, ("trebep", "empleado público", "personal funcionario", "personal laboral", "transparencia", "agenda 2030", "presupuesto")),
    (2, ("cortes generales", "congreso", "senado", "diputación permanente", "tribunal constitucional", "defensor del pueblo")),
    (3, ("gobierno", "presidente del gobierno", "consejo de ministros", "cuestión de confianza", "moción de censura")),
    (1, ("constitución", "rey", "corona", "sucesión al trono")),

    (18, (" sql ", " select ", " insert ", " update ", " delete ", " procedimiento almacenado", "disparador", " trigger")),
    (16, ("normalización", "modelo entidad-relación", "entidad relación", "clave ajena", "cardinalidad")),
    (19, ("orientada a objetos", "encapsulación", "herencia", "polimorfismo", "uml")),
    (20, ("java ee", "jakarta ee", "java", "jvm", ".net", "c#")),
    (17, ("lenguaje de programación", "compilador", "intérprete", "interprete", "código fuente")),
    (14, ("base de datos", "sistema gestor", "sgbd", "clave primaria", "transacción", "sql")),
    (15, ("inteligencia artificial", "machine learning", "aprendizaje automático", "inteligencia de negocio", "big data")),
    (12, ("estructura de datos", "algoritmo", "fichero", "pila", "cola", "árbol", "grafo")),
    (13, ("sistema operativo", "windows", "linux", "unix", "android", "ios", "procesos")),
    (10, ("cpu", "procesador", "memoria", "placa base", "arquitectura von neumann", "microprocesador")),
    (11, ("periférico", "impresora", "monitor", "pantalla", "teclado", "disco", "ram")),

    (23, ("accesibilidad", "usabilidad", "wcag", "etiqueta", "contraste")),
    (21, ("cliente-servidor", "cliente servidor", "servicio web", "rest", "soap", "arquitectura de capas")),
    (22, ("html", "xml", "css", "javascript", "php", "aplicación web", "pagina web", "página web")),
    (24, ("git", "github", "repositorio", "control de versiones", "metodología", "scrum", "devops")),

    (27, ("correo", "smtp", "imap", "pop3", "contenedor", "docker", "kubernetes", "microservicio")),
    (26, ("copia de seguridad", "backup", "restauración", "virtualización", "hipervisor", "máquina virtual")),
    (25, ("daemon", "servicio", "administración del sistema", "directorio activo", "software de base")),
    (28, ("vlan", "conmutador", "switch", "red local", "lan")),
    (29, ("criptografía", "hash", "certificado", "cpd", "seguridad de los sistemas", "cifrado")),
    (30, ("fibra óptica", "cable coaxial", "par trenzado", "medio de transmisión", "radiocomunicaciones")),
    (31, ("tcp/ip", "modelo osi", "ip ", " protocolo", "direccionamiento", "encaminamiento")),
    (32, ("dns", "dhcp", "ntp", "http", "smtp", "internet")),
    (33, ("vpn", "seguridad en redes", "firewall", "túnel", "cortafuegos", "intrusión")),
    (34, ("topología", "ethernet", "dirección mac", "roja local", "redes locales")),
)


def clean_text(record: dict) -> str:
    question = record.get("pregunta") or record.get("enunciado") or ""
    options = record.get("opciones") or {}
    option_text = " ".join(str(value) for value in options.values())
    text = f" {question.lower()} {option_text.lower()} "
    text = text.replace("“", " ").replace("”", " ")
    return re.sub(r"\s+", " ", text)


def classify(record: dict) -> int | None:
    text = clean_text(record)
    matches: list[tuple[int, int]] = []
    for topic, keywords in RULES:
        score = sum(text.count(keyword) for keyword in keywords)
        if score:
            matches.append((score, topic))
    if matches:
        matches.sort(reverse=True)
        best_score, best_topic = matches[0]
        tied = [topic for score, topic in matches if score == best_score]
        if len(tied) == 1:
            return best_topic

    section = str(record.get("seccion") or "").lower()
    if "supuesto i" in section or "[supuesto i" in text:
        return 18
    if "supuesto ii" in section or "[supuesto ii" in text:
        return 29
    if "primera parte" in section or "[primera parte" in text:
        return 1
    return None


def records(data: object) -> list[dict]:
    if isinstance(data, list):
        return data
    if isinstance(data, dict) and isinstance(data.get("preguntas"), list):
        return data["preguntas"]
    return []


def main() -> int:
    updated = 0
    for year in YEARS:
        path = JSON_DIRECTORY / f"EXAMEN_TAIAGE_{year}.json"
        data = json.loads(path.read_text(encoding="utf-8"))
        changed = False
        for record in records(data):
            if record.get("tema_numero") is None:
                topic = classify(record)
                if topic is not None:
                    record["tema_numero"] = topic
                    changed = True
                    updated += 1
        if changed:
            path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Asignados {updated} temas a preguntas TAI.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
