import json
import re
from pathlib import Path

from pypdf import PdfReader


FUENTES = {
    "constitucion": "https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229",
    "estatuto": "https://www.boe.es/buscar/act.php?id=BOE-A-2006-6472",
    "consell": "https://dogv.gva.es/datos/1983/12/30/pdf/1983_803153.pdf",
    "union": "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:12012E/TXT",
    "igualdad": "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6115",
    "violencia": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-21760",
    "igualdad_valenciana": "https://dogv.gva.es/datos/2003/04/04/pdf/2003_3695.pdf",
    "lgtbi": "https://www.boe.es/buscar/act.php?id=BOE-A-2023-5366",
    "transparencia": "https://www.boe.es/buscar/act.php?id=BOE-A-2013-12887",
    "datos": "https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673",
    "prl": "https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292",
    "lpac": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565",
    "lrjsp": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566",
    "contratos": "https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902",
    "funcion_publica": "https://dogv.gva.es/datos/2021/04/20/pdf/2021_4192.pdf",
    "condiciones": "https://dogv.gva.es/datos/2019/03/31/pdf/2019_3214.pdf",
    "presupuesto": "https://dogv.gva.es/datos/2015/02/12/pdf/2015_1091.pdf",
    "administracion_electronica": "https://dogv.gva.es/datos/2025/04/17/pdf/2025_11071_es.pdf",
    "atencion": "https://dogv.gva.es/datos/2025/02/28/pdf/2025_3723_es.pdf",
    "seguridad": "https://dogv.gva.es/datos/2013/12/10/pdf/2013_11769.pdf",
    "programa": "https://dogv.gva.es/datos/2026/03/27/pdf/2026_8071_es.pdf",
    "windows": "https://support.microsoft.com/es-es/windows",
    "office": "https://support.microsoft.com/es-es/office",
}

METADATOS_PREGUNTAS = {
    1: (23, "programa"),
    2: (20, "atencion"),
    3: (14, "contratos"),
    4: (24, "seguridad"),
    5: (15, "funcion_publica"),
    6: (19, "administracion_electronica"),
    7: (17, "presupuesto"),
    8: (20, "atencion"),
    9: (18, "presupuesto"),
    10: (15, "funcion_publica"),
    11: (19, "administracion_electronica"),
    12: (15, "funcion_publica"),
    13: (12, "lpac"),
    14: (16, "condiciones"),
    15: (20, "atencion"),
    16: (15, "funcion_publica"),
    17: (18, "presupuesto"),
    18: (17, "presupuesto"),
    19: (14, "contratos"),
    20: (14, "contratos"),
    21: (16, "condiciones"),
    22: (22, "office"),
    23: (17, "presupuesto"),
    24: (16, "condiciones"),
    25: (18, "presupuesto"),
    26: (12, "lpac"),
    27: (11, "lpac"),
    28: (13, "lrjsp"),
    29: (17, "presupuesto"),
    30: (20, "atencion"),
    31: (14, "contratos"),
    32: (21, "windows"),
    33: (21, "windows"),
    34: (11, "lpac"),
    35: (13, "lrjsp"),
    36: (13, "lrjsp"),
    37: (15, "funcion_publica"),
    38: (17, "presupuesto"),
    39: (12, "lpac"),
    40: (11, "lpac"),
    41: (15, "funcion_publica"),
    42: (17, "presupuesto"),
    43: (19, "administracion_electronica"),
    44: (18, "presupuesto"),
    45: (23, "office"),
    46: (16, "condiciones"),
    47: (19, "administracion_electronica"),
    48: (14, "contratos"),
    49: (13, "lrjsp"),
    50: (19, "administracion_electronica"),
    51: (21, "windows"),
    52: (12, "lpac"),
    53: (11, "lpac"),
    54: (13, "lrjsp"),
    55: (22, "office"),
    56: (13, "lrjsp"),
    57: (12, "lpac"),
    58: (15, "funcion_publica"),
    59: (12, "lpac"),
    60: (20, "atencion"),
    61: (11, "lpac"),
    62: (14, "contratos"),
    63: (24, "seguridad"),
    64: (23, "office"),
    65: (11, "lpac"),
    66: (1, "constitucion"),
    67: (7, "union"),
    68: (9, "transparencia"),
    69: (8, "igualdad"),
    70: (7, "union"),
    71: (4, "estatuto"),
    72: (8, "lgtbi"),
    73: (6, "consell"),
    74: (6, "consell"),
    75: (3, "constitucion"),
    76: (7, "union"),
    77: (8, "violencia"),
    78: (2, "constitucion"),
    79: (3, "constitucion"),
    80: (2, "constitucion"),
    81: (2, "constitucion"),
    82: (10, "prl"),
    83: (8, "igualdad_valenciana"),
    84: (2, "constitucion"),
    85: (6, "consell"),
    86: (1, "constitucion"),
    87: (6, "consell"),
    88: (4, "estatuto"),
    89: (4, "estatuto"),
    90: (6, "consell"),
    91: (9, "datos"),
    92: (10, "prl"),
    93: (4, "estatuto"),
    94: (5, "consell"),
    95: (9, "transparencia"),
}


