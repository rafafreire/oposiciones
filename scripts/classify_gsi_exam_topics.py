#!/usr/bin/env python3
"""Heuristically assign GSI AGE exam questions to syllabus topics."""

from __future__ import annotations

import argparse
import json
import re
import unicodedata
from collections import Counter
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
EXAM_DIRECTORY = ROOT / "OPOSICIONES" / "GSI AGE" / "EXAMENES" / "JSON"
TOPIC_KEYWORDS: dict[int, tuple[str, ...]] = {
    1: ("constitucion", "corona", "rey", "sucesion al trono", "regencia"),
    2: ("cortes generales", "congreso de los diputados", "senado", "diputacion permanente", "tribunal constitucional", "defensor del pueblo"),
    3: ("gobierno", "consejo de ministros", "presidente del gobierno", "mocion de censura", "cuestion de confianza"),
    4: ("transparencia", "acceso a la informacion publica", "agenda 2030", "objetivos de desarrollo sostenible", "buen gobierno"),
    5: ("igualdad", "violencia de genero", "discapacidad", "dependencia", "lgtbi", "no discriminacion"),
    6: ("firma electronica", "identidad electronica", "dni electronico", "dnie", "eidas", "certificado electronico"),
    7: ("proteccion de datos", "rgpd", "datos personales", "delegado de proteccion", "derechos digitales"),
    8: ("ley 39/2015", "ley 40/2015", "trebep", "estatuto basico del empleado", "procedimiento administrativo", "regimen juridico del sector publico"),
    9: ("administracion electronica", "sede electronica", "ens", "eni", "interoperabilidad", "esquema nacional de seguridad", "esquema nacional de interoperabilidad", "norma tecnica de interoperabilidad"),
    10: ("cooperacion entre administraciones", "servicios comunes", "plataforma de validacion", "sara", "red sara", "interconexion de redes", "infraestructuras comunes"),
    11: ("procesador", "mimd", "flynn", "computacion en la nube", "superordenador", "arquitectura de computadores", "memoria cache", "arquitectura escalable"),
    12: ("sistema operativo", "windows", "linux", "unix", "planificacion de procesos", "memoria virtual", "sistema de archivos"),
    13: ("lenguaje de programacion", "paradigma de programacion", "compilador", "interprete", "programacion funcional", "programacion estructurada"),
    14: ("inteligencia de negocios", "cuadro de mando", "sistema de soporte a decisiones", "oltp", "olap", "almacen de datos", "data warehouse"),
    15: ("ansi/sparc", "base de datos relacional", "gestor de bases de datos", "sql", "clave primaria", "clave ajena", "normalizacion de bases"),
    16: ("cliente-servidor", "cliente servidor", "arquitectura multicapa", "servicio web", "soap", "rest", "interoperabilidad de componentes"),
    17: ("contenedor", "docker", "kubernetes", "microservicio", "orquestacion de contenedores"),
    18: ("tcp/ip", "modelo osi", "capa de red", "direccionamiento ip", "encaminamiento", "protocolo ip", "subred"),
    19: ("html", "xml", "sgml", "lenguaje de marca", "lenguaje de script", "javascript", "xhtml"),
    20: ("analisis de riesgos", "gestion de riesgos", "riesgo de los sistemas", "matriz de riesgos", "probabilidad e impacto"),
    21: ("auditoria informatica", "auditoria del ens", "auditoria de seguridad", "auditoria de proteccion de datos", "alcance de auditoria"),
    22: ("crm", "centro de contacto", "atencion a usuarios", "iv r", "ivr", "voice xml", "respuesta de voz interactiva"),
    23: ("ciberseguridad", "gestion de incidentes", "informatica forense", "analisis forense", "incidente de seguridad", "evidencia digital"),
    24: ("software libre", "software propietario", "licencia de software", "licencias de software", "propiedad intelectual", "proteccion juridica de los programas"),
    25: ("viabilidad del proyecto", "analisis de viabilidad", "presupuestacion", "costes del proyecto", "planificacion de proyectos informaticos"),
    26: ("gestion documental", "gestion de contenidos", "flujo de trabajo", "workflow", "sindicacion de contenidos", "spider", "seo", "posicionamiento en buscadores"),
    27: ("ciclo de vida", "ciclo de vida de los sistemas", "modelo en cascada", "modelo incremental", "espiral"),
    28: ("metodologia de desarrollo", "planificacion del desarrollo", "gestion de proyectos", "metodologia agil", "scrum", "kanban"),
    29: ("requisitos de software", "requerimientos", "especificacion de requisitos", "historias de usuario", "prototipos"),
    30: ("modelo relacional", "normalizacion", "concurrencia", "bloqueo de registros", "modelo entidad-relacion", "diseño de bases de datos"),
    31: ("estructura de datos", "algoritmo de ordenacion", "algoritmo de busqueda", "inteligencia artificial", "arbol binario", "tabla hash"),
    32: ("integracion continua", "devops", "generacion de codigo", "despliegue de aplicaciones", "documentacion tecnica", "manual de usuario"),
    33: ("pruebas de software", "datos de prueba", "plan de pruebas", "prueba de aceptacion", "prueba unitaria", "pruebas de hardware"),
    34: ("instalacion de sistemas", "mantenimiento de software", "cambio de sistemas", "migracion de sistemas", "post-implementacion"),
    35: ("orientacion a objetos", "orientado a objetos", "uml", "patron de diseño", "proceso unificado", "herencia", "polimorfismo"),
    36: ("java ee", "jakarta ee", "j2ee", "enterprise javabeans", "ejb", "servlet", "jsp"),
    37: (".net", "dotnet", "asp.net", "c sharp", "visual basic .net", "clr", "framework .net"),
    38: ("aplicacion web", "front-end", "frontend", "desarrollo web", "internacionalizacion", "localizacion de software", "protocolo http"),
    39: ("calidad del software", "metricas de software", "iso 25010", "iso 9126", "modelo de calidad", "aseguramiento de calidad"),
    40: ("accesibilidad", "usabilidad", "experiencia de usuario", "ux", "wcag", "diseño universal"),
    41: ("mineria de datos", "big data", "hadoop", "nosql", "procesamiento analitico", "mapreduce"),
    42: ("administracion de sistemas operativos", "administracion de windows", "administracion de linux", "active directory", "directorio activo"),
    43: ("administracion de bases de datos", "backup de base de datos", "oracle database", "administrador de bases de datos", "replicacion de bases de datos"),
    44: ("copia de seguridad", "backup", "recuperacion de datos", "mantenimiento de equipos", "gestion de incidencias", "restauracion de sistemas"),
    45: ("gestion de la configuracion", "control de versiones", "monitorizacion del rendimiento", "gestion de capacidad", "gestion de cambios"),
    46: ("almacenamiento", "san", "nas", "fibre channel", "iscsi", "raid", "virtualizacion del almacenamiento"),
    47: ("centro de procesamiento de datos", "cpd", "alta disponibilidad", "balanceo de carga", "recuperacion ante desastres", "virtualizacion de servidores"),
    48: ("fibra optica", "par trenzado", "cableado estructurado", "medio de transmision", "transmision inalambrica"),
    49: ("red local", "ethernet", "lan", "conmutador", "switch", "topologia de red", "protocolo de acceso"),
    50: ("administracion de redes locales", "snmp", "monitorizacion de red", "gestion de usuarios y dispositivos"),
    51: ("red de area extensa", "wan", "mpls", "sd-wan", "wdm", "protocolo de encaminamiento", "bgp"),
    52: ("red inalambrica", "wi-fi", "wifi", "802.11", "bluetooth", "espectro ensanchado", "punto de acceso"),
    53: ("seguridad perimetral", "vpn", "cortafuegos", "firewall", "criptografia", "firma digital", "seguridad en redes"),
    54: ("internet de las cosas", "iot", "arquitectura de internet", "protocolo dns", "servicios de internet"),
    55: ("ngn", "ims", "voip", "toip", "telefonia ip", "comunicaciones unificadas"),
    56: ("telefonia movil", "telefonia móvil", "5g", "4g", "3g", "2g", "mdm", "emm", "uem"),
    57: ("videoconferencia", "calidad de servicio", "qos", "sistema de videoconferencia", "protocolo h.323", "protocolo sip"),
}


