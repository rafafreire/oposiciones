Tema 6: Fundamentos de inteligencia artificial. Inteligencia de negocio
Fundamentos de inteligencia artificial, tecnologías asociadas y áreas de aplicación. Uso responsable y riesgos. Inteligencia de negocio y cuadros de mando. OLTP y OLAP.

1 ley
3 artículos
Temario de este tema actualizado el 30 de noviembre de 2026. Regístrate para recibir actualizaciones cuando la legislación cambie.

🆕 Qué ha cambiado en este tema (últimos 30 días)
30 de noviembre de 2026 · Se publicó este tema con su temario
Son cambios en qué artículos forman parte de este tema. Si una reforma cambia el texto de un artículo, se avisa aparte, en el propio artículo.


IA e inteligencia de negocio (teoría propia)
Inteligencia artificial e inteligencia de negocio (teoría propia)

3 artículos
Escuchar

Configurar
🔊 Aprovecha el transporte, conducción, gimnasio, paseos, deporte y rutinas diarias para escuchar las leyes — todo suma

AA
Hacer test de IA e inteligencia de negocio (teoría propia) →
🔧 Elegir qué artículos entran
Art. 1
Fundamentos de inteligencia artificial, tecnologías asociadas y áreas de aplicación
Concepto de inteligencia artificial y de sistema de IA
La inteligencia artificial (IA) es, según la RAE, la disciplina científica que se ocupa de crear programas informáticos que ejecutan operaciones comparables a las que realiza la mente humana, como el aprendizaje o el razonamiento lógico.

El Reglamento (UE) 2024/1689 (Reglamento de Inteligencia Artificial, DOUE de 12 de julio de 2024) define en su artículo 3.1 el «sistema de IA» como:

un sistema basado en una máquina que está diseñado para funcionar con distintos niveles de autonomía y que puede mostrar capacidad de adaptación tras el despliegue, y que, para objetivos explícitos o implícitos, infiere de la información de entrada que recibe la manera de generar resultados de salida, como predicciones, contenidos, recomendaciones o decisiones, que pueden influir en entornos físicos o virtuales.

Según su considerando 12, el rasgo principal es la capacidad de inferencia, y la definición no incluye los sistemas basados en normas definidas únicamente por personas para ejecutar operaciones automáticamente.

La definición europea se armonizó con la de la OCDE, cuya Recomendación sobre IA (22 de mayo de 2019) actualizó la definición de «sistema de IA» el 8 de noviembre de 2023 (la Recomendación se revisó de nuevo el 3 de mayo de 2024, sin cambiar esa definición): un sistema basado en una máquina que, para objetivos explícitos o implícitos, infiere, a partir de la entrada que recibe, cómo generar salidas (predicciones, contenidos, recomendaciones o decisiones) que pueden influir en entornos físicos o virtuales; los sistemas varían en sus niveles de autonomía y de adaptabilidad tras el despliegue.

IA específica (débil) e IA general (fuerte)
El Grupo de expertos de alto nivel sobre IA (Comisión Europea) distingue:

IA específica (o débil), también llamada estrecha: solo puede realizar una tarea concreta o un número reducido de ellas. Todos los sistemas de IA desplegados actualmente son ejemplos de IA específica.

IA general (o fuerte): sistema diseñado para realizar la mayoría de las actividades que pueden llevar a cabo los seres humanos. Exige capacidades no resueltas (sentido común, autoconciencia).

Enfoques: simbólico y conexionista o estadístico
El considerando 12 del Reglamento distingue las técnicas de aprendizaje automático, que aprenden de los datos, y las basadas en la lógica y el conocimiento, que infieren a partir de conocimientos codificados o de una representación simbólica.

IA simbólica: los sistemas expertos
Un sistema experto es un programa que simula la capacidad de decisión de un experto humano en un dominio restringido. Sus componentes nucleares son:

Base de conocimiento: hechos generales y reglas del dominio, normalmente «si… entonces» (if-then).

Base de datos global: los hechos del problema concreto.

Motor de inferencia: decide qué reglas y hechos aplicar, mediante el encadenamiento hacia delante (de los hechos a las conclusiones) y hacia atrás (del objetivo a los hechos que tendrían que ser ciertos).

