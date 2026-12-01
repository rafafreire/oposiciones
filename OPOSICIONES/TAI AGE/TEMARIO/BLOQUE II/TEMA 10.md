Tema 1: Informática básica. Arquitectura de ordenadores
Informática básica. Representación y comunicación de la información: elementos constitutivos de un sistema de información. Características y funciones. Arquitectura de ordenadores. Componentes internos de los equipos microinformáticos.

1 ley
4 artículos
1 artículo con preguntas de examen
Actualizado a 1 de diciembre de 2026. Regístrate para recibir actualizaciones cuando la legislación cambie.


Arquitectura de Ordenadores
Arquitectura de Ordenadores y fundamentos (nivel técnico)

4 artículos
1 artículo cayó en examen
Escuchar

Configurar
🔊 Aprovecha el transporte, conducción, gimnasio, paseos, deporte y rutinas diarias para escuchar las leyes — todo suma

AA
Hacer test de Arquitectura de Ordenadores →
🔧 Elegir qué artículos entran
Art. 1
Representación y comunicación de la información
TAI Bloque II · Tema 201
Representación y comunicación de la información
El ordenador es una máquina digital que solo distingue dos estados físicos (presencia/ausencia de tensión), por lo que toda la información —números, texto, imagen, sonido— se codifica internamente en sistema binario. La unidad mínima de información es el bit (BInary digiT), que toma valor 0 o 1. El estudio de esta materia abarca los sistemas de numeración, las unidades de medida de la información y la lógica (álgebra de Boole y puertas lógicas) que gobierna los circuitos.

Sistemas de numeración posicionales
Un sistema posicional representa un número mediante dígitos cuyo peso depende de la base. Los cuatro sistemas relevantes en informática son:

Sistema	Base	Dígitos
Binario	2	0-1
Octal	8	0-7
Decimal	10	0-9
Hexadecimal	16	0-9 y A-F
En hexadecimal las letras equivalen a: A=10, B=11, C=12, D=13, E=14, F=15.

Conversión a decimal (teorema fundamental de la numeración): se multiplica cada dígito por la base elevada a su posición y se suman. Ejemplos verificables de la práctica de examen:

Octal 23 → 2·8 + 3 = 19 en decimal.

Octal 231 → 2·64 + 3·8 + 1 = 153 en decimal.

Hexadecimal 1C9 → 1·256 + 12·16 + 9 = 457 en decimal.

Conversión de decimal a otra base (divisiones sucesivas): se divide repetidamente entre la base y se leen los restos de abajo arriba.

342 en octal: 342/8=42 r6, 42/8=5 r2, 5/8=0 r5 → 526.

51 en octal → 63.

140 en hexadecimal → 8C (140 = 8·16 + 12).

303 en hexadecimal → 12F.

456 en binario → 111001000; 607 en binario → 1001011111.

Binario ↔ hexadecimal (agrupación de 4 bits). Cada grupo de 4 bits (nibble) equivale a un dígito hexadecimal, lo que hace la conversión inmediata:

Binario	Hex		Binario	Hex
10001110	8E		10110101	B5
10111011	BB		11100010	E2
11101011	EB		11010111	D7
10011010	9A		11110000	F0
11001010	CA		10100101	A5
El binario 1011101 (7 bits) se completa a 01011101 → 5D hexadecimal. Para el binario ↔ octal se agrupan bits de 3 en 3. El octal se convierte a hexadecimal pasando por binario o decimal; por ejemplo, octal 372 = 250 decimal = FA hexadecimal.

Al comparar magnitudes expresadas en bases distintas hay que llevarlas a una base común. Así, 1010110100₂ = 692 decimal supera a los otros candidatos; y entre varios números, 1A0 hexadecimal (=416) o 1226 octal (=662) pueden ser el menor según la comparación exigida.

Unidades de información
Los bits se agrupan en unidades mayores:

Nibble: agrupación de 4 bits (medio byte).

Byte (octeto): 8 bits = 2 nibbles. Por tanto, 4 nibbles = 2 bytes, y 2 bytes = 4 nibbles; 6 nibbles = 3 bytes.

