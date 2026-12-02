# Comparativa de oposiciones y propuesta de evolución

Este documento resume qué contenidos y funciones ofrece cada variante de OpoGVA y compara su experiencia de estudio con **Auxiliar Administrativo GVA**, utilizada como referencia por ser la que reúne más herramientas de seguimiento y práctica. Es una fotografía de la aplicación actual, no una afirmación de que todas las oposiciones deban tener exactamente las mismas funciones.

El progreso se guarda en el navegador mediante `localStorage`, separado por oposición. No hay cuentas ni sincronización entre dispositivos. Los exámenes antiguos, las plantillas provisionales y los bancos didácticos deben interpretarse según su fuente y convocatoria; no necesariamente representan las bases vigentes.

La secuencia concreta de implantación está en la [Hoja de ruta para homogeneizar OpoGVA](./HOJA_DE_RUTA_HOMOGENEIZACION.md).

## Referencia: Auxiliar Administrativo GVA

La variante de [Auxiliar GVA](./index.html) es el punto de comparación funcional:

- **Temario:** 24 temas en parte general y especial, con acceso al contenido, materiales de estudio y fuentes.
- **Seguimiento:** progreso por tema, autoevaluación, marca de lectura y resumen de avance por bloques.
- **Práctica:** preguntas por tema y cuestionarios de 2018, 2021, 2022 y 2023; permite elegir el alcance y el tamaño del test.
- **Corrección:** resultado inmediato, explicación y referencia cuando están disponibles.
- **Repaso e historial:** conserva preguntas falladas para repasarlas y muestra historial de hasta 20 intentos.
- **Audio:** sección de disponibilidad y descarga de MP3 cuando se han generado; lectura en voz alta de preguntas con la voz del navegador.

Es una referencia útil para las funciones comunes de estudio, pero no es el modelo obligatorio para los apuntes, la estructura de exámenes o las fuentes particulares de cada convocatoria.

## Qué ofrece cada oposición

### Auxiliar Administrativo GVA (C2)

**Página:** [index.html](./index.html)

24 temas; práctica por tema; tests y exámenes de 2018, 2021, 2022 y 2023; avance, autoevaluación, lectura, repaso de fallos e historial. Incluye materiales de estudio, fuentes y una sección de audio con MP3 disponibles. Es la variante de referencia descrita arriba.

### Administrativo GVA (C1)

**Página:** [admin-gva.html](./admin-gva.html)

35 temas de la convocatoria 58/26 (12 generales y 23 especiales), apuntes Markdown generados, esquemas, resúmenes y dos preguntas de práctica por tema. Ofrece tests y exámenes de 2019, 2022, 2023 y 2025, progreso, autoevaluación y repaso de fallos. El selector de audio no ofrece una biblioteca activa para esta variante.

**Diferencia principal respecto a Auxiliar GVA:** el temario y los materiales son más extensos, pero no presenta la misma vista de historial de intentos ni la marca de lectura por tema. Sus preguntas oficiales y materiales deben mantenerse ligados a su convocatoria C1; no conviene reutilizar los contenidos C2 sin revisar la correspondencia.

### Auxiliar Administrativo AGE (C2)

**Página:** [age.html](./age.html)

28 temas en dos bloques; apuntes y lector de temas, además de esquemas y acceso a preguntas de exámenes anteriores por tema. Incluye diez cuestionarios archivados de 2008 a 2025. El material se puede practicar interactivamente cuando hay preguntas extraídas; las preguntas sin plantilla se muestran sin puntuación. Incluye avance, autoevaluación, marca de lectura, repaso de fallos y lectura en voz alta del tema. Los MP3 dependen de que se hayan generado.

**Diferencia principal respecto a Auxiliar GVA:** ofrece herramientas de lectura por tema comparables y un archivo amplio de exámenes, pero no muestra historial de intentos. La disponibilidad de puntuación depende de que exista una plantilla válida.

### Administrativo AGE (C1)

**Página:** [admin-age.html](./admin-age.html)

45 temas en seis bloques para el programa de 2026 y selector del programa archivado de 2025. Permite controlar progreso, lectura y autoevaluación, guardar notas por tema y consultar recursos locales. Incluye exámenes interactivos de 2025, modelos A y B, divididos por partes y supuestos; la plantilla disponible es provisional. También ofrece un archivo de exámenes y plantillas anteriores.

