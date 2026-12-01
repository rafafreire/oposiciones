Tema 9: Repositorios, control de versiones y metodologías
Repositorios: estructura y actualización. Generación de código y documentación. Metodologías de desarrollo de aplicaciones: enfoques clásicos y ágiles. Modelos de integración continua: herramientas y aplicaciones. Pruebas. Programas para control de versiones. Plataformas de desarrollo colaborativo de software.

1 ley
5 artículos
3 artículos con preguntas de examen
Temario de este tema actualizado el 8 de octubre de 2026. Regístrate para recibir actualizaciones cuando la legislación cambie.


Repositorios y Metodologías de Desarrollo
Repositorios y Metodologías de Desarrollo

5 artículos
3 artículos cayeron en examen
Escuchar

Configurar
🔊 Aprovecha el transporte, conducción, gimnasio, paseos, deporte y rutinas diarias para escuchar las leyes — todo suma

AA
Hacer test de Repositorios y Metodologías de Desarrollo →
🔧 Elegir qué artículos entran
Art. 1
Metodologías de desarrollo
TAI Bloque 3 · Tema 309
Metodologías de desarrollo de software
Una metodología de desarrollo es un marco de trabajo estructurado que ordena las actividades de análisis, diseño, construcción, pruebas y mantenimiento de un sistema de información, definiendo roles, productos y técnicas. En el contexto de la Administración pública española conviven metodologías clásicas (predictivas, como Métrica v3), marcos ágiles (como Scrum) y marcos de gestión de servicios (como ITIL). No conviene confundirlas: describen fases distintas del ciclo de vida y persiguen objetivos diferentes.

Enfoque predictivo frente a enfoque ágil
Las metodologías predictivas o "en cascada" planifican por adelantado la totalidad del alcance y avanzan por fases secuenciales. Las metodologías ágiles —basadas en el Manifiesto Ágil (2001)— trabajan de forma iterativa e incremental, entregando producto funcional de forma frecuente, adaptándose al cambio y favoreciendo la colaboración con el cliente. Scrum, Kanban o Extreme Programming (XP) son ejemplos de marcos ágiles.

Scrum
Scrum es una metodología (marco de trabajo) ágil para desarrollar, entregar y mantener productos complejos. Es un marco ligero ("lightweight") que ayuda a las personas y equipos a generar valor mediante soluciones adaptativas. Se apoya en el empirismo (las decisiones se basan en lo observado) y en el pensamiento lean, con tres pilares: transparencia, inspección y adaptación.

Scrum define un pequeño número de elementos:

Roles / responsabilidades (Scrum Team): Product Owner (maximiza el valor del producto y gestiona el Product Backlog), Scrum Master (facilita el proceso y elimina impedimentos) y Developers (construyen el Incremento).

Eventos: el Sprint (contenedor de los demás) y, dentro de él, Sprint Planning, Daily Scrum, Sprint Review y Sprint Retrospective.

Artefactos: Product Backlog, Sprint Backlog e Incremento.

El Sprint
El Sprint es el corazón de Scrum: es un ciclo de trabajo de corta duración, de longitud fija de un mes o menos, en el que se produce un Incremento de producto utilizable y potencialmente entregable. En otras palabras, los sprints son los ciclos de trabajo de corta duración en los que se realiza el incremento de producto. Al tener una duración fija (time-box) crean consistencia y ritmo; cuando termina un Sprint, comienza inmediatamente el siguiente. El Incremento es un peldaño concreto hacia el objetivo del producto; cada Incremento se suma a los anteriores y debe cumplir la Definición de Terminado (Definition of Done) para considerarse completado. Todo el equipo Scrum es responsable de crear un Incremento valioso y útil en cada Sprint.

Puntos clave que se preguntan en examen:

Scrum es un marco/metodología ágil (no es un lenguaje, ni una herramienta de control de versiones, ni una base de datos).

Un sprint es un ciclo de trabajo de corta duración en el que se realiza un incremento de producto; su duración es fija y de un mes o menos.

Qué se trata en cada evento de Scrum:

Sprint Planning: al inicio del Sprint, el equipo elige los elementos del Product Backlog que va a abordar y forma el Sprint Backlog.

Daily Scrum: reunión diaria de 15 minutos en la que cada miembro cuenta su avance, lo que hará hoy y lo que le impide avanzar.

Sprint Review: al final del Sprint, el equipo muestra a los interesados lo conseguido (el Incremento) y su valor.

Sprint Retrospective: cierra el Sprint; el equipo reflexiona sobre qué ha ido bien y qué debe mejorar en su forma de trabajar (personas, procesos, herramientas), y el resultado son acciones de mejora para el siguiente Sprint. Es el evento de la mejora continua.

ITIL
ITIL (Information Technology Infrastructure Library, Biblioteca de Infraestructura de Tecnologías de la Información) es una colección de mejores prácticas para la gestión de servicios de tecnologías de la información (ITSM, IT Service Management). No es una metodología de desarrollo de software ni un estándar de obligado cumplimiento, sino un conjunto de recomendaciones y buenas prácticas para planificar, entregar, operar y mejorar los servicios TI de forma alineada con las necesidades del negocio.

Características relevantes:

Fue desarrollada originalmente en los años 80 por la británica CCTA (Central Computer and Telecommunications Agency); actualmente su propiedad y gobierno recaen en AXELOS/PeopleCert.

ITIL v3 organizaba el ciclo de vida del servicio en cinco fases (Estrategia, Diseño, Transición, Operación y Mejora Continua del Servicio).

ITIL 4 (2019) reorienta el marco hacia el Sistema de Valor del Servicio (SVS), la cadena de valor del servicio y sus principios guía.

ITIL se relaciona con la norma ISO/IEC 20000 de gestión de servicios TI.

Idea clave para test: ITIL es una colección de mejores prácticas de gestión de servicios de TI, no un método de codificación ni una metodología ágil.

Métrica v3
Métrica versión 3 es la metodología de planificación, desarrollo y mantenimiento de sistemas de información promovida por el Consejo Superior de Administración Electrónica para las Administraciones públicas españolas. Estructura el trabajo en procesos principales —PSI (Planificación de Sistemas de Información), EVS (Estudio de Viabilidad del Sistema), ASI (Análisis del Sistema de Información), DSI (Diseño del Sistema de Información), CSI (Construcción del Sistema de Información), IAS (Implantación y Aceptación del Sistema) y MSI (Mantenimiento del Sistema de Información)— y define cuatro interfaces transversales que cubren todo el ciclo de vida:

Interfaz	Finalidad
Gestión de Proyectos (GP)	Planificación, seguimiento y control del proyecto, incluida la gestión de riesgos
Seguridad (SEG)	Incorporar seguridad al sistema desde el diseño
Aseguramiento de la Calidad (CAL)	Garantizar que el producto cumple los niveles de calidad exigidos
Gestión de la Configuración (GC)	Identificación y control de los productos y sus versiones
El Plan de Gestión de Riesgos en Métrica v3
Dentro de la Interfaz de Gestión de Proyectos, Métrica v3 contempla la gestión de riesgos, cuyo primer objetivo es identificar los riesgos potenciales del proyecto para poder analizarlos, planificar respuestas y hacerles seguimiento. El Plan de Gestión de Riesgos es el producto que recoge esos riesgos identificados junto con su valoración y las estrategias de mitigación previstas.

