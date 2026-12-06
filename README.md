# OpoGVA · Preparación de oposiciones

Aplicación web estática para estudiar oposiciones administrativas e informáticas de la Generalitat Valenciana, la Administración General del Estado y el Ayuntamiento de València. Cada oposición tiene su propia pantalla y conserva el progreso por separado en el navegador.

## Acceso y uso

### Ejecutar en local

No hay que instalar dependencias. Desde la raíz del repositorio, inicia un servidor estático:

```bash
python3 -m http.server 8000
```

Abre <http://localhost:8000>. Se recomienda usar un servidor local en lugar de abrir el HTML como `file://`, porque algunas funciones cargan JSON y recursos mediante `fetch`.

### Navegar entre oposiciones

El desplegable **Oposición** de cada página enlaza las siete variantes:

1. Auxiliar administrativo GVA
2. Administrativo GVA
3. Auxiliar administrativo AGE
4. Administrativo AGE
5. Auxiliar administrativo del Ayuntamiento de València
6. Gestión de Sistemas e Informática AGE (GSI)
7. Técnico Auxiliar de Informática AGE (TAI)

El avance y los fallos se guardan en `localStorage`, con claves distintas por variante. Se conservan en el mismo navegador y dispositivo; no hay cuentas ni sincronización entre dispositivos.

Consulta la [comparativa de funciones por oposición](./COMPARATIVA_VARIANTES_Y_FASES.md) y la [hoja de ruta para homogeneizar las siete páginas](./HOJA_DE_RUTA_HOMOGENEIZACION.md).

## Variantes incluidas

| Oposición | Página | Temario y funciones |
|---|---|---|
| **Auxiliar administrativo GVA (C2)** | [`index.html`](./index.html) | 24 temas del Anexo IV, separados en parte general y especial; preguntas de práctica por tema; tests y exámenes de 2018, 2021, 2022 y 2023; seguimiento, historial, repaso de fallos y sección de audios. |
| **Administrativo GVA (C1)** | [`admin-gva.html`](./admin-gva.html) | 35 temas de la convocatoria 58/26 (12 generales y 23 especiales), apuntes Markdown, esquemas, resúmenes y dos preguntas de práctica por tema; tests y exámenes de 2019, 2022, 2023 y 2025; progreso, autoevaluación y repaso de fallos. |
| **Auxiliar administrativo AGE (C2)** | [`age.html`](./age.html) | 28 temas en Organización pública y Actividad administrativa y ofimática; visor de apuntes de los bloques I y II; tests con preguntas de exámenes archivados y acceso a diez cuestionarios PDF de 2008 a 2025. Las preguntas sin plantilla se practican sin puntuación. |
| **Administrativo AGE (C1)** | [`admin-age.html`](./admin-age.html) | 45 temas en seis bloques para la convocatoria 2026 y selector del programa archivado de 2025; avance, autoevaluación, lectura y notas por tema; exámenes interactivos de 2025 (modelos A y B) con plantillas provisionales; archivo histórico y recursos locales. |
| **Auxiliar administrativo · Ayuntamiento de València** | [`valencia.html`](./valencia.html) | 21 temas de los bloques I y II; banco de 208 preguntas de práctica, tests, examen PDF de 2025, progreso y repaso de fallos; lector de temas y materiales locales. |
| **Gestión de Sistemas e Informática AGE (GSI, A2)** | [`gsi-age.html`](./gsi-age.html) | Programa de 57 temas en cuatro bloques; doce cuestionarios históricos en JSON, documentación oficial y enlaces a cuestionarios y plantillas INAP; tests y seguimiento por tema. |
| **Técnico Auxiliar de Informática AGE (TAI, C1)** | [`tai-age.html`](./tai-age.html) | 34 temas en cuatro bloques (9, 6, 9 y 10); lector de apuntes con voz, velocidad ajustable, pausa, progreso y resaltado, descargas Markdown y MP3 (cuando se generan), esquema y resumen visual con infografía SVG, programa oficial archivado, tests didácticos y exámenes PDF históricos. |