Interfaz de usuario: recoge los datos y devuelve soluciones y explicaciones.

Ejemplo clásico: MYCIN (Stanford), basado en reglas.

IA conexionista y estadística
El aprendizaje resuelve problemas que no se pueden describir con reglas simbólicas (habla, imágenes) mediante un modelo numérico aprendido de los datos.

Aprendizaje automático
El aprendizaje automático (machine learning) es un subcampo de la IA. Sus enfoques más extendidos son tres:

Tipo	Con qué aprende	Tareas típicas
Supervisado	Ejemplos etiquetados: características + respuesta correcta (etiqueta)	Clasificación (una clase: spam / no spam) y regresión (un número: precio de una vivienda)
No supervisado	Datos sin etiquetar; busca patrones	Agrupamiento (clustering): reunir ejemplos parecidos
Por refuerzo	Señales de recompensa al actuar en un entorno	Aprender una política que maximice la recompensa acumulada (juegos, recomendación)
Entrenamiento, validación y prueba
Los datos se dividen en tres subconjuntos; cada ejemplo pertenece a uno solo:

Conjunto de entrenamiento: para entrenar el modelo (ajustar sus parámetros).

Conjunto de validación: primera evaluación del modelo entrenado; se usa varias veces mientras se ajusta.

Conjunto de prueba (test): reservado para la evaluación final con datos nunca vistos.

El sobreajuste (overfitting) se produce cuando el modelo se ajusta tan estrechamente a los datos de entrenamiento que falla al predecir datos nuevos. Se combate con regularización y con conjuntos de entrenamiento amplios y diversos.

Redes neuronales y aprendizaje profundo
Las redes neuronales se inspiran en el cerebro: unidades de procesamiento (neuronas) unidas por conexiones ponderadas (pesos), que el entrenamiento ajusta para minimizar la desviación entre el resultado esperado y el calculado.

Perceptrón: unidad que recibe uno o varios valores de entrada, aplica una función a la suma ponderada de las entradas y produce una única salida.

Función de activación (ReLU, sigmoide): permite aprender relaciones no lineales.

Capas: capa de entrada (las características), una o varias capas ocultas y capa de salida (la predicción).

Aprendizaje profundo (deep learning): redes con más de una capa oculta (redes profundas), que aprenden la relación entre entrada y salida en pasos sucesivos.

Arquitectura	Idea clave	Uso típico
CNN (red neuronal convolucional)	Al menos una capa convolucional; suele combinar capas convolucionales, de pooling y densas	Reconocimiento de imágenes
RNN (red neuronal recurrente)	Se ejecuta varias veces y las capas ocultas de una pasada alimentan la siguiente	Secuencias (texto, series temporales)
Transformer	Se basa solo en mecanismos de atención (autoatención), sin recurrencia ni convoluciones; codificador y/o decodificador	Lenguaje y, hoy, múltiples modalidades
El Transformer se presentó en 2017 en «Attention Is All You Need»; sin recurrencia es más paralelizable y se entrena en menos tiempo.

Tecnologías asociadas
Procesamiento del lenguaje natural (PLN): que el ordenador procese lo que un usuario dice o escribe; casi todo el PLN moderno se apoya en aprendizaje automático. La comprensión del lenguaje natural determina además la intención.

Visión artificial: interpretación de imágenes; el reconocimiento de imágenes clasifica objetos, patrones o conceptos en una imagen.

Reconocimiento de voz: percepción del habla, típico problema que se resuelve con aprendizaje y no con reglas.

Robótica: la «acción de la IA en el mundo físico» (IA integrada); integra percepción, razonamiento, acción y aprendizaje (vehículos autónomos, drones, manipuladores).

RPA (Robotic Process Automation): uso de software para realizar trabajo repetitivo basado en reglas en sustitución o ayuda de las personas. No es un robot físico.

IA generativa y modelos de lenguaje grandes
La IA generativa crea contenido complejo, coherente y original (texto, imágenes, audio, vídeo).

Modelo de lenguaje grande (LLM): modelo de lenguaje con un número muy elevado de parámetros; de manera informal, se llama así a cualquier modelo de lenguaje basado en Transformer. Los LLM predicen el siguiente token de una secuencia.

Token: unidad atómica con la que el modelo se entrena y predice: una palabra, un carácter o una subpalabra (raíz, prefijo o sufijo).