En síntesis, el propósito del Plan de Gestión de Riesgos en Métrica v3 es identificar los riesgos potenciales del proyecto (y establecer cómo se van a analizar, tratar y controlar), no gestionar el presupuesto, el código fuente ni las versiones del software.

Fuentes
The 2020 Scrum Guide — Ken Schwaber & Jeff Sutherland (versión en español europeo): https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Spanish-European.pdf

The 2020 Scrum Guide (inglés): https://scrumguides.org/scrum-guide.html

PAe — Metodología Métrica v3, Consejo Superior de Administración Electrónica (administracionelectronica.gob.es): https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_METRICA_v3.html

Referencia estructurada de Métrica v3 (interfaces y procesos): https://manuel.cillero.es/doc/metodologia/metrica-3/

AXELOS / ITIL 4 — IT Service Management best practice: https://www.axelos.com/certifications/itil-service-management

ISO/IEC 20000 — IT Service Management: https://www.iso.org/standard/70636.html

CMMI: modelo de madurez de capacidades
CMMI (Capability Maturity Model Integration) es un modelo para evaluar y mejorar los procesos de una organización que desarrolla software y sistemas. Nació en el Software Engineering Institute (SEI) de la Universidad Carnegie Mellon y hoy lo mantiene el CMMI Institute, integrado en ISACA. No es una metodología de desarrollo como Scrum o Métrica v3: no dice cómo construir un producto, sino en qué medida los procesos de la organización están definidos, medidos y mejorados.

Los niveles de madurez
El modelo actual describe los niveles de madurez del 0 al 5:

Nivel	Nombre	Qué caracteriza a la organización
0	Incompleto	Trabajo ad hoc y desconocido: puede completarse o no.
1	Inicial	Impredecible y reactiva: el trabajo se completa, pero a menudo con retraso y por encima del presupuesto.
2	Gestionado	Gestión a nivel de proyecto: los proyectos se planifican, ejecutan, miden y controlan.
3	Definido	Proactiva: estándares comunes a toda la organización guían los proyectos, programas y carteras.
4	Gestionado cuantitativamente	Medida y controlada: la organización se guía por datos, con objetivos cuantitativos de mejora del rendimiento.
5	En optimización	Centrada en la mejora continua, estable y a la vez flexible para responder a oportunidades y cambios.
La diferencia que más se confunde es la del nivel 2 y el nivel 3: en el 2 la gestión se hace proyecto a proyecto; en el 3 hay estándares de toda la organización que se aplican a todos ellos. Y en el nivel 4 aparece el control cuantitativo (por datos), que es el paso previo a la mejora continua del nivel 5.

Fuentes de CMMI
CMMI Institute (ISACA) — CMMI Levels of Capability and Performance: https://cmmiinstitute.com/learning/appraisals/levels
Elegir cuántas
Hacer test Art. 1
Art. 2
Control de versiones

Cayó en examen
· 1
TAI Bloque 3 · Tema 309
Control de versiones
Un sistema de control de versiones (VCS, Version Control System) es una herramienta que registra los cambios realizados sobre uno o varios ficheros a lo largo del tiempo, de modo que pueda recuperarse cualquier estado anterior, compararse revisiones y coordinarse el trabajo de varios desarrolladores sobre la misma base de código. Son herramientas específicas de control de versiones de software: Git, Mercurial y Apache Subversion (SVN), a las que se suman los sistemas históricos CVS (Concurrent Versions System) y Microsoft Visual SourceSafe (VSS).

Conviene no confundir el sistema de control de versiones con la plataforma de alojamiento colaborativo que lo aloja. GitHub, GitLab, Bitbucket o Azure DevOps Server son servicios/plataformas construidos sobre un VCS (normalmente Git), pero Bitbucket no es en sí mismo un sistema de control de versiones, sino una plataforma de Atlassian que aloja repositorios Git y que permite la integración con la herramienta JIRA. Tampoco es un VCS JMeter, que es una herramienta de pruebas de carga y rendimiento de Apache.

Modelos: centralizado frente a distribuido
Centralizado (CVS, Subversion, VSS): existe un único repositorio central con el que cada desarrollador trabaja directamente; el historial reside en el servidor y suele necesitarse conexión para operar.

Distribuido (Git, Mercurial): cada desarrollador dispone de una copia local completa del repositorio, con todo el historial. Por ello, es INCORRECTO afirmar que "en el modelo distribuido cada desarrollador trabaja directamente con el repositorio central": precisamente lo característico del modelo distribuido es que el trabajo se realiza contra el repositorio local, y solo se sincroniza con el remoto cuando se desea.

Git
Git es un sistema de control de versiones de código libre y arquitectura distribuida, creado por Linus Torvalds. Al ser distribuido, no es necesario tener conexión a internet para realizar confirmaciones (commits): los commits se registran en el repositorio local. En Git, hacer un commit es la acción de almacenar una nueva instantánea (snapshot) del estado del proyecto en el historial de Git.

Comandos esenciales de Git
Comando	Función
git init	Crea/inicializa un nuevo repositorio local
git clone /path/to/repository	Crea una copia de trabajo de un repositorio (local o remoto) ya existente
git branch	Crea/lista/gestiona ramas del repositorio
git tag	Lista o crea etiquetas (marcas de versiones/releases)
git diff	Muestra los cambios y genera estadísticas de diferencias entre rutas, archivos o commits
git commit	Registra una instantánea del estado del proyecto
git pull origin nombre_branch	Actualiza el contenido de una rama desde el remoto para trabajar en ella
git fetch	Descarga del remoto los objetos y referencias (ramas y etiquetas) que faltan, actualiza las ramas de seguimiento remoto y anota lo obtenido en .git/FETCH_HEAD, sin integrar nada en la rama actual
git push origin master	Sube los commits de la rama local master al remoto origin
git fetch frente a git pull. git fetch solo trae datos al repositorio local: no los combina con el trabajo propio ni modifica lo que se está haciendo, y la integración se hace después, a mano. git pull, en cambio, ejecuta primero un git fetch y a continuación integra la rama remota en la rama actual. Subir los commits locales al remoto es tarea de git push.

El modelo de datos de Git
Las operaciones fundamentales de Git trabajan con cuatro tipos de datos:

Objetos (objects): los commits, los árboles (trees), los blobs (contenido de los ficheros) y los objetos etiqueta (tag objects). Un objeto no cambia nunca una vez creado y se identifica por su hash.

Referencias (references): ramas, etiquetas, ramas de seguimiento remoto, etc.

El índice (index), también llamado área de preparación (staging area).

Los reflogs: registros de los cambios de las referencias.

Commits, árboles, blobs y etiquetas no son cuatro tipos del modelo, sino las clases de objetos que forman parte del primero de ellos.

El fichero .gitignore especifica qué archivos NO deben ser rastreados (ignorados) por el control de versiones. No es un comando, sino un fichero de configuración por directorio.