### Funciones de estudio

- Resumen de progreso, temas pendientes y estadísticas de respuestas donde la variante lo ofrece.
- Seguimiento de temas estudiados y, según la oposición, estado de lectura, autoevaluación y notas.
- Tests por tema, bloque o programa completo en las variantes que disponen de banco de preguntas.
- Corrección, explicaciones y acceso a la fuente cuando están disponibles.
- Repaso de preguntas falladas; el acierto puede retirarlas de la lista.
- Historial de intentos en Auxiliar GVA.
- Lectura en voz alta de preguntas y opciones con la voz del navegador; lectores y audio MP3 solo en las variantes que muestran esos recursos.
- Diseño adaptable a móvil y escritorio.

## Datos y materiales

Los contenidos de estudio y los documentos se organizan por oposición dentro de [`OPOSICIONES/`](./OPOSICIONES/). Las pantallas y su código están en la raíz y en [`js/`](./js/); los estilos comunes están en [`css/styles.css`](./css/styles.css).

| Carpeta | Contenido |
|---|---|
| `OPOSICIONES/AUX ADM GVA/` | Temario, exámenes y materiales de Auxiliar GVA. |
| `OPOSICIONES/ADMIN GVA/` | Apuntes y recursos de Administrativo GVA. |
| `OPOSICIONES/AUX ADM AGE/` | Cuestionarios, plantillas y apuntes disponibles de Auxiliar AGE. |
| `OPOSICIONES/ADMIN AGE/` | Exámenes, preguntas, recursos y temarios de Administrativo AGE. |
| `OPOSICIONES/AUX ADM AYUNT VALENCIA/` | Temario, bases, cuestionario y banco de preguntas de València. |
| `OPOSICIONES/GSI AGE/` | Temario, cuestionarios históricos y documentos de GSI. |
| `OPOSICIONES/TAI AGE/` | 34 apuntes Markdown, programa PDF, exámenes y plantillas PDF de TAI. |

Los scripts auxiliares de generación de materiales y audio están en [`scripts/`](./scripts/). Las preguntas de práctica se distinguen de los cuestionarios oficiales. En particular, el test TAI inicial contiene **una pregunta didáctica por tema**; no es una transcripción de los exámenes oficiales, que se ofrecen en PDF.

## Fuentes y vigencia

Las páginas enlazan las convocatorias y organismos oficiales correspondientes (DOGV, Sede GVA, BOE, INAP, BOP y EUR-Lex, según la oposición). Las convocatorias y los exámenes históricos pueden no reflejar el programa vigente. Comprueba siempre las bases, el temario, las plantillas definitivas y la normativa aplicable antes de estudiar o puntuar un examen.

En TAI, la distribución de pruebas, los tiempos y los criterios de calificación dependen de la convocatoria: la pantalla enlaza el proceso selectivo del INAP y evita presentar las reglas de una convocatoria anterior como vigentes.

## Publicación en GitHub Pages

El flujo [`pages.yml`](./.github/workflows/pages.yml) publica el sitio al hacer `push` a `main` o al ejecutarlo manualmente con `workflow_dispatch`.

1. En GitHub, abre **Settings → Pages** y selecciona **GitHub Actions** como origen.
2. Sube los cambios a `main` o ejecuta el flujo **Publicar OpoGVA en GitHub Pages** desde **Actions**.
3. Cuando termine, consulta la URL publicada en **Settings → Pages**.

Durante la publicación se generan materiales web para Auxiliar GVA, el banco por tema de Auxiliar AGE y los apuntes de Administrativo GVA. El flujo prepara las páginas, los datos, los documentos y los apuntes requeridos por cada variante. Para regenerar los apuntes de Administrativo GVA localmente:

```bash
python scripts/generate_admin_materials.py
```

La generación de MP3 es opcional; consulta [`GENERAR_AUDIO_MP3.md`](./GENERAR_AUDIO_MP3.md).