El ancho de palabra (word size) indica el número de bits que el procesador maneja en paralelo (por ejemplo 32 o 64 bits), determinando el tamaño de los registros y del bus de datos.

Múltiplos: prefijos decimales (SI) frente a prefijos binarios (IEC)
Históricamente se usó "kilo", "mega", etc. de forma ambigua. La norma ISO/IEC 80000-13 (que sustituye a las subcláusulas 3.8 y 3.9 de IEC 60027-2) distingue con claridad dos familias:

Prefijos SI (potencias de 1000, base decimal): kilo (10³), mega (10⁶), giga (10⁹), tera (10¹²), peta (10¹⁵), exa (10¹⁸), zetta (10²¹), yotta (10²⁴). Cada escalón multiplica por 1.000:

1 kilobyte (KB) = 1.000 bytes; 1 KB = 0,001 MB.

1 petabyte (PB) = 1.000 TB; 1 exabyte (EB) = 1.000 PB = 1.000.000 TB; 1 zettabyte (ZB) = 1.000 EB; 1 yottabyte (YB) = 1.000 ZB.

Orden creciente de capacidad: Petabyte < Exabyte < Zettabyte < Yottabyte.

Prefijos binarios IEC (potencias de 1024 = 2¹⁰): kibi (Ki), mebi (Mi), gibi (Gi), tebi (Ti), pebi (Pi), exbi (Ei), zebi (Zi), yobi (Yi). Cada escalón multiplica por 1.024:

1 mebibyte (MiB) = 1.024 KiB; 1 gibibyte (GiB) = 1.024 MiB.

1 pebibyte (PiB) = 1.024 TiB = 1.048.576 GiB (1024²).

Esta distinción resuelve ejercicios de suma de capacidades: un disco de 1 GiB más otro de 1.024 KiB (= 1 MiB) suman 1.024 MiB + 1 MiB = 1.025 MiB.

Álgebra de Boole
El álgebra de Boole es un conjunto de leyes y reglas de operación de variables lógicas que solo pueden valer 0 (falso) o 1 (verdadero). Sus operaciones básicas son la suma lógica (OR, +), el producto lógico (AND, ·) y la negación (NOT, ′), y constituye el fundamento matemático del diseño de circuitos digitales.

Una tabla de verdad representa el valor que toma una función lógica para cada posible combinación de sus variables de entrada; con n variables tiene 2ⁿ filas.

Puertas lógicas
Las puertas lógicas implementan físicamente las operaciones booleanas:

Puerta	Salida en alta (1)
AND	solo si todas las entradas son 1
OR	si al menos una entrada es 1
NOT	invierte la entrada
NAND / NOR	negación de AND / OR
XOR (OR-exclusiva)	solo cuando las entradas son distintas
XNOR	solo cuando las entradas son iguales
La puerta XOR devuelve salida positiva únicamente cuando las señales de entrada son opuestas (una 0 y otra 1). Su expresión booleana es S = (A+B)·(A′+B′) (equivalente a A′B + AB′), es decir, "al menos una activa Y no ambas a la vez".

Fuentes
IEC — Prefixes for binary multiples (kibi, mebi, gibi…): https://www.iec.ch/prefixes-binary-multiples

ISO/IEC 80000-13:2025 (Quantities and units — Information science and technology): https://www.iso.org/standard/85712.html

BIPM — The International System of Units (SI), prefijos SI: https://www.bipm.org/en/measurement-units/si-prefixes

IEEE/IEC 60027-2 — Letter symbols to be used in electrical technology (prefijos binarios, antecedente): https://www.iec.ch

Elegir cuántas
Hacer test Art. 1
Art. 2
Sistemas de información: elementos, características y funciones
TAI Bloque II · Tema 201
Sistemas de información: elementos, características y funciones
Un sistema de información (SI) es un conjunto organizado de elementos que interactúan entre sí para recoger, almacenar, procesar y distribuir información con el fin de apoyar la toma de decisiones, la coordinación, el control y las operaciones de una organización. Un SI transforma datos (hechos en bruto) en información (datos procesados con significado y contexto) que resulta útil para sus usuarios.