Apache Subversion (SVN)
Subversion es un sistema de control de versiones centralizado. Para indicar los ficheros que NO deben ser tenidos en cuenta por el control de versiones se emplea la propiedad svn:ignore, establecida con svn propset sobre un directorio versionado; para consultarla se usa svn propget svn:ignore. La propiedad contiene patrones de nombre de fichero separados por saltos de línea y aplica solo al directorio en el que se define, no a sus subdirectorios.

CVS (Concurrent Versions System)
CVS es un VCS centralizado clásico. Comandos relevantes:

annotate: si se necesita verificar la revisión en que fue modificada cada línea de un archivo, se utiliza el comando annotate (muestra, línea a línea, la última revisión que la modificó y su autor).

cvs add -kb miFichero: la opción de expansión de palabras clave -kb marca el fichero como binario; al ejecutarlo se está añadiendo un fichero como binario, evitando la conversión de fines de línea entre plataformas y la sustitución de palabras clave.

Mercurial
Mercurial es un sistema de control de versiones distribuido y multiplataforma, orientado a desarrolladores de software, cuyo cliente de línea de órdenes es hg. El comando outgoing (hg outgoing) permite comprobar qué conjuntos de cambios (changesets) se subirían al repositorio de destino si se ejecutara un push; muestra los cambios locales aún no presentes en el remoto, sin llegar a enviarlos.

Herramientas de Microsoft
Microsoft Visual SourceSafe (VSS) es una herramienta de control de versiones de Microsoft (hoy descatalogada), de modelo centralizado.

Azure DevOps Server (antes Team Foundation Server, TFS) es la plataforma de control de versiones de Microsoft actual, que soporta tanto repositorios Git como el control centralizado TFVC, además de gestión de proyectos y CI/CD.

Cuadro resumen de identificación
Nombre	¿Es un VCS?	Modelo	Notas
Git	Sí	Distribuido	Libre; commits offline
Mercurial	Sí	Distribuido	Multiplataforma; hg
Apache Subversion (SVN)	Sí	Centralizado	svn:ignore
CVS	Sí	Centralizado	annotate, -kb
Visual SourceSafe (VSS)	Sí	Centralizado	Microsoft (obsoleto)
GitHub / GitLab	Plataforma sobre Git	—	Alojamiento colaborativo
Bitbucket	Plataforma (no VCS)	—	Atlassian; integra JIRA
Azure DevOps Server	Plataforma (Microsoft)	—	Git + TFVC
JMeter	No (pruebas de carga)	—	Apache
Fuentes
Git — Documentación oficial (git-scm.com): https://git-scm.com/docs (git-init, git-clone, git-branch, git-tag, git-diff, git-commit, git-push, gitignore)

Git Reference / gitignore: https://git-scm.com/docs/gitignore

Apache Subversion — Version Control with Subversion, "Ignoring Unversioned Items" (svn:ignore, propget/propset): https://svnbook.red-bean.com/en/1.7/svn.advanced.props.special.ignore.html

Mercurial SCM — Command reference hg outgoing: https://www.mercurial-scm.org/

CVS — Concurrent Versions System, "Handling binary files" y "Keyword substitution" (-kb, annotate): https://www.gnu.org/software/trans-coord/manual/cvs/html_node/Binary-howto.html

Atlassian Bitbucket / integración con Jira: https://www.atlassian.com/software/bitbucket

Microsoft Learn — Azure DevOps Server: https://learn.microsoft.com/azure/devops/

Repositorios: estructura y actualización
Los programas para control de versiones (Git, Mercurial, Subversion, CVS…) guardan el historial en un repositorio. El desarrollador no trabaja directamente sobre él, sino sobre una copia de trabajo (working copy): un árbol de directorios corriente en su equipo, que es su espacio de trabajo privado.

Estructura de un repositorio Subversion: trunk, branches y tags
Subversion no impone ninguna organización de los datos, así que su documentación oficial recomienda una convención de estructura. Cada proyecto tiene una raíz de proyecto en el repositorio, y dentro de ella tres subdirectorios:

Directorio	Contiene
trunk	La línea principal de desarrollo
branches	Las ramas: copias divergentes de líneas de desarrollo
tags	Las etiquetas: instantáneas estables y con nombre de una línea de desarrollo
Si el repositorio aloja un solo proyecto, su raíz puede hacer de raíz de proyecto. Si aloja varios, cada uno tiene su propia raíz con su trunk, branches y tags.

Estructura de un proyecto Git: las tres secciones
Un proyecto Git tiene tres secciones principales:

El directorio de Git (Git directory), donde se almacenan los metadatos y la base de datos de objetos del proyecto. Es lo que se copia al clonar un repositorio.

El directorio de trabajo (working directory): una copia de una versión del proyecto, extraída de esa base de datos para usarla o modificarla.

El área de preparación (staging area), también llamada índice (index). Es un archivo que guarda qué irá en la próxima confirmación.

De ahí salen los tres estados de un archivo en Git:

Modificado (modified): ha cambiado desde que se obtuvo del repositorio y no se ha preparado.

Preparado (staged): se ha añadido al área de preparación para la próxima confirmación.

Confirmado (committed): está almacenado de forma segura en la base de datos local.

Actualización: el ciclo de trabajo típico
El libro oficial de Subversion describe así el ciclo de trabajo diario:

Actualizar la copia de trabajo con svn update.

Hacer los cambios: editar ficheros. Los cambios de estructura se hacen con svn add, svn delete, svn copy y svn move.

Revisar los cambios con svn status y svn diff.

Corregir los errores: svn revert devuelve un fichero o directorio a su estado sin modificar.

Resolver los conflictos, es decir, integrar los cambios que otros publicaron mientras tanto. Se hace de nuevo con svn update; si quedan conflictos locales, se resuelven con svn resolve.

Publicar (confirmar) los cambios con svn commit, que los envía al repositorio. Si se aceptan, crean las versiones más recientes.

Al ejecutar svn update, Subversion muestra junto a cada elemento un código de una letra que indica qué acción ha hecho para poner al día la copia de trabajo.

En Git, el equivalente es traer los cambios del remoto (git pull) y, en local, preparar los archivos (añadirlos al área de preparación) y confirmarlos (git commit). Confirmar toma los archivos tal como están en el área de preparación y guarda esa instantánea de forma permanente en el directorio de Git.

Fuentes de la estructura y actualización
Version Control with Subversion (libro oficial de Apache Subversion, 1.7), «Recommended Repository Layout» y «Basic Work Cycle»: https://svnbook.red-bean.com/en/1.7/svn.tour.importing.html y https://svnbook.red-bean.com/en/1.7/svn.tour.cycle.html

Pro Git (git-scm.com, edición en español), «Fundamentos de Git — Los Tres Estados»: https://git-scm.com/book/es/v2/Inicio---Sobre-el-Control-de-Versiones-Fundamentos-de-Git