Prompt (instrucción): texto de entrada que condiciona el comportamiento del modelo; diseñarlo bien es la ingeniería de prompts.

RAG (Retrieval-Augmented Generation, generación aumentada por recuperación): técnica que fundamenta la respuesta del LLM en información recuperada de una fuente externa de conocimiento: combina una memoria paramétrica (el modelo) y otra no paramétrica (un índice de documentos, por ejemplo actualizados o propios de una organización). Mejora la exactitud y permite citar las fuentes.

Modelos fundacionales y de uso general. En la literatura técnica, un modelo fundacional se entrena con datos amplios a gran escala y es adaptable a una gran variedad de tareas. El Reglamento (UE) 2024/1689 no usa ese término; regula una figura próxima, el «modelo de IA de uso general» (art. 3.63): un modelo de IA, también uno entrenado con un gran volumen de datos utilizando autosupervisión a gran escala, que presenta un grado considerable de generalidad y es capaz de realizar de manera competente una gran variedad de tareas distintas, con independencia de cómo se introduzca en el mercado, y que puede integrarse en diversos sistemas o aplicaciones posteriores. Se excluyen los modelos usados para investigación, desarrollo o creación de prototipos antes de introducirse en el mercado.

Áreas de aplicación
Sanidad, comercio electrónico (recomendación), transporte (vehículos autónomos), atención ciudadana (asistentes) y los ámbitos sensibles del anexo III del Reglamento: biometría; infraestructuras críticas; educación y formación profesional; empleo; acceso a servicios privados esenciales y a servicios y prestaciones públicos esenciales; garantía del cumplimiento del Derecho; migración, asilo y control fronterizo; y administración de justicia y procesos democráticos.

La IA en la Administración pública española
Estrategia de Inteligencia Artificial 2024, aprobada por el Consejo de Ministros el 14 de mayo de 2024, para 2024-2025 y con 1.500 millones de euros. Tiene tres ejes y ocho palancas:
Reforzar las palancas clave del desarrollo de la IA: supercomputación, almacenamiento, modelos de lenguaje en castellano y lenguas cooficiales (ALIA) y talento.

Facilitar la expansión de la IA en el sector público y privado (palanca 5: IA en el sector público), con pymes y ciberseguridad.

IA transparente, responsable y humanística (palanca 8: funciones de la AESIA).

En la AGE: laboratorio de innovación de pilotos a través de la SGAD y servicios comunes reutilizables (cita como ejemplo el 060, asistente por voz con IA generativa).

AESIA (Agencia Española de Supervisión de Inteligencia Artificial): Estatuto en el Real Decreto 729/2023, de 22 de agosto; sede en A Coruña. Supervisa, asesora, conciencia y forma para aplicar la normativa de IA, y ejerce la inspección, comprobación y sanción que le atribuya la normativa europea.

Elegir cuántas
Hacer test Art. 1
Art. 2
Uso responsable y riesgos de la inteligencia artificial
IA fiable: las Directrices éticas de la Comisión Europea (2019)
El Grupo independiente de expertos de alto nivel sobre IA, creado por la Comisión Europea en junio de 2018, presentó el 8 de abril de 2019 las Directrices éticas para una IA fiable. Son no vinculantes. Según ellas, la IA fiable tiene tres componentes, que deben cumplirse durante todo el ciclo de vida del sistema:

Lícita: cumple todas las leyes y reglamentos aplicables.

Ética: respeta los principios y valores éticos.

Robusta: desde el punto de vista técnico y social.

Parten de cuatro principios éticos: respeto de la autonomía humana, prevención del daño, equidad y explicabilidad. Y los concretan en siete requisitos:

N.º	Requisito	Idea clave
1	Acción y supervisión humanas	La IA sirve a las personas y puede ser controlada por ellas
2	Solidez técnica y seguridad	Resiliencia, plan de contingencia, exactitud, fiabilidad y reproducibilidad
3	Gestión de la privacidad y de los datos	Protección de datos, calidad e integridad de los datos, acceso legítimo
4	Transparencia	Trazabilidad, explicación adaptada al destinatario, saber que se interactúa con una IA
5	Diversidad, no discriminación y equidad	Evitar sesgos injustos; accesibilidad
6	Bienestar social y ambiental	Sostenibilidad
7	Rendición de cuentas	Auditabilidad y vías de recurso
El considerando 27 del Reglamento (UE) 2024/1689 recoge expresamente estos siete principios.