Elementos (componentes) de un sistema de información
Un sistema de información se estructura habitualmente en cinco componentes básicos:

Hardware: el soporte físico. Son ejemplos de componente hardware el disco duro, la CPU, la memoria RAM, los dispositivos de entrada/salida (teclado, ratón, monitor, impresora) y los equipos de red. El disco duro es el elemento hardware responsable del almacenamiento persistente de datos.

Software: el conjunto de programas. Se divide en software de sistema (sistema operativo, controladores, utilidades) y software de aplicación. El software de aplicación es el que se utiliza específicamente para gestionar y procesar los datos del sistema de información (gestores de bases de datos, hojas de cálculo, aplicaciones de gestión, ERP, CRM), frente al software de sistema, que administra los recursos de la máquina.

Datos: la materia prima; los hechos almacenados y organizados (por ejemplo, en bases de datos) que el sistema procesa.

Personas (recursos humanos): usuarios finales y especialistas TIC que operan y mantienen el sistema.

Procedimientos: las normas, políticas y métodos que rigen el funcionamiento del sistema.

Un programa es un conjunto unitario de instrucciones que permite a una computadora realizar funciones diversas, como el tratamiento de textos, el diseño de gráficos, la resolución de problemas matemáticos o el manejo de bancos de datos.

A veces se añaden las redes/comunicaciones como sexto elemento, por su papel en la interconexión de recursos.

Características de la información útil
Para que la información generada por un SI aporte valor debe reunir un conjunto de características o atributos de calidad. La información útil debe ser, entre otras cosas, Relevante, Precisa, Completa y Adecuada (oportuna para el fin perseguido):

Relevancia: guarda relación directa con la necesidad o decisión concreta que se quiere apoyar; se descarta lo superfluo.

Precisión (exactitud): refleja fielmente la realidad, sin errores; datos exactos y correctos.

Completitud: contiene todos los elementos necesarios; no faltan datos imprescindibles para decidir.

Adecuación / oportunidad: se presenta en el momento, formato y nivel de detalle apropiados para quien la usa.

Otros atributos citados con frecuencia son la claridad, la accesibilidad, la verificabilidad y el coste razonable de obtención.

Funciones y tipos de sistemas de información
Las funciones básicas de todo SI se corresponden con un ciclo: entrada (captura de datos), procesamiento (transformación mediante operaciones y modelos), almacenamiento, salida (presentación de la información) y retroalimentación (control y ajuste).

Según el nivel organizativo al que sirven, se distinguen varios tipos:

TPS (Transaction Processing Systems): procesan las transacciones operativas diarias (nóminas, pedidos, facturación).

MIS (Management Information Systems / Sistemas de Información Gerencial): generan informes periódicos y resumidos para la gestión de nivel medio.

DSS (Decision Support System / Sistema de Soporte a Decisiones): un DSS es una herramienta que permite analizar las diferentes variables de negocio con la finalidad de apoyar el proceso de toma de decisiones. Es un sistema interactivo y flexible que combina modelos, datos y una interfaz de usuario para resolver problemas semiestructurados y no estructurados. Sus componentes clásicos son el subsistema de gestión de datos, el de gestión de modelos y la interfaz de usuario. Conviene subrayar que un DSS es un tipo de sistema de información, y no un componente de un sistema operativo.

EIS/ESS: sistemas de información para la alta dirección (ejecutivos).

Distinción frente al sistema operativo
No debe confundirse un sistema de información con un sistema operativo (SO). El SO es software de sistema que gestiona los recursos del ordenador; sus componentes típicos son el núcleo (kernel), el gestor de procesos, el gestor o administrador de memoria, el sistema de archivos, el gestor de dispositivos (drivers) y la interfaz de usuario (shell). Un sistema de soporte de decisión (DSS) no es un componente de un sistema operativo: pertenece al ámbito de los sistemas de información de gestión, no al de la administración de recursos de la máquina.