def normalize(value: str) -> str:
    decomposed = unicodedata.normalize("NFD", value.casefold())
    return "".join(char for char in decomposed if unicodedata.category(char) != "Mn")


def question_text(record: dict[str, Any]) -> str:
    options = record.get("opciones") or {}
    return normalize(" ".join([
        str(record.get("pregunta") or ""),
        *(str(value) for value in options.values()),
    ]))


def classify_question(record: dict[str, Any]) -> int | None:
    text = question_text(record)
    scores: Counter[int] = Counter()
    for topic_number, keywords in TOPIC_KEYWORDS.items():
        for keyword in keywords:
            normalized = normalize(keyword)
            if re.search(rf"(?<!\w){re.escape(normalized)}(?!\w)", text):
                scores[topic_number] += 1
    if not scores:
        return None

    best_topic, best_score = scores.most_common(1)[0]
    if best_score == 1 and len(scores) > 1:
        return None
    return best_topic


def exam_files(years: list[str] | None = None) -> list[Path]:
    paths = sorted(EXAM_DIRECTORY.glob("EXAMEN_GSI_*.json"))
    if years:
        selected = set(years)
        paths = [path for path in paths if path.stem.removeprefix("EXAMEN_GSI_") in selected]
    return paths


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--year", action="append", help="Año a procesar; puede repetirse.")
    parser.add_argument("--dry-run", action="store_true", help="Muestra cobertura sin modificar JSON.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    changed = total = 0
    for path in exam_files(args.year):
        questions = json.loads(path.read_text(encoding="utf-8"))
        counts: Counter[int | str] = Counter()
        file_changed = False
        for record in questions:
            total += 1
            topic_number = record.get("tema_numero")
            if topic_number is None:
                topic_number = classify_question(record)
                if topic_number is not None:
                    changed += 1
                    file_changed = True
                    if not args.dry_run:
                        record["tema_numero"] = topic_number
            counts[topic_number if topic_number is not None else "sin clasificar"] += 1
        if not args.dry_run and file_changed:
            path.write_text(json.dumps(questions, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"{path.stem.removeprefix('EXAMEN_GSI_')}: {dict(counts)}")
    print(f"{changed}/{total} preguntas clasificadas automáticamente.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