def extraer_preguntas(ruta_pdf):
    reader = PdfReader(ruta_pdf)
    texto = "\n".join((pagina.extract_text() or "") for pagina in reader.pages)

    inicio_cuestionario = re.search(r"(?:^|\n)(1)\.\s+", texto)
    if not inicio_cuestionario:
        raise ValueError("No se encontró el inicio del cuestionario.")

    texto_plantilla = texto[:inicio_cuestionario.start()]
    respuestas = {
        int(numero): letra
        for numero, letra in re.findall(r"\b(1?\d{1,2}|9[0-5])\s+([A-D])\b", texto_plantilla)
    }
    cuerpo = texto[inicio_cuestionario.start():]
    coincidencias = list(re.finditer(r"(?:^|\n)(\d{1,3})\.\s+", cuerpo))

    preguntas = []
    numeros_vistos = set()
    for indice, coincidencia in enumerate(coincidencias):
        numero = int(coincidencia.group(1))
        if numero < 1 or numero > 95 or numero in numeros_vistos:
            continue
        numeros_vistos.add(numero)
        fin = coincidencias[indice + 1].start() if indice + 1 < len(coincidencias) else len(cuerpo)
        bloque = cuerpo[coincidencia.end():fin].strip()
        partes = re.split(r"\n\s*([A-D])\)\s+", bloque)
        enunciado = re.sub(r"\s+", " ", partes[0]).strip()
        opciones = {}
        for posicion in range(1, len(partes) - 1, 2):
            letra = partes[posicion].upper()
            texto_opcion = re.sub(r"\s+", " ", partes[posicion + 1]).strip()
            texto_opcion = re.split(r"\n\s*\d+\s*/\s*\d+", texto_opcion)[0].strip()
            opciones[letra] = texto_opcion
        if len(opciones) != 4:
            raise ValueError(
                f"La pregunta {numero} no tiene cuatro opciones válidas: {sorted(opciones)}"
            )
        letra = respuestas.get(numero)
        tema_numero, fuente = METADATOS_PREGUNTAS[numero]
        preguntas.append({
            "numero": numero,
            "pregunta": enunciado,
            "opciones": opciones,
            "respuesta_correcta": letra or "Anulada",
            "explicacion": (
                f"Respuesta correcta según la plantilla oficial: opción {letra}."
                if letra else "Pregunta anulada o sin respuesta en la plantilla oficial."
            ),
            "tema_numero": tema_numero,
            "fuente_oficial": FUENTES[fuente],
        })

    if len(preguntas) != 95:
        raise ValueError(f"Se esperaban 95 preguntas y se extrajeron {len(preguntas)}.")
    return preguntas


def procesar_examen(ruta_pdf, ruta_json):
    preguntas = extraer_preguntas(ruta_pdf)
    ruta_json.parent.mkdir(parents=True, exist_ok=True)
    ruta_json.write_text(
        json.dumps(preguntas, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    return preguntas


if __name__ == "__main__":
    base = Path(__file__).resolve().parent
    pdf = base / "EXAMENES" / "EXAMEN_AUXADMGVA_2026_L.pdf"
    json_salida = base / "EXAMENES" / "JSON" / "EXAMEN_AUXADMGVA_2026.json"
    procesar_examen(pdf, json_salida)
    print(f"Generado {json_salida}")