Sistemas de archivos distribuidos
En entornos de computación distribuida, el almacenamiento de datos de un SI puede apoyarse en sistemas de archivos distribuidos, que presentan a múltiples clientes un espacio de nombres común y transparente a la ubicación. Entre ellos destaca AFS (Andrew File System), un sistema de archivos distribuido desarrollado en la Universidad Carnegie Mellon (en colaboración con IBM) como parte del Andrew Project. AFS es el ejemplo prototípico de sistema de archivos distribuido orientado a la escalabilidad en entornos de computación distribuida: emplea un modelo cliente-servidor con espacio de nombres global, independencia de la ubicación, caché en el lado del cliente, notificación por callback de los cambios y replicación de datos de solo lectura. Su versión libre es OpenAFS, liberada por IBM en el año 2000. Otros sistemas de archivos distribuidos son NFS (Network File System, de Sun/Unix), SMB/CIFS (entornos Windows), HDFS (Hadoop) o GlusterFS; pero el sistema asociado por excelencia a la computación distribuida académica es AFS.

Resumen de claves
Componente hardware de un SI: disco duro (también CPU, RAM, periféricos).

Software para gestionar y procesar datos: software de aplicación.

AFS = sistema de archivos distribuido para computación distribuida (Carnegie Mellon; OpenAFS).

DSS = herramienta para analizar variables de negocio y apoyar la toma de decisiones; no es un componente del sistema operativo.

Información útil = Relevante, Precisa, Completa y Adecuada.

Fuentes
Andrew File System — Wikipedia: https://en.wikipedia.org/wiki/Andrew_File_System

OpenAFS Foundation, "What Is That?": https://www.openafsfoundation.org/technology/what-is-that/

OpenAFS — Wikipedia: https://en.wikipedia.org/wiki/OpenAFS

Sistemas de soporte a decisiones — Wikipedia (ES): https://es.wikipedia.org/wiki/Sistemas_de_soporte_a_decisiones

Elegir cuántas
Hacer test Art. 2
Art. 3
Arquitectura de ordenadores

Cayó en examen
· 3
TAI Bloque II · Tema 201
Arquitectura de ordenadores
La arquitectura de ordenadores describe la organización lógica y física de los componentes que permiten almacenar y procesar información. El modelo de referencia es la arquitectura de Von Neumann, propuesta por John von Neumann (físico y matemático húngaro-estadounidense). Define un ordenador digital de programa almacenado: una máquina que mantiene tanto sus instrucciones de programa como sus datos en una misma memoria de acceso aleatorio (RAM) de lectura-escritura.

Unidades funcionales de Von Neumann
Unidad Central de Proceso (CPU) o microprocesador: ejecuta las instrucciones de los programas y coordina las operaciones del sistema. Es el componente principal que ejecuta las instrucciones de un conjunto especificado.

Memoria principal: almacena los programas y datos necesarios para el procesador. Durante la ejecución, la CPU accede continuamente a la memoria principal para obtener datos e instrucciones y almacena allí los resultados parciales o finales.

Unidad de entrada/salida (E/S): facilita la comunicación entre el ordenador y los dispositivos externos (teclados, monitores, dispositivos de almacenamiento).

Buses: proveen una ruta compartida para la transmisión de datos entre componentes. Las líneas del bus del sistema se clasifican en datos, dirección y control. Muchas arquitecturas soportan Bus Mastering, que permite a un dispositivo iniciar operaciones de acceso directo a memoria (DMA, Direct Memory Access), leyendo o escribiendo en memoria de forma independiente de la CPU principal.

La arquitectura Harvard, por contraste, utiliza memorias separadas para datos e instrucciones, con buses independientes, de modo que la RAM queda dividida en dos espacios distintos. Se emplea hoy en cachés privadas de niveles bajos, cercanas a los núcleos. La limitación de Von Neumann es el uso de un único canal para datos e instrucciones, origen del cuello de botella de Von Neumann: una limitación en la velocidad de comunicación entre la CPU y la memoria. Puede aliviarse por varias vías (cachés, prebúsqueda, buses más anchos).