**Diferencia principal respecto a Auxiliar GVA:** destaca por las notas y por organizar la práctica según la estructura del examen, pero el resultado del examen interactivo queda en la sesión actual: no hay historial persistente ni sección de repaso de fallos. La puntuación debe identificarse como provisional mientras no haya plantilla definitiva.

### Auxiliar Administrativo · Ayuntamiento de València

**Página:** [valencia.html](./valencia.html)

21 temas en dos bloques y un banco de 208 preguntas vinculadas al cuestionario de 2025, con respuesta y explicación. Permite practicar el banco por tamaños o completo, consultar el PDF original, seguir el progreso y la autoevaluación, y repasar fallos. Los temas se abren en un lector con voz del navegador, velocidad y control de avance.

**Diferencia principal respecto a Auxiliar GVA:** cuenta con una experiencia sólida de test y lector, pero no con una marca específica de lectura, notas por tema ni historial persistente de intentos. El banco se concentra en el cuestionario disponible de 2025, no en varias convocatorias interactivas.

### Gestión de Sistemas e Informática AGE (GSI, A2)

**Página:** [gsi-age.html](./gsi-age.html)

57 temas en cuatro bloques y doce cuestionarios históricos en JSON, con documentación oficial y enlaces a cuestionarios y plantillas del INAP. Los tests se pueden filtrar por examen y el sistema distingue preguntas con plantilla de las que deben practicarse sin puntuación. Permite seguir el estado de cada tema, leer preguntas en voz alta y abrir un lector de temas con controles de escucha.

**Diferencia principal respecto a Auxiliar GVA:** el temario y el archivo de cuestionarios son amplios, pero el seguimiento se limita al estado del tema; no hay autoevaluación por tema, marca de lectura, historial de intentos ni repaso persistente de errores.

### Técnico Auxiliar de Informática AGE (TAI, C1)

**Página:** [tai-age.html](./tai-age.html)

34 temas en cuatro bloques (9, 6, 9 y 10), con apuntes Markdown, estructura del proceso y enlaces a cuestionarios y respuestas PDF de 2018, 2019, 2022, 2024 y 2025. Incluye un banco didáctico original de una pregunta por tema, tests por tema, bloque o temario completo, progreso, autoevaluación, marca de lectura, estadísticas básicas y repaso de fallos. El banco didáctico no es oficial; los cuestionarios oficiales permanecen en PDF. La sección de audio informa que los MP3 no están generados.

**Diferencia principal respecto a Auxiliar GVA:** ya cuenta con seguimiento y repaso, pero no con historial de intentos ni con exámenes oficiales interactivos. El siguiente paso de los tests depende de disponer de preguntas verificadas y respuestas fiables; no se deben presentar las preguntas didácticas como oficiales.

## Comparación funcional

En las tablas, **Completo** significa que la función está disponible de forma directa; **Parcial** indica que existe, pero con menor alcance o depende de los materiales; **No** indica que no se ofrece en la experiencia actual. “—” significa que no es una comparación útil para esa variante o que la función no aplica a su fuente disponible.

### Estudio y seguimiento

| Función | Auxiliar GVA | Administrativo GVA | Auxiliar AGE | Administrativo AGE | València | GSI | TAI |
|---|---|---|---|---|---|---|---|
| Resumen del avance del temario | Completo | Completo | Completo | Parcial | Completo | Parcial | Completo |
| Estado del tema y autoevaluación | Completo | Completo | Completo | Completo | Completo | Parcial: solo estado | Completo |
| Marca de lectura del tema | Sí | No | Sí | Sí | No | No | Sí |
| Notas personales por tema | No | No | No | Sí | No | No | No |
| Acceso a apuntes o lector de temas | Completo | Apuntes y materiales | Lector y materiales | Parcial: alcance del programa y recursos | Lector completo | Lector separado | Archivos Markdown |

### Tests, exámenes y mejora

