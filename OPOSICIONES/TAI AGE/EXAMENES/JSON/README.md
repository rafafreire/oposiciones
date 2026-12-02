# Importar preguntas de TAI AGE

Los JSON por año usan la misma estructura que los exámenes de Auxiliar GVA:

```json
[
  {
    "numero": 1,
    "pregunta": "Enunciado de la pregunta",
    "opciones": {
      "A": "Opción A",
      "B": "Opción B",
      "C": "Opción C",
      "D": "Opción D"
    },
    "respuesta_correcta": "A",
    "explicacion": null,
    "tema_numero": 1,
    "fuente_oficial": ""
  }
]
```

Rellena `plantilla_importacion.csv` con material que tengas permiso para usar y ejecuta desde la raíz del repositorio:

```sh
python scripts/import_tai_exam_questions.py --input preguntas.csv --year 2025
```

También acepta como entrada una lista JSON con la misma estructura. El resultado se guarda como `EXAMEN_TAIAGE_<año>.json`. Para reemplazar un archivo que ya tenga preguntas, añade `--overwrite`. Los números de tema válidos son del 1 al 34; deja `tema_numero` vacío si aún no has clasificado una pregunta. Usa `Anulada` o deja la respuesta vacía si no hay una opción correcta puntuable.

El importador valida los campos, normaliza las letras de respuesta a mayúsculas y ordena las preguntas por número. No extrae ni transcribe contenido de los PDF.

## Generar JSON desde los PDF de examen

`scripts/build_tai_exam_json.py` procesa los cuestionarios y plantillas de respuesta TAI AGE disponibles (2018, 2019, 2022, 2024 y 2025). Usa `pdftotext` para documentos con texto y OCR local (`pdftoppm` y `tesseract`, idiomas español e inglés) para los escaneados:

```sh
python scripts/build_tai_exam_json.py
```

Para procesar solo un año, se puede indicar `--year 2018`; se permiten varios `--year`. El generador primero extrae y valida todas las preguntas y respuestas y luego escribe los JSON. No sustituye archivos con contenido salvo que se indique `--overwrite`.

Los exámenes con primera parte, supuestos y preguntas de reserva reinician la numeración en cada sección. Para mantener `numero` único, el JSON asigna numeración global y añade al comienzo de `pregunta` la sección y el número original. El tema y la explicación quedan en `null` porque no se deducen automáticamente del cuestionario.