Componentes internos de la CPU
Los elementos fundamentales de una CPU son la Unidad Aritmético-Lógica (ALU), la Unidad de Control (CU) y los registros internos.

ALU: realiza todas las operaciones aritméticas y lógicas (AND, OR, NOT, etc.). Recibe como datos de entrada operandos. Su diseño influye en las operaciones que la ISA (Arquitectura del Conjunto de Instrucciones) puede soportar. Las ALU actuales incorporan capacidad para operaciones de punto flotante. La ALU no almacena ni recupera información de la memoria del sistema (eso corresponde a la CU y a la memoria) y no contiene el registro de instrucciones.

Unidad de Control (CU): supervisa la transferencia de información e indica a la ALU qué operación ejecutar; regula las señales de escritura/lectura y el estado de funcionamiento de la memoria interna, e inicia el entorno de ejecución de los programas.

Registros: el contador de programa contiene la dirección de la instrucción a ejecutar; el registro de instrucciones contiene la instrucción que se está ejecutando; el registro de dirección de memoria determina la capacidad de memoria direccionable (según su número de bits). El primer paso para escribir un dato es transferir la dirección de escritura al registro de dirección.

El ancho de palabra es el número de bits que el ordenador maneja en paralelo. El ciclo de instrucción consta de las fases fetch, decode, execute y writeback. Según cómo se acceda al operando, el direccionamiento puede ser inmediato (el dato está dentro de la propia instrucción), directo, indirecto e indexado.

Jerarquía de memoria y caché
La memoria secundaria y auxiliar se refiere a la capacidad de almacenamiento en disco duro y soportes ópticos y magnéticos, frente a la memoria principal (rápida y volátil). La memoria caché almacena temporalmente datos e instrucciones de uso frecuente para reducir la latencia de acceso a la memoria principal. Las cachés se organizan por niveles: cuanto más cerca del núcleo, más rápidas y de menor capacidad. La caché L1 está integrada en cada núcleo del procesador (cada núcleo tiene la suya, privada, normalmente dividida en caché de instrucciones y caché de datos): es la más rápida y la de menor capacidad (decenas de KB por núcleo). La L2 tiene mayor capacidad y es algo más lenta que la L1; en muchos procesadores actuales también es privada de cada núcleo. La L3 (o caché de último nivel, LLC) tiene mayor capacidad pero es más lenta que L2 y L1, y suele estar compartida entre todos los núcleos. Un fallo de caché (miss) ocurre cuando los datos solicitados no están en la caché. En la caché exclusiva, los datos se eliminan de la caché de procedencia una vez transferidos al nuevo nivel. La ubicación de bloques puede ser asociativa por conjuntos (la caché se divide en conjuntos con un número fijo de bloques). Las cachés web se clasifican en privadas, compartidas y de pasarela (gateway).

RISC, CISC, ARM y RISC-V
Los procesadores CISC (Complex Instruction Set Computing) disponen de un conjunto complejo de instrucciones. Los RISC (Reduced Instruction Set Computer) tienen un conjunto limitado de instrucciones simples, lo que aporta mayor eficiencia energética. La técnica de pipeline (segmentación) reduce el número de ciclos de reloj necesarios por instrucción. ARM significa Advanced RISC Machine: una arquitectura avanzada para microprocesadores RISC, la más utilizada en dispositivos móviles (smartphones y tabletas); usa un conjunto limitado de instrucciones simples. RISC-V es una arquitectura ISA de hardware libre.

Paralelismo, multiprocesamiento y computación distribuida
La taxonomía de Flynn clasifica según el número de flujos de instrucciones y datos: la arquitectura de Von Neumann encaja en SISD (una instrucción, un dato); MIMD designa varios procesadores autónomos que ejecutan simultáneamente instrucciones diferentes sobre datos diferentes. La segmentación (instruction pipelining) es la técnica frecuente para incrementar el paralelismo; el paralelismo a nivel de instrucción (ILP) busca aumentar la tasa de ejecución de instrucciones y la utilización de recursos. Una operación pipelined en la ALU divide las suboperaciones de una tarea entre varios ciclos de reloj.

