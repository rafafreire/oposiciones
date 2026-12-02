# Hoja de ruta para homogeneizar OpoGVA

## Objetivo

Que las siete oposiciones tengan una estructura y una experiencia de estudio comunes, con **paridad funcional con Auxiliar Administrativo GVA**. Cada variante conservará sus temarios, exámenes, fuentes y particularidades. La homogeneización no significa inventar contenidos ni presentar como oficiales preguntas didácticas o respuestas no verificadas.

Esta hoja de ruta define el estado objetivo y el orden sugerido de trabajo. El inventario actual por oposición está en [Comparativa de variantes y fases](./COMPARATIVA_VARIANTES_Y_FASES.md).

## Experiencia objetivo común

Todas las páginas deben compartir navegación, estilo, términos y comportamiento para estas áreas:

1. **Resumen:** avance del temario y de los tests, temas pendientes, aciertos, respuestas y preguntas por repasar.
2. **Temario:** filtro por bloque, acceso al material disponible y controles para marcar progreso, autoevaluación y lectura.
3. **Audios y lectura:** acceso consistente a lectura en voz alta y a MP3 cuando estén generados; indicar claramente la disponibilidad.
4. **Tests:** práctica por tema, bloque, temario completo y examen cuando haya preguntas verificadas; elegir tamaño cuando aplique.
5. **Exámenes:** cuestionarios y plantillas oficiales disponibles, con convocatoria, año y estado de la plantilla visibles.
6. **Repasar fallos:** cola persistente de preguntas puntuables falladas, con explicación y fuente; al resolverlas correctamente, se retiran de pendientes.
7. **Historial:** hasta 20 intentos recientes, con fecha, alcance, puntuación y acceso al detalle cuando los datos se conserven.

Además, se mantendrán las funciones adicionales existentes, como las notas por tema de Administrativo AGE, la selección de programas archivados y los lectores o ayudas particulares.

## Fases de trabajo

### Fase 0 · Cerrar el contrato funcional y el inventario

**Objetivo:** acordar qué significa “igual que Auxiliar GVA” y separar funciones de interfaz de disponibilidad de datos.

**Trabajo:**

- Convertir las siete áreas de la experiencia objetivo en una lista de aceptación común.
- Registrar por oposición: convocatoria y versión del temario, contenido disponible, banco de preguntas, exámenes, plantillas, audio y fuentes.
- Etiquetar cada pregunta/examen como oficial, transcrito desde una fuente oficial, didáctico, provisional, anulado o sin plantilla.
- Distinguir entre una función que existe y un recurso que aún no está disponible. Por ejemplo, la biblioteca de audio debe estar presente aunque muestre que todavía no hay MP3.

**Criterio para cerrar:** cada variante tiene un inventario con fuente y estado, y las decisiones de puntuación y contenido no dependen de suposiciones.

### Fase 1 · Unificar la estructura visual y la navegación

**Objetivo:** que aprender a usar una página permita usar las otras sin volver a descubrir su interfaz.

**Trabajo:**

- Alinear el orden y los nombres de las siete secciones, el resumen, el selector de oposición y los estados de navegación.
- Reutilizar la misma estructura de cabecera, navegación, tarjetas, filtros, avisos, botones y estados vacíos.
- Normalizar diseño adaptable, foco de teclado, etiquetas accesibles y controles para móvil.
- Mantener contenido y datos fuera de los componentes comunes; el diseño compartido no debe mezclar temarios ni bancos.

**Criterio para cerrar:** las siete páginas tienen la misma navegación y jerarquía visual, y cada opción enlaza a la oposición correcta en escritorio y móvil.

### Fase 2 · Homogeneizar el seguimiento del estudio

**Objetivo:** que todas las variantes permitan organizar el estudio con los controles de Auxiliar GVA.

**Trabajo:**

- Aplicar a cada tema: pendiente/en curso/estudiado, autoevaluación de 1 a 5 y marca de lectura.
- Presentar en el resumen el avance total y por bloque, temas pendientes y estadísticas de práctica.
- Mantener el progreso aislado por oposición y dispositivo.
- Migrar con cuidado las claves de `localStorage` existentes para conservar avances al actualizar; no reiniciar el progreso del usuario.
- Mantener las notas existentes de Administrativo AGE como una capacidad adicional.

**Criterio para cerrar:** se puede cambiar el estado, la valoración y la marca de lectura de un tema, recargar la página y recuperar esos valores; el resumen y las barras reflejan los cambios.

### Fase 3 · Unificar lectores, materiales y audio

**Objetivo:** ofrecer una forma coherente de abrir y escuchar los materiales de cada tema.

**Trabajo:**

- Usar controles consistentes para abrir el tema completo y, donde existan, esquema, resumen y preguntas relacionadas.
- Dar a cada variante un lector de tema con navegación clara y lectura en voz alta del navegador cuando el contenido lo permita.
- Incorporar una biblioteca de audio homogénea, con manifiesto y estado por tema: disponible, no generado o no comprobable.
- Ofrecer lectura en voz alta de preguntas y respuestas con controles comunes de disponibilidad y velocidad.
- Completar los apuntes desarrollados que falten antes de anunciar “tema completo”; un epígrafe del programa no sustituye al material de estudio.

**Criterio para cerrar:** cada tema que se presenta como material completo abre un lector utilizable; las funciones de audio indican su estado real y no muestran descargas rotas.

### Fase 4 · Unificar tests, exámenes y corrección

**Objetivo:** que todas las páginas usen los mismos flujos de práctica y de resultados, preservando la estructura propia de cada convocatoria.

**Trabajo:**