Mecanismos de supervisión humana según las Directrices:

Participación humana (human-in-the-loop): intervención humana en todos los ciclos de decisión; en muchos casos ni posible ni deseable.

Control humano (human-on-the-loop): intervención durante el diseño y en el seguimiento del funcionamiento.

Mando humano (human-in-command): supervisar la actividad global del sistema y decidir cómo y cuándo usarlo, incluida la decisión de no usarlo o de ignorar lo que decida.

Principios de la OCDE y Recomendación de la UNESCO
La Recomendación de la OCDE sobre IA (22 de mayo de 2019, revisada en 2023 y el 3 de mayo de 2024) fue la primera norma intergubernamental sobre IA. No es jurídicamente vinculante. Tiene cinco principios basados en valores:

Crecimiento inclusivo, desarrollo sostenible y bienestar.

Respeto del Estado de Derecho, los derechos humanos y los valores democráticos, incluidas la equidad y la privacidad.

Transparencia y explicabilidad.

Robustez, seguridad y protección.

Rendición de cuentas.

Y cinco recomendaciones a los gobiernos: I+D; ecosistema inclusivo; gobernanza interoperable; capacidades humanas y mercado laboral; y cooperación internacional.

La Recomendación sobre la Ética de la IA de la UNESCO fue adoptada por su Conferencia General en noviembre de 2021, primer instrumento mundial en la materia. Tiene cuatro valores (derechos humanos y dignidad; diversidad e inclusión; florecimiento del medio ambiente y los ecosistemas; sociedades pacíficas, justas e interconectadas) y diez principios: proporcionalidad e inocuidad; seguridad y protección; equidad y no discriminación; sostenibilidad; privacidad y protección de datos; supervisión y decisión humanas; transparencia y explicabilidad; responsabilidad y rendición de cuentas; sensibilización y alfabetización; y gobernanza y colaboración adaptativas y de múltiples partes interesadas.

Principales riesgos
Riesgo	En qué consiste
Sesgos y discriminación	Si los datos de entrenamiento no son equilibrados o inclusivos, el sistema puede tomar decisiones injustas que favorezcan a unos grupos sobre otros
Alucinaciones	Contenido erróneo o falso afirmado con seguridad; el NIST las llama confabulaciones. Son consecuencia natural del diseño: el modelo genera salidas que aproximan la distribución estadística de sus datos
Opacidad («caja negra»)	Técnicas muy precisas pero opacas, en las que no es posible encontrar el motivo de una decisión. Lo contrario es la explicabilidad: que el sistema pueda explicar sus acciones
Privacidad	Fuga o uso no autorizado de datos personales o sensibles; decisiones automatizadas sobre personas
Ultrasuplantaciones (deepfakes)	Contenido de imagen, audio o vídeo generado o manipulado por una IA que se asemeja a personas, objetos, lugares, entidades o sucesos reales y puede inducir a pensar erróneamente que es auténtico o verídico (art. 3.60 del Reglamento (UE) 2024/1689)
Propiedad intelectual	Reproducción no autorizada de contenido protegido, exposición de secretos empresariales o plagio
Dependencia	Sesgo de automatización (preferir la recomendación de la máquina aunque se equivoque) y exceso de confianza
Riesgos de seguridad específicos de la IA:

Envenenamiento de datos (data poisoning): el atacante compromete el conjunto de datos de entrenamiento para manipular las salidas o el funcionamiento del modelo.

Ejemplos adversarios: entradas con perturbaciones pequeñas e intencionadas que hacen que el modelo dé una respuesta incorrecta con alta confianza.

Inyección de prompts: modificar la entrada para que el sistema se comporte de forma no prevista. Es directa si el atacante escribe el prompt malicioso al sistema, e indirecta si lo inyecta en datos que el sistema va a recuperar (una web o un documento).