Los sistemas multiprocesador utilizan dos o más procesadores en un mismo equipo. El multiprocesamiento simétrico (SMP) o de memoria compartida (MMC) comparte recursos como la memoria del sistema; se subdivide en UMA y NUMA. Con ocho o más procesadores aparecen cuellos de botella y ralentización. Sistemas operativos preparados para SMP: Windows 2000, XP y Linux. Un clúster es un sistema paralelo distribuido de ámbito local; la arquitectura en malla (GRID) utiliza de forma coordinada recursos heterogéneos. La escalabilidad vertical consiste en incrementar hardware en uno de los nodos.

Lógica y rendimiento
El álgebra de Boole cumple, entre otras, la propiedad conmutativa. Con a=1 y b=1, a OR b = 1; la OR exclusiva (XOR) se representa como a⊕b. La Ley de Amdahl describe la limitación del rendimiento por la presencia de un componente lento. FLOPS indica el número de operaciones de coma flotante por segundo, y MIPS, los millones de instrucciones de máquina por segundo.

Evolución histórica
El transistor aparece por primera vez en la segunda generación (1959-1964). La ALU integrada en un microprocesador surge por primera vez en la cuarta generación. Teclado y ratón son periféricos de entrada; los auriculares son de salida.

Fuentes
Michael J. Flynn — Flynn's taxonomy (SISD/SIMD/MISD/MIMD): https://en.wikipedia.org/wiki/Flynn%27s_taxonomy

RISC-V International — free and open ISA: https://riscv.org/specifications/ratified/

Arm — What is RISC / Advanced RISC Machine: https://www.arm.com/glossary/risc

IETF RFC 9111 — HTTP Caching (private/shared caches): https://datatracker.ietf.org/doc/html/rfc9111

MDN Web Docs — HTTP caching: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching

Wikipedia — Segunda generación de computadoras (transistor, 1959-1964): https://es.wikipedia.org/wiki/Segunda_generaci%C3%B3n_de_computadoras

Intel — What Is the Difference in Cache Memory Between CPUs for Intel® Xeon® Scalable Processors? (L1/L2 por núcleo, L3 compartida): https://www.intel.com/content/www/us/en/support/articles/000027820/processors/intel-xeon-processors.html

Arm — Learn the Architecture, A-profile: Caches: https://developer.arm.com/documentation/den0024/a/Caches

La Unidad de Control: decodificación de instrucciones y señales de control
En una máquina de Von Neumann, la Unidad de Control (UC) es la parte de la CPU que organiza y gobierna la ejecución de cada instrucción del programa almacenado en memoria. Es un circuito secuencial que implementa el ciclo de instrucción: acceder a la siguiente instrucción, leer sus operandos, hacer que se efectúe la operación indicada y guardar el resultado.

Su tarea central es la decodificación:

La instrucción leída de la memoria se coloca en el registro de instrucción (IR).

La UC analiza el código binario de esa instrucción (en particular, su código de operación) mediante un decodificador o una función lógica que toma como entrada el contenido del IR.

Como resultado de esa decodificación, la UC genera las señales de control adecuadas: unas internas a la CPU (registros, ALU, buses internos) y otras externas, en la interfaz con la memoria y con la entrada/salida.

Esas señales habilitan en cada momento las conexiones necesarias para que se cumpla cada paso del ciclo y condicionan el paso siguiente (por ejemplo, si el modo de direccionamiento exige leer antes un operando de memoria).

La UC no realiza ella misma los cálculos ni guarda los datos: la operación aritmética o lógica la efectúa la ALU, los datos e instrucciones residen en la memoria y la comunicación con el exterior corresponde a la unidad de entrada/salida. La UC es la que interpreta cada instrucción y coordina a todas esas unidades.

Según cómo se implemente la decodificación, la UC puede ser de lógica cableada (circuitos combinacionales y secuenciales fijos) o microprogramada (cada instrucción se traduce en una secuencia de microinstrucciones).