Gestión de la configuración
La gestión de la configuración (configuration management, CM) es, según la norma IEEE 828-2012, la disciplina que aplica dirección y vigilancia técnica y administrativa para identificar y documentar las características funcionales y físicas de un elemento de configuración, controlar los cambios de esas características, registrar e informar del tratamiento de los cambios y del estado de su implantación, y verificar el cumplimiento de los requisitos especificados. La misma norma la resume como las actividades técnicas y organizativas de identificación, control, contabilidad de estado y auditoría de la configuración. Aplicada al software a lo largo de todo su ciclo de vida, para ayudar a asegurar la completitud y la corrección de sus elementos de configuración, se denomina gestión de la configuración del software (SCM, software configuration management) (ISO/IEC/IEEE 24765).

El control de versiones descrito en este artículo es una de sus herramientas: la norma ISO/IEC/IEEE 26511 define el control de versiones como el establecimiento y mantenimiento de líneas base y la identificación y control de los cambios sobre ellas, de modo que sea posible volver a la línea base anterior.

Conceptos básicos
Elemento de configuración (configuration item, CI): elemento o agregación de hardware, de software o de ambos que se designa para la gestión de la configuración y se trata como una sola entidad en ese proceso (ISO/IEC/IEEE 15288). IEEE 828-2012 lo define como la agregación de productos de trabajo designada para la gestión de la configuración y tratada como una sola entidad. No solo el código fuente: también la documentación, las estructuras de datos o los scripts pueden ser componentes de un elemento de configuración (ISO/IEC 16350).

Línea base (baseline): versión formalmente aprobada de un elemento de configuración, con independencia de su soporte, designada y fijada formalmente en un momento concreto de su ciclo de vida (ISO/IEC/IEEE 12207 y 15288). A partir de ella, los cambios requieren justificación y aprobación (IEEE 1012). Una línea base junto con todos los cambios aprobados sobre ella representa la configuración aprobada vigente.

Versión: instancia identificada de un elemento de configuración (ISO/IEC TR 18018).

Comité de control de la configuración (Configuration Control Board, CCB), también llamado comité de control de cambios: grupo de personas responsable de evaluar y aprobar o rechazar los cambios propuestos a los elementos de configuración, y de asegurar la implantación de los cambios aprobados (IEEE 828-2012).

Las cuatro actividades
Actividad	En qué consiste
Identificación de la configuración	Seleccionar los elementos de configuración de un sistema y registrar sus características funcionales y físicas en la documentación técnica (ISO/IEC/IEEE 24765).
Control de la configuración	Evaluar, coordinar, aprobar o rechazar e implantar los cambios a los elementos de configuración una vez establecida formalmente su identificación (ISO/IEC/IEEE 24765).
Contabilidad del estado de la configuración	Registrar e informar de la información necesaria para gestionar la configuración: la identificación aprobada, el estado de los cambios propuestos y el estado de implantación de los cambios aprobados (ISO/IEC TR 18018).
Auditoría de la configuración	Examen independiente del estado de la configuración para compararlo con la configuración real (ISO/IEC/IEEE 24765).
Entre las auditorías de la configuración, IEEE 828-2012 define estas dos:

Auditoría funcional (FCA, functional configuration audit): verifica que el desarrollo del elemento de configuración se ha completado satisfactoriamente, que el elemento alcanza las características funcionales y de rendimiento especificadas y que su documentación de operación y de soporte está completa y es satisfactoria.

Auditoría física (PCA, physical configuration audit): verifica que el elemento de configuración, tal como se ha construido, se ajusta a la documentación técnica que lo define.

Fuente de la gestión de la configuración
IEEE Computer Society — SEVOCAB, vocabulario de ISO/IEC/IEEE 24765 (definiciones de configuration management, software configuration management, configuration item, baseline, version, version control, configuration identification, configuration control, configuration status accounting, configuration audit, functional configuration audit, physical configuration audit y configuration control board, con su norma de origen: IEEE 828-2012; ISO/IEC/IEEE 12207, 15288, 24765 y 26511; ISO/IEC TR 18018; ISO/IEC 16350; IEEE 1012): https://pascal.computer.org/sev_display/index.action
Elegir cuántas
Hacer test Art. 2
Art. 3
Pruebas de software

Cayó en examen
· 3
TAI Bloque 3 · Tema 309
Pruebas de software
Las pruebas constituyen el conjunto de actividades encaminadas a verificar y validar que un sistema de información cumple los requisitos especificados y funciona correctamente. En el contexto de la Administración española, la metodología de referencia es MÉTRICA Versión 3, que estructura las pruebas a lo largo del ciclo de vida (procesos de Construcción del Sistema de Información —CSI— e Implantación y Aceptación del Sistema —IAS—). Junto a ella conviven numerosas herramientas de software libre para automatizar los distintos niveles y tipos de prueba.

Tipos de pruebas en MÉTRICA V3
MÉTRICA V3 distingue varios tipos de prueba, cada uno con un objetivo diferenciado:

Pruebas unitarias: verifican el comportamiento de cada componente o módulo de forma aislada.

Pruebas de integración: su finalidad es verificar que los distintos componentes o subsistemas interactúan correctamente a través de sus interfaces, tanto internas como externas, comprobando que cubren la funcionalidad establecida y se ajustan a los requisitos especificados. En términos de propósito, evalúan la capacidad del software para trabajar de manera efectiva con otros componentes y sistemas.

Pruebas del sistema: comprueban el sistema completo integrado frente a los requisitos.

Pruebas de implantación: validan el funcionamiento en el entorno de operación real.

Pruebas de aceptación: permiten al usuario validar que el software cumple con los requisitos establecidos en la Especificación de Requisitos de Pruebas, desde el punto de vista de su funcionalidad y rendimiento.

Pruebas de regresión: comprueban que los cambios sobre un componente de un sistema de información no introducen un comportamiento no deseado o errores adicionales en otros componentes no modificados (eliminación del "efecto onda"). Estas pruebas sí pueden automatizarse —afirmar que no es posible automatizarlas es incorrecto—; de hecho, la automatización es lo que las hace viables al repetirse tras cada cambio.

Pruebas de rendimiento: consisten en determinar que los tiempos de respuesta están dentro de los intervalos establecidos en las especificaciones del sistema.

Pruebas de carga: evalúan la capacidad del software para manejar grandes volúmenes de datos y usuarios concurrentes.

Documentos y planificación de las pruebas en MÉTRICA V3
MÉTRICA V3 formaliza la actividad de pruebas mediante varios productos:

Plan de Pruebas: su propósito es establecer la estrategia y los objetivos de las pruebas. Recoge las actividades de prueba a realizar según una planificación y se inicia en fases tempranas del desarrollo.

Especificación del Plan de Pruebas: detalla el plan e incluye, entre sus tareas, la Definición del Alcance de las Pruebas, la Definición de Requisitos del Entorno de Pruebas y la Definición de las Pruebas de Aceptación del Sistema.

Especificación de Requisitos de Pruebas: sirve como guía para la realización de las pruebas y permite verificar que el sistema de información cumple las necesidades establecidas por el usuario, con las debidas garantías de calidad. Es la referencia contra la que se validan las pruebas de aceptación.