- Compartir la experiencia de selección, inicio, avance, respuesta, corrección y resultado.
- Permitir práctica por tema, bloque y temario completo según el banco disponible; ofrecer exámenes por convocatoria cuando hay preguntas digitalizadas y verificadas.
- Mostrar explicación, referencia oficial y enlace al documento fuente cuando existan.
- Mantener sin puntuación las preguntas anuladas o sin plantilla válida y explicar por qué.
- Identificar explícitamente las claves provisionales; no presentarlas como definitivas.
- Conservar el acceso a los PDF oficiales incluso cuando un examen no se haya convertido a formato interactivo.

**Criterio para cerrar:** tests de diferentes oposiciones comparten controles y resultados; el cálculo no puntúa preguntas anuladas o sin respuesta válida y permite volver al documento de origen.

### Fase 5 · Extender repaso e historial a las siete oposiciones

**Objetivo:** completar la capacidad de aprendizaje continuo de Auxiliar GVA en todas las variantes.

**Trabajo:**

- Persistir intentos recientes por oposición, con fecha, alcance, respuestas y resultado; limitar la vista a los 20 más recientes.
- Persistir fallos puntuables en una cola de repaso y eliminarlos solo tras responder correctamente en el repaso.
- Mantener estadísticas de respuestas y aciertos en el resumen.
- Decidir explícitamente cómo tratar preguntas sin plantilla y anuladas: se practican, pero no aumentan el número de aciertos o errores.
- Asegurar que un test abandonado no se guarda como intento completado; si se decide registrar abandonos, etiquetarlos de forma diferenciada.

**Criterio para cerrar:** terminar un test registra un intento; un fallo reaparece tras recargar; acertarlo en el repaso lo elimina; los intentos y fallos de una oposición no aparecen en otra.

### Fase 6 · Completar datos y brechas de cada variante

**Objetivo:** alcanzar paridad real sin degradar la precisión ni perder capacidades existentes.

| Variante | Brechas a cerrar para la paridad |
|---|---|
| **Administrativo GVA** | Añadir marca de lectura, historial visible y biblioteca de audio equivalente; conservar apuntes, esquemas, resúmenes y exámenes propios. |
| **Auxiliar AGE** | Añadir historial de intentos y presentación homogénea de la biblioteca de audio; preservar el tratamiento de preguntas sin plantilla y sus lectores. |
| **Administrativo AGE** | Añadir estadísticas generales de respuestas, repaso persistente e historial; proporcionar lector y materiales desarrollados por tema; conservar notas, selector de programa y división por partes/supuestos. |
| **Ayuntamiento de València** | Añadir marca de lectura, historial y biblioteca MP3; conservar el lector actual, el banco de 208 preguntas y la fuente de 2025. |
| **GSI AGE** | Añadir autoevaluación, marca de lectura, estadísticas, repaso e historial; conservar lector y cuestionarios históricos, sin puntuar preguntas sin plantilla. |
| **TAI AGE** | Añadir historial y biblioteca de audio con disponibilidad real; convertir exámenes oficiales a interactivos solo si se verifica la transcripción y la plantilla. Mantener el banco actual marcado como didáctico. |

**Criterio para cerrar:** cada fila satisface la lista funcional común, o su única limitación pendiente está explicada por falta real de contenido y no se oculta al usuario.

### Fase 7 · Validación cruzada y publicación

**Objetivo:** evitar que las páginas se separen de nuevo y asegurar que la experiencia funcione publicada.

**Trabajo:**

- Automatizar comprobaciones de navegación, enlaces locales, estructura de bancos y correspondencia pregunta/plantilla.
- Probar en las siete variantes: abrir un tema, marcar progreso y lectura, iniciar y completar un test, revisar un fallo, consultar historial y recargar.
- Comprobar el resultado en GitHub Pages, incluidos JSON, apuntes, PDF y manifiestos cargados por `fetch`.
- Añadir una lista de regresión común para cualquier cambio en componentes compartidos.

**Criterio para cerrar:** todas las pruebas comunes pasan localmente y en el sitio publicado, y una actualización no rompe el progreso anterior.

## Orden recomendado de implantación

1. **Primera entrega: Administrativo GVA.** Comparte la base de Auxiliar GVA y permite validar rápidamente la estructura común, lectura por tema, historial y audio.
2. **Segunda entrega: València y Auxiliar AGE.** Sus bancos y lectores permiten probar una práctica amplia, mientras Auxiliar AGE exige validar correctamente preguntas sin plantilla.
3. **Tercera entrega: TAI.** Completar controles comunes y audio; mantener clara la separación entre banco didáctico y exámenes oficiales en PDF.
4. **Cuarta entrega: GSI y Administrativo AGE.** Resolver los casos de varios cuestionarios, preguntas no puntuables, plantillas provisionales, notas y exámenes divididos por partes.
5. **Cierre transversal:** validar las siete variantes, confirmar conservación del progreso y publicar solo después de comprobar las rutas y recursos.

El orden puede ajustarse según disponibilidad de materiales, pero no se deben saltar las fases de contrato, datos y validación. Cada entrega debe mejorar la experiencia sin falsear el estado de una convocatoria ni perder progreso guardado.

## Reglas para mantener la homogeneidad

- Cambiar un componente común una sola vez y verificarlo en las siete oposiciones.
- Mantener datos, fuentes, estado de plantillas y particularidades del examen en la configuración propia de cada variante.
- No crear contenido oficial ni convertir un PDF a test puntuable sin revisar pregunta, opciones, respuesta y fuente.
- Mostrar con claridad si una función no está disponible por falta de recursos; evitar botones que aparenten funcionar.
- Preservar todas las capacidades actuales que sean específicas y útiles, además de alcanzar las comunes.