Elegir cuántas
Hacer test Art. 3
Art. 4
Componentes internos del equipo microinformático
TAI Bloque II · Tema 201
Componentes internos del equipo microinformático
Un equipo microinformático integra un conjunto de componentes internos coordinados alrededor de la placa base. Conocer su función, sus unidades de medida y las tecnologías de memoria es esencial para el nivel C1.

Placa base y chipset
La placa base (también placa madre o motherboard) es el componente que conecta y permite la comunicación entre los distintos componentes del equipo; sirve de enlace físico y electrónico entre todos los elementos (CPU, memoria, tarjetas, buses, fuente). Sobre ella se integran socket del procesador, zócalos de RAM, chipset, BIOS/UEFI, buses de expansión y conectores.

El chipset es el conjunto de circuitos responsable de la gestión y control de los recursos del sistema, como la memoria y el procesador, y del tráfico entre CPU, RAM, buses y periféricos. Componentes típicos de la placa son el chipset, el socket, los slots y el chip de la BIOS; un supuesto "chip EAC" no es un componente real de la placa base.

Los buses conectan la placa con las tarjetas de expansión. El bus ISA AT emergió con los IBM-PC AT, concebido para sistemas de 16 bits (ampliación del ISA original de 8 bits).

La BIOS guarda la configuración del sistema; su programa de configuración, al que se accede tras montar un disco o instalar una tarjeta, se denomina SETUP. Esa configuración (velocidad de buses, tipos de discos duros) se almacena en la memoria RAM-CMOS, alimentada por una pila.

Microprocesador (CPU)
El microprocesador o procesador (CPU) es considerado el cerebro del equipo: un conjunto de circuitos integrados para el control de los procesos de la máquina. Su rendimiento se mide con varias magnitudes:

Frecuencia de reloj: mide la velocidad del procesador, es decir, el número de veces por segundo que se repite un ciclo del reloj maestro (medida en Hz/GHz).

MIPS: millones de instrucciones de máquina por segundo.

FLOPS: unidad de medida de potencia en operaciones de coma flotante por segundo.

El silicio es el elemento químico que, por sus propiedades semiconductoras, tiene gran aplicación en la industria electrónica para la fabricación de transistores, base de los circuitos integrados.

Multinúcleo, multiprocesamiento y HyperThreading
Un procesador multinúcleo es un microprocesador con más de un núcleo, esto es, un único circuito integrado con dos o más unidades de procesamiento separadas. Los núcleos se integran en un solo chip o en varios chips dentro de un mismo paquete. Se denominan comúnmente multi-core y dual-core. En un procesador de dos núcleos hay dos núcleos trabajando de forma independiente dentro del mismo chip a la vez, lo que acelera los programas que admiten subprocesos múltiples (multithreading).

Frente al monoprocesador, el doble núcleo ofrece ventajas como menor consumo eléctrico por trabajo realizado, aunque presenta inconvenientes como fuentes de alimentación más potentes y necesita un mecanismo de arbitraje para evitar cuellos de botella en el acceso a recursos compartidos. Un procesador de cuatro núcleos supera al de dos en procesamiento simultáneo, no solo en multitarea.

El multiprocesamiento emplea dos o más procesadores físicos; requiere placas base de gran tamaño para montarlos con sus disipadores y ventiladores, y su principal inconveniente es el coste hardware.

El HyperThreading permite que un microprocesador trabaje como dos CPUs virtuales; no siempre es aplicable, pues no funciona en procesos que requieren la misma unidad funcional.

El SoC (System-On-a-Chip) es la tendencia, muy usada en smartphones, que integra todos o gran parte de los módulos de un sistema informático en un único circuito integrado o chip.

Memoria
La memoria es un dispositivo que mantiene constancia de la información pasada. Se clasifica en volátil (pierde datos sin corriente) y no volátil.

Memoria RAM (volátil)
La RAM almacena temporalmente los datos que un programa necesita mientras se ejecuta, permitiendo un acceso rápido. Es volátil: al interrumpirse el suministro eléctrico la información se pierde; no tiene capacidad de almacenamiento permanente. Su velocidad depende de la cantidad de operaciones realizadas por ciclo de reloj.