Informe de Pruebas (o Evaluación del Resultado de las Pruebas): su propósito es documentar los resultados de las pruebas realizadas.

Verificación y validación del sistema
Las pruebas son el medio principal de dos actividades que conviene no confundir: la verificación y la validación. La norma ISO 9000:2015 (vocabulario de los sistemas de gestión de la calidad) las define así:

Verificación (3.8.12): «confirmación, mediante la aportación de evidencia objetiva de que se han cumplido los requisitos especificados». La evidencia puede ser el resultado de una inspección o de otras formas de determinación, como realizar cálculos alternativos o revisar los documentos.

Validación (3.8.13): «confirmación, mediante la aportación de evidencia objetiva, de que se han cumplido los requisitos para una utilización o aplicación específica prevista». Su evidencia es el resultado de un ensayo u otra forma de determinación, y las condiciones de utilización pueden ser reales o simuladas.

La diferencia está en contra qué se comprueba: la verificación confronta el producto con los requisitos especificados (¿se ha construido conforme a lo especificado?) y la validación con el uso previsto (¿sirve para aquello para lo que se pidió?). Por eso, en MÉTRICA V3, las pruebas unitarias, de integración y del sistema son sobre todo actividades de verificación, mientras que las pruebas de aceptación, en las que el usuario comprueba el sistema frente a sus necesidades, son la validación por excelencia.

Técnicas de prueba: caja blanca y caja negra
MÉTRICA V3 distingue dos enfoques para diseñar los casos de prueba:

Enfoque estructural o de caja blanca: «se verifica la estructura interna del componente con independencia de la funcionalidad establecida para el mismo», por lo que no se comprueba la corrección de los resultados. Ejemplos: ejecutar todas las instrucciones del programa, localizar código no usado o comprobar los caminos lógicos del programa.

Enfoque funcional o de caja negra: se comprueba el correcto funcionamiento analizando las entradas y salidas y verificando que el resultado es el esperado, sin preocuparse por la estructura interna.

En las pruebas unitarias el enfoque adoptado está orientado claramente a los casos de caja blanca, complementados con caja negra, porque el tamaño del componente permite examinar toda su lógica. Los casos de prueba deben contemplar tanto las condiciones válidas y esperadas como las inválidas e inesperadas.

Mantenimiento de sistemas de información
En MÉTRICA V3 el proceso de Mantenimiento de Sistemas de Información (MSI) tiene como objetivo «la obtención de una nueva versión de un sistema de información» a partir de las peticiones de mantenimiento de los usuarios, motivadas por un problema detectado o por la necesidad de una mejora. Se describen cuatro tipos de mantenimiento:

Correctivo: los cambios precisos para corregir errores del producto software.

Evolutivo: las incorporaciones, modificaciones y eliminaciones necesarias para cubrir la expansión o cambio en las necesidades del usuario.

Adaptativo: las modificaciones que afectan a los entornos en los que el sistema opera (configuración del hardware, software de base, gestores de base de datos, comunicaciones…).

Perfectivo: las acciones para mejorar la calidad interna del sistema: reestructuración del código, definición más clara del sistema y optimización del rendimiento y la eficiencia.

Solo el correctivo y el evolutivo entran en el ámbito de MÉTRICA V3: el adaptativo y el perfectivo quedan fuera porque requieren actividades y perfiles distintos de los del proceso de desarrollo. Cada modificación da lugar a una nueva versión del sistema, que se controla con la gestión de la configuración y las herramientas de control de versiones, y las pruebas de regresión comprueban que el cambio no ha introducido errores en lo que no se tocó.

Fuentes de este apartado
ISO 9000:2015, Sistemas de gestión de la calidad — Fundamentos y vocabulario (traducción oficial), entradas 3.8.12 y 3.8.13: https://www.iso.org/obp/ui/es/#iso:std:iso:9000:ed-4:v1:es

MÉTRICA v3, Técnicas — Pruebas unitarias (enfoques de caja blanca y caja negra): https://manuel.cillero.es/doc/metodologia/metrica-3/tecnicas/pruebas/unitarias/

MÉTRICA v3, Proceso de Mantenimiento de Sistemas de Información (MSI): https://manuel.cillero.es/doc/metodologia/metrica-3/procesos-principales/msi/

Herramientas de automatización y pruebas
Pruebas unitarias — JUnit
JUnit es el conjunto de bibliotecas para pruebas unitarias de aplicaciones Java. Forma parte de la familia xUnit y permite definir casos de prueba, aserciones y su ejecución automatizada, integrándose habitualmente en los entornos de compilación e integración continua.

En JUnit Jupiter (el modelo de programación de JUnit 5 y JUnit 6) los métodos de prueba se marcan con @Test y las aserciones son métodos estáticos de la clase org.junit.jupiter.api.Assertions. Para comprobar que un código lanza una excepción se usa assertThrows(TipoDeExcepcion.class, () -> código): el segundo argumento es una lambda con el código que debe fallar, por ejemplo assertThrows(IllegalArgumentException.class, () -> service.obtenerMatriculas(-1));. La aserción se cumple si se lanza una excepción de ese tipo o de un subtipo, falla si no se lanza ninguna o se lanza una de otro tipo, y devuelve la excepción por si se quiere comprobar algo más (su mensaje, por ejemplo). Si el método se invoca directamente, sin lambda —dentro de un assertEquals o sin ninguna aserción—, la excepción se produce fuera de cualquier comprobación y la prueba termina con error en vez de verificarla.