Por la privacidad, el artículo 22 del RGPD reconoce el derecho a no ser objeto de una decisión basada únicamente en el tratamiento automatizado, incluida la elaboración de perfiles, que produzca efectos jurídicos o afecte significativamente de modo similar. En las Administraciones, la actuación administrativa automatizada (art. 41 de la Ley 40/2015) exige fijar antes el órgano competente para su definición, supervisión, control de calidad y auditoría, y el responsable a efectos de impugnación.

El enfoque basado en el riesgo del Reglamento (UE) 2024/1689
El Reglamento, modificado por el Reglamento (UE) 2026/1744 («Ómnibus digital sobre IA», DOUE de 24 de julio de 2026), define el riesgo (art. 3.2) como la combinación de la probabilidad de un perjuicio y su gravedad, y gradúa las obligaciones en cuatro niveles (presentación habitual de la Comisión; los modelos de IA de uso general tienen un régimen propio en el capítulo V):

Nivel	Tratamiento	Artículo
Inaceptable	Prácticas prohibidas: técnicas subliminales o manipuladoras, explotar vulnerabilidades, puntuación ciudadana, predecir delitos solo por perfiles, bases de reconocimiento facial por extracción no selectiva, reconocer emociones en el trabajo y en la educación, categorización biométrica de datos sensibles, identificación biométrica remota «en tiempo real» con fines policiales (salvo excepciones) y, desde el 2 de diciembre de 2026, generar imágenes, vídeos o audios íntimos o sexualmente explícitos de una persona identificable sin su consentimiento o material de abuso sexual de menores	Art. 5
Alto riesgo	Requisitos estrictos: sistemas que son componentes de seguridad de productos del anexo I, o que son ellos mismos esos productos, cuando deban someterse a evaluación de la conformidad por terceros, y ámbitos del anexo III (biometría, infraestructuras críticas, educación, empleo, servicios privados y públicos esenciales, cumplimiento del Derecho, migración y control fronterizo, justicia y procesos democráticos)	Art. 6
Riesgo de transparencia	Informar de que se interactúa con una IA; marcar el contenido sintético; hacer público que una ultrasuplantación es artificial	Art. 50
Mínimo	Sin obligaciones específicas por el riesgo (sí le alcanza el deber de alfabetización del art. 4); códigos de conducta voluntarios	Art. 95
Supervisión humana (art. 14). Los sistemas de alto riesgo se diseñan para que personas físicas puedan vigilarlos de manera efectiva mientras se usan, con interfaces humano-máquina adecuadas. El objetivo es prevenir o reducir al mínimo los riesgos para la salud, la seguridad o los derechos fundamentales, con medidas proporcionales al riesgo, a la autonomía y al contexto de uso.

Alfabetización (art. 4, redacción del Reglamento (UE) 2026/1744, «Ómnibus digital sobre IA»). Proveedores y responsables del despliegue adoptarán medidas para apoyar la promoción de la alfabetización en materia de IA de su personal y de quienes manejen los sistemas en su nombre. La obligación no exige garantizar un nivel específico de alfabetización de ninguna persona. La Comisión y los Estados miembros apoyan esos esfuerzos, en particular los de las pymes.

Aplicación (art. 113, modificado en 2026). Los capítulos I y II (disposiciones generales y prácticas prohibidas) se aplican desde el 2 de febrero de 2025, salvo las prohibiciones añadidas en 2026 (art. 5.1, letras b bis) y b ter)), que se aplican desde el 2 de diciembre de 2026. Los requisitos de alto riesgo se aplican desde el 2 de diciembre de 2027 (sistemas del anexo III) y el 2 de agosto de 2028 (productos del anexo I).

Marco de gestión de riesgos del NIST (AI RMF 1.0)
El NIST (Estados Unidos) publicó en enero de 2023 el AI Risk Management Framework (AI RMF 1.0), marco voluntario, no sectorial y aplicable a cualquier caso de uso. Fija las características de una IA fiable: válida y fiable; segura; protegida y resiliente; responsable y transparente; explicable e interpretable; con privacidad reforzada; y equitativa, con los sesgos dañinos gestionados. Su núcleo son cuatro funciones:

Función	Qué hace
GOVERN (gobernar)	Cultura de gestión del riesgo; transversal, se aplica a todas las etapas e impregna las otras tres
MAP (mapear)	Establece el contexto para enmarcar los riesgos de un sistema
MEASURE (medir)	Analiza, evalúa y monitoriza el riesgo con herramientas cuantitativas, cualitativas o mixtas; probar antes del despliegue y durante el uso
MANAGE (gestionar)	Asigna recursos a los riesgos mapeados y medidos; planes de respuesta, recuperación y comunicación de incidentes
En julio de 2024 añadió el perfil de IA generativa (AI 600-1).

Guías españolas
AESIA: ha publicado 16 guías de apoyo al cumplimiento del Reglamento, elaboradas en el sandbox regulatorio español de IA (introductorias, técnicas —gestión de riesgos, vigilancia humana, datos, transparencia, precisión, solidez, ciberseguridad…— y un manual de checklists). No son vinculantes.

AEPD: publicó el 27 de noviembre de 2025 su Política general interna para el uso de IA generativa, la primera de este tipo en el sector público, con casos de uso, análisis de riesgos, gobernanza y supervisión humana.

La Estrategia de IA 2024 dedica su eje 3 a una IA transparente, responsable y humanística.

Elegir cuántas
Hacer test Art. 2
Art. 3
Inteligencia de negocio y cuadros de mando. OLTP y OLAP
Concepto de inteligencia de negocio (BI)
Las tecnologías de inteligencia de negocio (Business Intelligence, BI) son las que ofrecen soporte para la mejora de las decisiones de negocio mediante la aportación de vistas históricas, actuales y predictivas de las operaciones de la organización. Analizan datos estructurados y procesos de negocio, habitualmente a partir de los datos recopilados en un almacén de datos (data warehouse).

Arquitectura de un sistema BI
Capa	Qué hace
Fuentes	Sistemas operacionales (OLTP) y otras fuentes internas y externas
ETL / ELT	Procesos que extraen, transforman y cargan los datos: los recopilan, agregan y consolidan
Almacén de datos y data marts	Repositorio integrado diseñado para el análisis y los informes
Capa de análisis	Modelo semántico y motores OLAP (cubos, medidas, jerarquías)
Presentación	Informes, hojas de cálculo, tablas dinámicas, cuadros de mando y minería de datos
ETL (Extraction, Transformation and Load): se transforma antes de cargar. En ELT la transformación se hace en la propia base de datos del almacén.

Data mart: cumple el mismo papel que un almacén de datos, pero con un alcance intencionadamente limitado: sirve a un departamento o a una línea de negocio concreta.

Capa semántica: abstrae el esquema para que el usuario consulte con nombres de negocio y todos vean una única versión de la verdad.

El almacén de datos según Inmon
Bill Inmon, considerado el padre del almacén de datos, lo define (Building the Data Warehouse) como una colección de datos orientada a temas, integrada, variante en el tiempo y no volátil, que sirve de apoyo al proceso de toma de decisiones de la dirección:

Orientado a temas (subject oriented): se organiza por materias del negocio (ventas, clientes, productos), no por aplicaciones.

Integrado: pone en un formato coherente datos de fuentes dispares y resuelve conflictos de nombres y diferencias en las unidades de medida.

Variante en el tiempo (time variant): su foco está en el cambio a lo largo del tiempo; guarda historia y no solo el estado actual.

No volátil: una vez cargados, los datos no deben cambiar, porque el objetivo es analizar lo que ya ha ocurrido.

En el enfoque de Inmon, llamado Corporate Information Factory (CIF), primero se carga un almacén corporativo relacional en tercera forma normal (3FN) con datos atómicos y, a partir de él, se alimentan data marts departamentales con estructura dimensional.

El enfoque dimensional de Kimball
Ralph Kimball (Kimball Group) desarrolló buena parte de las técnicas y del vocabulario del modelado dimensional: el área de presentación es siempre dimensional y el almacén se construye de forma incremental.

Tabla de hechos: almacena observaciones o eventos (ventas, existencias); contiene las claves de las dimensiones y las medidas numéricas.

Tabla de dimensiones: describe las entidades del negocio (productos, lugares, el tiempo) y aporta los atributos para filtrar y agrupar.

Granularidad (grain): establece exactamente qué representa una fila de la tabla de hechos.

Proceso de diseño en cuatro pasos: 1) seleccionar el proceso de negocio; 2) declarar la granularidad; 3) identificar las dimensiones; 4) identificar los hechos.