SRAM (estática): rápida, sin necesidad de refresco, basada en biestables (6 transistores/bit). DRAM (dinámica): un transistor y un condensador por bit, necesita refresco periódico; es más lenta y densa. Esta es la diferencia SRAM/DRAM: SRAM es estática y DRAM es dinámica.

SDRAM: memoria de acceso aleatorio dinámica sincrónica, sincronizada con el reloj del bus.

SDR (Single Data Rate): una operación por ciclo. DDR (Double Data Rate): dos operaciones por ciclo de reloj, enviando datos dos veces por ciclo.

Evolución DDR
Tipo	Significado	Nota característica
DDR	Double Data Rate	2 transferencias/ciclo
DDR2	2ª generación	trabaja al doble de la frecuencia del núcleo, 4 transferencias/ciclo
DDR3	3ª generación	menor voltaje; hasta ~2133 MT/s
DDR4	4ª generación	bus más rápido, hasta 3200 MT/s
DDR5	quinta generación de DDR	arquitectura de canal dividido (dual sub-channel), hasta ~8400 MT/s
DDR4 tiene una velocidad de bus más alta que DDR3. DDR5 introduce dos subcanales independientes por módulo y tasas muy superiores frente a los canales de DDR4.

Memorias RAM previas: FPM-RAM; EDO-RAM (Extended Data Output), que mejoraba a la FPM al enviar direcciones contiguas mientras se leía la columna anterior; la BEDO-RAM nunca salió al mercado porque los esquemas sincrónicos aportaron señales de reloj. La RDRAM / Rambus se considera una memoria tipo SDRAM (RAM dinámica sincrónica) de alto ancho de banda por protocolo.

Memorias especializadas: VRAM y GDDR son RAM dedicadas a la GPU/gráficos; HBM significa High Bandwidth Memory.

Caché
La memoria caché es una memoria de acceso rápido de la CPU. La caché L1 se encuentra en el núcleo del microprocesador; la L3 agiliza el acceso a datos e instrucciones no localizados en L1 o L2. La caché de disco es una porción de RAM asociada a un disco duro. Toda la jerarquía de caché se construye con SRAM.

Memoria no volátil
ROM (memoria de solo lectura): memoria interna. EEPROM: puede borrarse y grabarse repetidas veces eléctricamente.

NVRAM: almacena datos de forma no volátil; es un tipo de RAM estática (SRAM) respaldada.

MRAM: memoria no volátil que almacena la información mediante elementos magnéticos.

NAND Flash: no volátil; comparte similitudes con la DRAM pero difiere en velocidad y persistencia.

Almacenamiento, alimentación, gráficos y refrigeración
El disco duro almacena datos de forma permanente. La fuente de alimentación distribuye energía a todos los componentes. La tarjeta gráfica procesa y muestra imágenes y gráficos en el monitor. En refrigeración, es falso que un disipador de mayor tamaño siempre garantice mejor refrigeración: influyen material, flujo de aire y contacto térmico.

Una GPU integrada se basa en una arquitectura de memoria unificada (UMA): comparte una parte de la memoria del sistema con el controlador gráfico integrado. Una GPU dedicada (tarjeta gráfica), en cambio, dispone de memoria de vídeo propia en la tarjeta.

En Windows, el controlador de la tarjeta gráfica sigue el WDDM (Windows Display Driver Model), la arquitectura de controladores de pantalla de Windows, introducida con Windows Vista.

Fuentes
JEDEC / DDR5 SDRAM (JESD79-5), resumen técnico: https://en.wikipedia.org/wiki/DDR5_SDRAM

Especificación DDR5 y dual sub-channel (JEDEC, HEXUS): https://hexus.net/tech/news/ram/144145-jedec-releases-final-specification-ddr5-sdram/

SRAM vs DRAM y jerarquía de caché L1/L2/L3: https://www.diffen.com/difference/Dynamic_random-access_memory_vs_Static_random-access_memory

Intel, HyperThreading Technology: https://www.intel.com/content/www/us/en/architecture-and-technology/hyper-threading/hyper-threading-technology.html

Elegir cuántas
Hacer test Art. 4