| Función | Auxiliar GVA | Administrativo GVA | Auxiliar AGE | Administrativo AGE | València | GSI | TAI |
|---|---|---|---|---|---|---|---|
| Tests interactivos | Por tema y examen | Por tema y examen | Preguntas extraídas disponibles | Examen 2025 | Banco de 208 preguntas | Cuestionarios JSON | Banco didáctico |
| Exámenes históricos interactivos | Varios años | Varios años | Parcial: banco extraído y PDFs | 2025 interactivo; archivo PDF | Cuestionario 2025 | Doce cuestionarios JSON | No: PDFs |
| Manejo de preguntas sin plantilla | Según el banco | Según el banco | Se practican sin puntuar | Se identifican como anuladas/sin clave | — | Se practican sin puntuar | — |
| Repaso persistente de fallos | Sí | Sí | Sí | No | Sí | No | Sí |
| Historial visible de intentos | Sí, hasta 20 | No | No | No | No | No | No |
| Audio o lectura en voz alta | MP3 disponibles y voz para preguntas | Voz para preguntas | Voz del tema; MP3 si se genera | Sin sección específica | Voz del tema y preguntas | Voz del tema y preguntas | Voz para preguntas; MP3 no generado |

Los alcances de test no son equivalentes: Auxiliar AGE y GSI dependen de preguntas extraídas de convocatorias con plantillas disponibles; Administrativo AGE presenta una clave provisional; y TAI utiliza preguntas didácticas propias mientras los exámenes oficiales se consultan en PDF.

## Propuesta para las siguientes fases

Las prioridades se ordenan por impacto y reutilización. Antes de implementar una función en todas las variantes, conviene comprobar que encaja con el programa, el tipo de examen y las fuentes de esa oposición.

### Fase 1 · Coherencia y fiabilidad de los materiales

- Mantener una ficha por oposición con convocatoria, fecha de actualización, temario, fuente oficial y estado de las plantillas (definitiva, provisional o inexistente).
- Comprobar enlaces y rutas publicadas para cada página, y que los mensajes expliquen cuándo un material no se puede puntuar.
- Mantener diferenciadas las preguntas oficiales, las preguntas extraídas con referencia y las preguntas didácticas, especialmente en TAI.

### Fase 2 · Seguimiento de estudio consistente

- Alinear el resumen de progreso y los controles por tema entre variantes: estado, autoevaluación y lectura cuando exista un material completo que leer.
- Añadir notas solo donde ayuden al estudio y donde puedan guardarse de forma clara; Administrativo AGE ya cubre este caso.
- Asegurar que el avance se conserva de forma independiente por oposición y documentar que es local al navegador.

### Fase 3 · Práctica, resultados e historial

- Añadir historial visible y estadísticas de intentos a las variantes que ya tienen tests interactivos, empezando por Administrativo GVA, Auxiliar AGE, València y TAI.
- Incorporar repaso persistente en Administrativo AGE y GSI, separando preguntas puntuables de las anuladas o sin plantilla.
- Unificar el resultado y la explicación de los tests sin tratar una clave provisional o una respuesta didáctica como una plantilla oficial.
- Convertir cuestionarios PDF en tests interactivos solo cuando las preguntas, opciones, respuesta y fuente se hayan transcrito y verificado.

### Fase 4 · Lectura, audio y accesibilidad

- Reutilizar controles consistentes para los lectores: navegación, velocidad, progreso y lectura en voz alta cuando el contenido lo permita.
- Mostrar de forma uniforme si un MP3 está disponible, no se ha generado o no se puede comprobar.
- Priorizar audio para temarios completos ya revisados; no bloquear la evolución de las demás funciones por la ausencia de MP3.
- Revisar teclado, etiquetas accesibles y uso en móvil en las siete variantes.

### Fase 5 · Validación y publicación continua

- Añadir una comprobación automatizada ligera de rutas internas, datos de navegación y estructura de los bancos de preguntas.
- Probar en navegador los flujos principales de cada variante: abrir un tema, iniciar un test, finalizarlo, recargar y verificar el progreso.
- Verificar que la publicación de GitHub Pages contiene las páginas, datos y materiales necesarios, incluidos los recursos que se cargan mediante `fetch`.

## Criterio para decidir qué igualar

La meta no es clonar Auxiliar GVA en todas las oposiciones. Conviene estandarizar la interfaz y el seguimiento que aporten valor general, y conservar las diferencias justificadas por las fuentes: ejercicios prácticos distintos, preguntas sin plantilla, exámenes en PDF, notas específicas o bancos didácticos. La prioridad debe ser que el usuario sepa qué está estudiando, de dónde procede cada respuesta y qué puede puntuar con fiabilidad.