Dimensiones conformadas: tienen los mismos nombres de atributos, valores y significados y se reutilizan entre tablas de hechos.

Arquitectura en bus (enterprise data warehouse bus): enfoque incremental en el que los data marts se integran porque comparten dimensiones conformadas; independiente de la tecnología (relacional u OLAP).

Dimensiones lentamente cambiantes (SCD)
Gestionan los cambios de los miembros de una dimensión que varían despacio y sin planificación (el teléfono de un cliente):

Tipo	Qué hace
Tipo 0	Conserva el valor original
Tipo 1	Sobrescribe el valor antiguo con el nuevo; no guarda historia
Tipo 2	Añade una nueva fila con los valores actualizados (versionado con clave subrogada)
Tipo 3	Añade un nuevo atributo (columna) que conserva el valor anterior
Son los tipos básicos. Kimball Group describe además los tipos 4 (minidimensión), 5 (minidimensión con outrigger de tipo 1), 6 (atributos de tipo 1 en una dimensión de tipo 2) y 7 (dimensiones duales de tipo 1 y tipo 2), que combinan los anteriores.

Esquemas en estrella, copo de nieve y constelación
Esquema en estrella: una tabla de hechos central unida por claves a tablas de dimensiones desnormalizadas.

Esquema en copo de nieve (snowflake): las jerarquías de una dimensión se normalizan en tablas secundarias (producto → subcategoría → categoría). Kimball recomienda evitarlo: es más difícil de navegar y puede perjudicar el rendimiento.

Esquema en constelación (o en galaxia): así se denomina habitualmente al diseño con varias tablas de hechos que comparten tablas de dimensiones; se usa en almacenes complejos.

OLTP frente a OLAP
El procesamiento de transacciones en línea (OLTP) registra las interacciones del negocio a medida que se producen (pagos, pedidos, movimientos de inventario) con garantías ACID. El procesamiento analítico en línea (OLAP) organiza grandes volúmenes de datos para cálculos complejos y análisis de tendencias sin afectar a los sistemas transaccionales.

Criterio	OLTP (operacional)	OLAP / almacén de datos
Objetivo	Procesar y guardar transacciones del día a día	Analizar y apoyar las decisiones
Operaciones	Operaciones predefinidas; inserciones, actualizaciones y borrados individuales	Consultas ad hoc; carga periódica masiva por ETL
Carga de trabajo	Escrituras intensas, lecturas moderadas	Lecturas intensas, casi solo lectura
Normalización	Muy normalizado (3FN)	Parcialmente desnormalizado (estrella, copo de nieve, cubo)
Volumen por consulta	Unos pocos registros	Miles o millones de filas
Usuarios	Usuarios finales que registran operaciones	Analistas y directivos
Histórico	Unas pocas semanas o meses	Muchos meses o años
OLAP: cubo, dimensiones, medidas y jerarquías
El concepto central es el cubo OLAP: un conjunto de medidas (datos numéricos sobre una actividad: número de quejas tramitadas, tiempo medio de respuesta) y un conjunto de dimensiones, cada una de las cuales es una perspectiva o criterio de clasificación de esas medidas (causa, fecha, unidad gestora, provincia). Con más de tres dimensiones es un cubo n‑dimensional. Las jerarquías (las consolidation paths de Codd) ordenan los niveles de una dimensión de lo general a lo detallado (año → trimestre → mes).

Operaciones OLAP
Operación	Qué hace
Drill-down (profundizar)	Pasa de niveles altos a niveles bajos de consolidación: más detalle
Roll-up (agregar)	Lo inverso: sube en la jerarquía o reduce dimensiones, agregando los datos
Slice (rebanar)	Obtiene un subcubo fijando una sola dimensión
Dice (trocear)	Aísla un subcubo seleccionando valores de varias dimensiones
Pivot (rotar)	Gira la vista del cubo para mostrar los datos desde otro ángulo
Drill-across	Consultas separadas a dos o más tablas de hechos que se alinean por sus dimensiones conformadas
Drill-through	Desde una celda del cubo recupera las filas de origen que la produjeron
MOLAP, ROLAP y HOLAP
Modo	Dónde están datos y agregaciones	Rasgos
MOLAP	Datos y agregaciones en estructura multidimensional	Más rápido; datos al día solo hasta el último procesamiento
ROLAP	Todo en tablas relacionales	Más lento; permite tiempo real y ahorra espacio
HOLAP	Agregaciones multidimensionales; detalle relacional	Rápido en resúmenes, lento en el detalle
Las 12 reglas de Codd (1993) y el test FASMI
El término OLAP lo definió E. F. Codd (con S. B. Codd y C. T. Salley) en el informe Providing OLAP to User-Analysts: An IT Mandate (1993), encargado por Arbor Software, que fijó doce reglas para evaluar productos OLAP:

Vista conceptual multidimensional

Transparencia

Accesibilidad

Rendimiento consistente en los informes

Arquitectura cliente-servidor

Dimensionalidad genérica

Tratamiento dinámico de matrices dispersas

Soporte multiusuario

Operaciones cruzadas entre dimensiones sin restricciones

Manipulación intuitiva de los datos

Informes flexibles

Dimensiones y niveles de agregación ilimitados (al menos 15 y preferiblemente 20 dimensiones)

Al estar patrocinadas por un fabricante, las reglas resultaron polémicas. Como alternativa, Nigel Pendse (The OLAP Report) propuso en 1995 el test FASMI, Fast Analysis of Shared Multidimensional Information:

Fast: la mayoría de respuestas en unos cinco segundos.

Analysis: admite la lógica de negocio y el análisis estadístico.

Shared: cumple los requisitos de seguridad y confidencialidad.

Multidimensional: el requisito clave de OLAP.

Information: todos los datos e información derivada necesarios.

Minería de datos
La minería de datos (data mining) es el proceso de extraer patrones a partir de un conjunto de datos suficientemente representativo (perfiles de cliente, tendencias, detección de fraude). Incluye selección, limpieza, reducción, clasificación o agrupación y verificación de los patrones. Su objeto es sacar a la luz patrones que aporten información relevante para la toma de decisiones, tanto descriptiva (agrupación) como predictiva (clasificación).

Cuadros de mando
Un cuadro de mando es una interfaz de usuario pensada para ofrecer información ejecutiva fácilmente interpretable, como el panel de un coche, habitualmente para directivos. Usa gráficos, sparklines, mapas y semáforos.

Indicadores clave de rendimiento (KPI)
Un KPI (Key Performance Indicator) es una medida cuantificable para evaluar el éxito del negocio, que se sigue a lo largo del tiempo. Elementos:

Valor: el valor real alcanzado.

Objetivo (goal): el valor meta.

Estado: situación en un momento dado (malo / aceptable / bueno), mostrada con un indicador visual como un semáforo.

Tendencia: si el indicador mejora o empeora con el tiempo.

Pueden formar jerarquías (KPI padre calculados a partir de hijos con pesos).

Cuadro de mando integral (Balanced Scorecard)
Lo propusieron Robert S. Kaplan y David P. Norton en Harvard Business Review (enero-febrero de 1992): un conjunto de medidas que da a la alta dirección una visión rápida pero completa del negocio. Complementa los indicadores financieros con indicadores operativos, impulsores del rendimiento financiero futuro. Responde a cuatro preguntas, una por perspectiva:

Perspectiva	Pregunta
Financiera	¿Cómo nos ven los accionistas?
Del cliente	¿Cómo nos ven los clientes?
Interna (procesos)	¿En qué debemos sobresalir?
De innovación y aprendizaje	¿Podemos seguir mejorando y creando valor?
Además, limita el número de medidas para evitar la sobrecarga.

Cuadros de mando operativo, táctico y estratégico
Wayne Eckerson (TDWI) distingue tres tipos:

Tipo	Qué sigue	Énfasis
Operativo	Los procesos operativos clave, con datos casi en tiempo real	Monitorizar
Táctico	Procesos y proyectos departamentales	Analizar
Estratégico	Los objetivos estratégicos en cada nivel de la organización; propio de la alta dirección	Gestionar
BI de autoservicio
En el BI de autoservicio las responsabilidades analíticas se reparten por muchas áreas de la organización: los usuarios de negocio crean sus propios informes y cuadros de mando. En el modelo gestionado, los datos siguen centralizados y los usuarios reutilizan modelos semánticos compartidos.

Elegir cuántas
Hacer test Art. 3