Pruebas funcionales web y móviles — Selenium y Appium
Selenium es un entorno (framework) de pruebas de software para aplicaciones basadas en la web, específicamente diseñado para la automatización de pruebas funcionales sobre aplicaciones web. Sus pruebas pueden ejecutarse en Windows, Linux y OSX (macOS), y admite múltiples lenguajes (Java, C#, Python, Ruby, JavaScript, etc.) comunicándose con los navegadores mediante el protocolo WebDriver.

Appium es una herramienta de automatización de código abierto para ejecutar scripts y probar aplicaciones nativas, aplicaciones web y aplicaciones híbridas sobre Android o iOS utilizando un WebDriver. Extiende el modelo de Selenium al ámbito móvil.

Pruebas de carga, estrés y rendimiento
Apache JMeter es una aplicación Java de código abierto para pruebas de carga y estrés, que permite simular escenarios de concurrencia de usuarios sobre servidores, redes u objetos. Puede realizar pruebas de rendimiento y pruebas unitarias. Se define con claridad como una herramienta de pruebas unitarias para conexiones de bases de datos con JDBC, FTP, LDAP, servicios web, JMS, HTTP y conexiones TCP genéricas. Soporta, entre otros, los protocolos HTTP/HTTPS, SOAP/REST, FTP, JDBC, LDAP, JMS, SMTP/POP3/IMAP y TCP; es decir, se puede utilizar con todos ellos. En cambio, NO es una funcionalidad de JMeter capturar tramas de red (esa función corresponde a analizadores como Wireshark).

Gatling es una herramienta de prueba de carga de código libre que se integra con soluciones existentes y ofrece integración con herramientas de CI/CD. Está construida sobre Scala, Akka y Netty; su marco distribuido permite la computación totalmente asíncrona, modelando los usuarios virtuales como mensajes ligeros en lugar de hilos, lo que le permite simular grandes cargas con pocos recursos.

Tsung es una herramienta de software libre de pruebas de carga y estrés distribuidas multiprotocolo: además de HTTP, WebDAV, SOAP, LDAP, XMPP, MQTT o AMQP, soporta de forma nativa protocolos de bases de datos (PostgreSQL, MySQL), y destaca por su capacidad de generar cargas distribuidas de alta concurrencia.

Producto que NO es de pruebas — OneTrust
Conviene distinguir las herramientas de prueba de otros productos. OneTrust NO es un producto orientado a las pruebas de software: es una plataforma de gestión de privacidad, cumplimiento normativo y gobierno de datos (GRC), ajena al ámbito del testing.

Resumen comparativo de herramientas
Herramienta	Ámbito	Característica clave
JUnit	Pruebas unitarias	Bibliotecas para Java (xUnit)
Selenium	Pruebas funcionales web	Windows, Linux y OSX; WebDriver
Appium	Pruebas móviles	Android/iOS, apps nativas/web/híbridas, WebDriver
Apache JMeter	Carga, estrés y rendimiento	Java; múltiples protocolos (JDBC, FTP, LDAP, JMS, HTTP, TCP...)
Gatling	Carga	Integración CI/CD; marco distribuido totalmente asíncrono
Tsung	Carga y estrés	Multiprotocolo y distribuida (HTTP, XMPP, LDAP, PostgreSQL, MySQL…)
Fuentes
MÉTRICA Versión 3 — Ministerio (portal de Administración Electrónica / preparatic): https://www.preparatic.org/material/20100918/Metrica_v3.pdf

MÉTRICA v3, Técnicas de Pruebas (Integración y Regresión) — manuel.cillero.es: https://manuel.cillero.es/doc/metodologia/metrica-3/tecnicas/pruebas/

Apache JMeter — sitio oficial (protocolos soportados): https://jmeter.apache.org/

Apache JMeter — Wikipedia (lista de protocolos): https://en.wikipedia.org/wiki/Apache_JMeter

Gatling — documentación oficial (arquitectura asíncrona, CI/CD): https://docs.gatling.io/

Gatling — repositorio oficial: https://github.com/gatling/gatling

Appium — sitio oficial (automatización móvil vía WebDriver): https://appium.github.io/appium.io/index.html

JUnit — sitio oficial: https://junit.org/

Tsung — documentación oficial: http://tsung.erlang-projects.org/

TDD: desarrollo guiado por pruebas
El desarrollo guiado por pruebas (TDD, Test-Driven Development) es una técnica que guía el desarrollo escribiendo primero las pruebas. La desarrolló Kent Beck a finales de los años noventa como parte de Extreme Programming (XP).

El ciclo rojo-verde-refactorizar
TDD repite un ciclo corto de tres pasos, que se resume como rojo – verde – refactorizar (Red – Green – Refactor):

Rojo: se escribe una prueba para la siguiente funcionalidad que se quiere añadir. Como el código aún no existe, la prueba falla.

Verde: se escribe el código funcional imprescindible hasta que la prueba pasa.

Refactorizar: se reestructura el código, el nuevo y el anterior, para que quede bien organizado, manteniendo las pruebas en verde.

Saltarse la fase de refactorización es la forma más habitual de hacer mal TDD: el código pasa las pruebas, pero se va degradando.

TDD produce como efecto una batería de pruebas automatizadas que acompaña al código desde el principio y que se ejecuta en cada integración, por lo que encaja con la integración continua.

Fuentes de TDD
Martin Fowler — Test-Driven Development (bliki): https://martinfowler.com/bliki/TestDrivenDevelopment.html
Elegir cuántas
Hacer test Art. 3
Art. 4
Integración continua y colaboración

Cayó en examen
· 1
TAI Bloque 3 · Tema 309
Integración continua y colaboración
El desarrollo de software moderno se apoya en plataformas de desarrollo colaborativo, en sistemas de control de versiones y en un conjunto de herramientas que automatizan la construcción, la prueba y la entrega del código. Este bloque cubre los conceptos y productos que la práctica del desarrollo colaborativo y la integración continua (CI) utiliza a diario, distinguiendo con precisión qué es cada herramienta, porque la principal fuente de error es confundir categorías (control de versiones, plataforma de alojamiento, herramienta de construcción, servidor de CI/CD, análisis de código).

Plataformas de desarrollo colaborativo de software
Una plataforma de desarrollo colaborativo (forge) aloja el código de un proyecto y añade servicios sociales y de gestión alrededor del repositorio: seguimiento de incidencias, wikis, revisión de código, ramas, control de acceso e integración con CI/CD. Los ejemplos canónicos son GitHub, GitLab, Bitbucket y SourceForge.

Ficheros estándar de un repositorio
Las plataformas como GitHub reconocen varios ficheros con nombre fijo en la raíz del repositorio:

README.md: suele ser lo primero que ve quien visita el repositorio; explica qué hace el proyecto, por qué es útil y cómo empezar a usarlo (instalación, arranque en local), además de dónde pedir ayuda y quién lo mantiene.

LICENSE: la licencia bajo la que se distribuye el código.

CODEOWNERS: define las personas o equipos responsables de cada parte del código, a quienes se pide revisión automáticamente en los pull requests.

CITATION.cff: indica cómo citar el software en trabajos académicos.

CONTRIBUTING.md: las pautas para contribuir al proyecto.

CVS (Concurrent Versions System) NO es una plataforma de desarrollo colaborativo: es un sistema de control de versiones (VCS) centralizado, precursor de Subversion (SVN). Conviene no confundir la herramienta que versiona los ficheros (CVS, Subversion, Git, Mercurial) con la plataforma web que aloja el proyecto y lo rodea de servicios colaborativos.

CodePlex fue un sitio web para alojar proyectos de software de código abierto creado por Microsoft. Ofrecía alojamiento de proyectos open source con control de versiones, seguimiento de incidencias y descargas. Microsoft anunció su cierre: dejó de admitir nuevos proyectos en marzo de 2017 y lo apagó definitivamente el 15 de diciembre de 2017, ofreciendo herramientas de migración a GitHub, que se había convertido en el estándar de facto para proyectos de código abierto.

Control de versiones y pull requests
En el flujo de trabajo con ramas, el mecanismo central de colaboración es la pull request (también "merge request" en GitLab). Una pull request es una propuesta para fusionar un conjunto de cambios de una rama en otra. El autor publica sus commits en una rama y solicita su incorporación a la rama de destino (por ejemplo, main); antes de la fusión, el equipo revisa el código, comenta las líneas, ejecuta las pruebas automáticas de CI y aprueba o rechaza. Es, por tanto, la unidad de revisión de código y de control de calidad previa a la integración.

Herramientas de construcción de proyectos (build tools)
Las herramientas de construcción automatizan la compilación, la gestión de dependencias, el empaquetado y la ejecución de pruebas. Las más habituales son:

Apache Maven y Apache Ant (ecosistema Java).
En Maven, además de las fases del ciclo de vida (clean, compile, test, package…), se pueden ejecutar directamente objetivos (goals) de un plugin con la sintaxis prefijo:objetivo (por ejemplo, mvn dependency:copy-dependencies). El plugin de Spring Boot para Maven ofrece el objetivo run, que lanza la aplicación desde la línea de órdenes: mvn spring-boot:run. Sus demás objetivos son, entre otros, start y stop (para pruebas de integración), repackage, build-image y test-run; no existe ningún objetivo launch, y mvn run spring-boot o mvn launch spring-boot no siguen la sintaxis prefijo:objetivo.

Gradle (Java/Android, basado en Groovy/Kotlin).

Make (mundo C/C++ y general).

MSBuild (.NET).

Subversion NO es una herramienta de construcción de proyectos: es un sistema de control de versiones. Versiona el código, pero no lo compila ni lo empaqueta. Es una confusión habitual: Subversion pertenece a la categoría de VCS, no a la de build tools.

Integración y entrega continuas (CI/CD)
La integración continua consiste en fusionar frecuentemente los cambios en una rama común y validarlos automáticamente con compilación y pruebas; la entrega/despliegue continuos llevan ese artefacto validado hasta los distintos entornos de forma automatizada. Los servidores de CI/CD orquestan este proceso "desde el código hasta el despliegue":

Bamboo, de Atlassian, es un producto para la gestión continua de software: automatiza compilación, pruebas y despliegue, creando un pipeline de entrega continua e integrándose con Jira y Bitbucket.

Otros servidores/servicios de CI/CD: Jenkins, GitLab CI/CD, TeamCity, Travis CI, CircleCI, GitHub Actions.

En GitHub Actions, los flujos de trabajo (workflows) se escriben en ficheros con sintaxis YAML, que deben tener extensión .yml o .yaml y almacenarse en el directorio .github/workflows del repositorio. Otras rutas no sirven para esto: .github/actions se usa habitualmente para guardar acciones propias, una carpeta workflows/ en la raíz no la lee GitHub Actions, y .git es el directorio interno donde Git guarda sus metadatos y su base de datos de objetos.

Contenedores: Docker
Docker es una herramienta de código abierto que empaqueta software en unidades estandarizadas llamadas contenedores. Un contenedor incluye todo lo necesario para que el software se ejecute: el código, el tiempo de ejecución (runtime), las bibliotecas y las herramientas de sistema. Al aislar la aplicación de la máquina anfitriona, garantiza que se ejecute igual en desarrollo, en integración continua y en producción, resolviendo el clásico "en mi máquina funciona" y facilitando el despliegue reproducible dentro del pipeline de CI/CD.

Herramientas de front-end: preprocesadores CSS
Un preprocesador CSS es una herramienta que mejora la funcionalidad del lenguaje de las hojas de estilo en las páginas web. Extiende CSS con características de las que este carece de forma nativa (o carecía históricamente): variables, anidamiento (nesting), mixins, funciones, operaciones y modularización mediante importaciones. El código escrito en la sintaxis del preprocesador se "compila" a CSS estándar que el navegador entiende. Los preprocesadores más difundidos son Sass/SCSS, LESS y Stylus.

Modelado UML
Entre las herramientas de diagramas UML, Papyrus UML (Eclipse Papyrus) es gratuita y de código abierto. Es un entorno de modelado basado en Eclipse, licenciado bajo la Eclipse Public License (EPL) y desarrollado por el CEA-List, que ofrece editores para todos los diagramas UML 2 definidos por el OMG y soporte para SysML. Puede usarse como aplicación independiente o como plugin de Eclipse. Frente a él, herramientas como Enterprise Architect, MagicDraw o Visual Paradigm son comerciales.

Análisis de calidad de código: SonarQube
SonarQube (de SonarSource/Sonar) es una plataforma de análisis estático de código (SAST). Inspecciona el código fuente sin ejecutarlo para detectar bugs, vulnerabilidades de seguridad y code smells (deuda técnica), y mide cobertura de pruebas, duplicidades y complejidad, integrándose en el pipeline de CI/CD y en el IDE. Da soporte a más de 40 lenguajes y se ofrece como SonarQube Server (autoalojado) y SonarQube Cloud.

Por tanto, es INCORRECTO describir SonarQube como una "solución diseñada para realizar análisis dinámico del código fuente": SonarQube realiza análisis estático, no dinámico (el análisis dinámico exige ejecutar el programa, que es lo que SonarQube precisamente no hace).

Junto a SonarQube hay otras herramientas de análisis estático que ayudan a mejorar la calidad del código: PMD, que busca defectos habituales en el código fuente (variables sin usar, bloques catch vacíos, código duplicado o excesivamente complejo), y los linters de JavaScript, como ESLint, que revisan el código sin ejecutarlo y señalan errores probables y reglas de estilo incumplidas. Mercurial, en cambio, no analiza el código: es un sistema de control de versiones distribuido, como Git, que registra y comparte los cambios del código pero no evalúa su calidad.

Resumen de categorías (para no confundirlas)
Categoría	Ejemplos	Contraejemplo típico
Control de versiones (VCS)	Git, Subversion, CVS, Mercurial	—
Plataforma colaborativa (forge)	GitHub, GitLab, Bitbucket, CodePlex	CVS (es VCS)
Herramienta de construcción	Maven, Ant, Gradle, Make	Subversion (es VCS)
Servidor CI/CD	Bamboo, Jenkins, GitLab CI	—
Contenedores	Docker	—
Análisis estático	SonarQube	(no es análisis dinámico)
Preprocesador CSS	Sass, LESS, Stylus	—
Modelado UML open source	Papyrus UML	—
Fuentes
Docker Inc. — What is a Container / Docker overview: https://www.docker.com/resources/what-container/

GitHub Docs — About pull requests: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests

Atlassian — Bamboo (Continuous Integration & Deployment): https://www.atlassian.com/software/bamboo

Apache Maven Project (herramienta de construcción): https://maven.apache.org/

Apache Subversion (control de versiones): https://subversion.apache.org/

Microsoft / CodePlex — cierre y migración a GitHub: https://learn.microsoft.com/ (anuncio de cierre de CodePlex, 15/12/2017)

Sonar — SonarQube Server documentation (análisis estático): https://docs.sonarsource.com/sonarqube-server

Eclipse Papyrus — entorno de modelado UML open source (EPL): https://eclipse.dev/papyrus/

Sass (preprocesador CSS): https://sass-lang.com/documentation/

OMG — Unified Modeling Language (UML) Specification: https://www.omg.org/spec/UML/

Elegir cuántas
Hacer test Art. 4
Art. 5
Herramientas CASE y generación de código y documentación
CASE son las siglas de Computer Aided Software Engineering, ingeniería del software asistida por ordenador. Una herramienta CASE es, según la norma ISO/IEC 14102:2008, un producto software que puede ayudar a los ingenieros de software proporcionando soporte automatizado a las actividades del ciclo de vida del software. La norma ISO/IEC 15940:2013 amplía la definición a los ingenieros de sistemas y a las actividades del ciclo de vida de los sistemas.

Una herramienta CASE puede dar soporte solo en áreas funcionales concretas o en una gran variedad de ellas: hay herramientas centradas en el modelado o el diseño, otras en la generación de código o de documentación, en las pruebas, en la gestión de la configuración…

Generación de código e ingeniería inversa
Un generador de código es una herramienta software que acepta como entrada los requisitos o el diseño de un programa y produce el código fuente que los implementa (ISO/IEC/IEEE 24765).

La ingeniería inversa es el enfoque que obtiene el diseño o los requisitos de un sistema a partir de su código, es decir, una representación de alto nivel del software a partir del código fuente (ISO/IEC/IEEE 24765). Es el camino contrario al de la generación de código.

El repositorio
Las herramientas CASE trabajan sobre un repositorio, un almacenamiento de datos organizado y persistente que permite recuperar los datos (ISO/IEC/IEEE 26511). En él se conservan los productos del desarrollo (modelos, especificaciones, documentación, código) para recuperarlos cuando hagan falta, a diferencia de una biblioteca de trabajo, en la que los datos se guardan y recuperan de forma temporal.

Normas sobre herramientas CASE
Norma	Objeto
ISO/IEC 14102:2008	Guía para la evaluación y selección de herramientas CASE
ISO/IEC TR 14471:2007	Guía para la adopción de herramientas CASE
ISO/IEC 15940:2013	Servicios del entorno de ingeniería del software (SEE)
La norma ISO/IEC TR 14471 llama proceso de adopción al conjunto de actividades mediante las cuales una organización generaliza el uso de herramientas CASE.

Fuentes de herramientas CASE
IEEE Computer Society — SEVOCAB, vocabulario de ISO/IEC/IEEE 24765 (definiciones de CASE tool, case, code generator, reverse engineering, repository y adoption process, con la norma de origen de cada una): https://pascal.computer.org/sev_display/index.action
Entornos de desarrollo integrado (IDE)
Un entorno de desarrollo integrado (IDE, Integrated Development Environment) es una herramienta que integra en un mismo entorno la edición del código fuente, la generación de ejecutables y otras funciones de apoyo al desarrollo (depuración, pruebas, control de versiones…). El Real Decreto 450/2010, que fija el título de Técnico Superior en Desarrollo de Aplicaciones Multiplataforma, le dedica el módulo profesional 0487 «Entornos de Desarrollo». Ese módulo pide evaluar entornos integrados de desarrollo analizando sus características para editar código fuente y generar ejecutables.

Funciones de un entorno de desarrollo
Los criterios de evaluación de ese módulo describen lo que un IDE permite hacer:

Editar programas y generar ejecutables a partir del código fuente. Un mismo entorno puede generar ejecutables a partir de código fuente de lenguajes diferentes, y un mismo código fuente puede compilarse con varios entornos de desarrollo.

Instalarse en versiones propietarias y libres, y añadir y eliminar módulos (complementos o plugins) que amplían sus funciones; por ejemplo, el módulo que permite trabajar con diagramas de clases.

Personalizarse y automatizarse, y configurar su sistema de actualización.

Depurar: el entorno ofrece herramientas de depuración y prueba que permiten definir puntos de ruptura (breakpoints) y hacer seguimiento, y examinar y modificar el comportamiento de un programa en tiempo de ejecución. También permite ejecutar pruebas unitarias y pruebas automáticas.

Optimizar el código: aplicar patrones de refactorización con las herramientas que proporciona, y revisar el código con un analizador de código.

Hacer el control de versiones integrado en el entorno de desarrollo y documentar las clases con las herramientas del propio entorno.

Generar código a partir de un diagrama de clases y, en sentido inverso, obtener un diagrama de clases mediante ingeniería inversa.

Las dos últimas funciones, generación de código e ingeniería inversa, son las mismas que se atribuyen a las herramientas CASE: el módulo 0487 las sitúa dentro del entorno de desarrollo.

Fuente del IDE
Real Decreto 450/2010, de 16 de abril, por el que se establece el título de Técnico Superior en Desarrollo de Aplicaciones Multiplataforma. Anexo I, módulo profesional 0487 «Entornos de Desarrollo»: resultados de aprendizaje 2 a 5 y contenidos básicos «Instalación y uso de entornos de desarrollo». BOE-A-2010-8067: https://www.boe.es/buscar/act.php?id=BOE-A-2010-8067
Generación de documentación
La documentación forma parte del ciclo de vida: el Real Decreto 450/2010 incluye la documentación entre las fases del desarrollo de una aplicación (análisis, diseño, codificación, pruebas, documentación, explotación y mantenimiento, entre otras) y, en el módulo 0487 «Entornos de Desarrollo», exige utilizar herramientas del entorno de desarrollo para documentar las clases, con los contenidos «Documentación. Uso de comentarios. Alternativas».

Igual que un generador de código produce el código a partir del diseño, un generador de documentación produce la documentación a partir del propio código fuente: lee las declaraciones y los comentarios de documentación escritos junto a ellas y genera páginas de referencia. Así la documentación vive junto al código y se vuelve a generar cuando este cambia.

Javadoc (Java): la herramienta javadoc analiza las declaraciones y los comentarios de documentación de un conjunto de ficheros fuente Java y produce las páginas HTML correspondientes, que describen las clases, interfaces, constructores, métodos y campos; sirve para generar la documentación de la API o la de la implementación. Un comentario de documentación empieza por /** y solo se reconoce si se coloca inmediatamente antes de la declaración que documenta: los que están dentro del cuerpo de un método se ignoran. Consta de una descripción principal seguida de etiquetas de bloque, cada una al principio de una línea, como @param (un parámetro), @return (el valor devuelto), @author, @version, @since, @see (enlace a otro elemento) o @deprecated (API que ya no debe usarse).

Doxygen: el programa doxygen analiza las fuentes y genera la documentación. Admite por defecto C, C++, Lex, C#, Objective-C, IDL, Java, PHP, Python, Fortran y D, además del lenguaje de descripción de hardware VHDL, y produce salida en HTML, LaTeX, RTF, XML, páginas de manual (man) y DocBook.

Python: un docstring es una cadena literal que aparece como primera sentencia de la definición de un módulo, función, clase o método, y se convierte en su atributo especial __doc__ (PEP 257).

Fuentes de la generación de documentación
Real Decreto 450/2010, de 16 de abril (BOE-A-2010-8067), Anexo I, módulo profesional 0487 «Entornos de Desarrollo»: resultado de aprendizaje 4, criterio g), y contenidos básicos «Optimización y documentación».

Oracle, JavaDoc Guide y Documentation Comment Specification for the Standard Doclet (Java SE 21): https://docs.oracle.com/en/java/javase/21/docs/specs/man/javadoc.html y https://docs.oracle.com/en/java/javase/21/docs/specs/javadoc/doc-comment-spec.html

Manual de Doxygen, «Getting started»: https://www.doxygen.nl/manual/starting.html

PEP 257, «Docstring Conventions»: https://peps.python.org/pep-0257/

Elegir cuántas
Hacer test Art. 5