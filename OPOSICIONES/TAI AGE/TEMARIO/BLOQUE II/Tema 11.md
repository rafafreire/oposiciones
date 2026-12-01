Tema 2: Periféricos: impresión, almacenamiento y visualización
Periféricos: conectividad y administración. Elementos de impresión. Elementos de almacenamiento. Elementos de visualización y digitalización. Elementos de videoconferencia.

1 ley
5 artículos
4 artículos con preguntas de examen
Temario de este tema actualizado el 30 de noviembre de 2026. Regístrate para recibir actualizaciones cuando la legislación cambie.

🆕 Qué ha cambiado en este tema (últimos 30 días)

Periféricos y Almacenamiento
Periféricos, impresión, almacenamiento y visualización (nivel técnico)

5 artículos
4 artículos cayeron en examen
Escuchar

Configurar
🔊 Aprovecha el transporte, conducción, gimnasio, paseos, deporte y rutinas diarias para escuchar las leyes — todo suma

AA
Hacer test de Periféricos y Almacenamiento →
🔧 Elegir qué artículos entran
Art. 1
Periféricos: conectividad y administración

Cayó en examen
· 2
TAI Bloque II · Tema 202
Periféricos: concepto y clasificación
Un periférico es todo dispositivo que se conecta a la unidad central de proceso para ampliar las capacidades funcionales del sistema. Su utilidad principal es facilitar la comunicación del procesador central con el entorno externo y resguardar (almacenar) datos; en otras palabras, comunican la CPU con el mundo exterior y almacenan información, actuando como puente entre el sistema y los elementos externos.

La clasificación clásica de los periféricos distingue tres grandes categorías:

Dispositivos (unidades) de entrada: introducen información en el ordenador. Ejemplos: teclado, ratón, escáner, micrófono, cámara web, lector de tarjetas, joystick.

Dispositivos (unidades) de salida: extraen información del sistema hacia el usuario. Ejemplos: monitor, impresora, altavoz.

Dispositivos (unidades) de almacenamiento de gran capacidad: discos duros, unidades SSD, unidades ópticas, memorias flash.

Algunos autores añaden los periféricos de comunicación (por ejemplo, el módem/fax, que permite intercambiar datos con otros equipos) y los periféricos de entrada/salida (E/S), que operan de forma bidireccional: intercambian información entre el sistema y el exterior en ambos sentidos. Un ejemplo típico de periférico E/S es la pantalla táctil, que a la vez es dispositivo apuntador y dispositivo de entrada de texto (además de salida visual).

Diferencia esencial: un periférico de entrada permite únicamente el ingreso de información y uno de salida permite únicamente la emisión; en cambio, un dispositivo E/S combina ambas funciones. El monitor y el altavoz son salidas (no entradas); el micrófono, aunque es entrada, es el menos adecuado para interactuar con una GUI. No todos los dispositivos de entrada requieren cable: muchos son inalámbricos, y no todos permiten comunicación bidireccional.

Un periférico se distingue de un componente central (CPU, memoria) en que es independiente y se conecta externamente, mientras que los componentes centrales son internos. La CPU (Unidad Central de Proceso) tiene como función principal interpretar y ejecutar las instrucciones de un programa informático.

El bus y el direccionamiento
Un bus es un conjunto de hilos (cables o líneas) que interconectan la CPU, la memoria y los periféricos. El bus de direcciones es el conjunto de líneas por el que el procesador envía la dirección de memoria o del dispositivo con el que quiere comunicarse. El direccionamiento es, por tanto, la forma en que el procesador selecciona el dispositivo con el que se comunica; cada dirección debe identificar unívocamente al periférico. El direccionamiento por selección lineal consiste en asignar un bit del bus de direcciones a cada puerto.

Existen dos modelos de gestión de E/S:

E/S mapeada en memoria (memory-mapped): usa el mismo bus de direcciones para memoria y dispositivos, y las mismas instrucciones de CPU sirven para acceder a ambos. Ventaja: menor complejidad al diseñar el procesador.

E/S independiente (aislada o por puertos): emplea instrucciones especiales de la CPU para la E/S. Ventaja: facilita la protección de E/S y los programas son más rápidos, con decodificación más sencilla e instrucciones de menor tamaño.

Los buses locales buscan maximizar la velocidad de la CPU para conectar periféricos de gran velocidad. Los buses ISA AT se introdujeron con los IBM-PC AT y estaban diseñados para arquitecturas de 16 bits. La interconexión mediante buffers tri-estado permite conectar en paralelo muchos periféricos, y la basada en MUX/DEMUX emplea multiplexores y demultiplexores. El acceso directo a memoria (DMA) es una técnica de gestión autónoma en la que los periféricos gestionan sus propias tareas de E/S de forma independiente, liberando a la CPU. Un sistema de E/S debe ser capaz de sincronizar dispositivos, direccionar y transferir datos (nunca «detectar troyanos», que no es función de E/S).

El controlador de dispositivo (hardware)
Las unidades de entrada y salida constan de dos partes: un componente mecánico, que es el propio dispositivo (el motor y los cabezales de un disco, el mecanismo de una impresora), y un componente electrónico, llamado controlador de dispositivo o adaptador. Los dispositivos complejos no se conectan directamente al procesador, sino a través de ese controlador, que guarda el estado del dispositivo, lo gobierna, comprueba los datos transferidos y se comunica con la CPU mediante sus registros; un mismo controlador puede gestionar varios dispositivos del mismo tipo. En el camino de la información, la secuencia es procesador, controlador, bus, interfaz y periférico: la interfaz y el cable son elementos distintos del controlador.

El término «controlador» se usa también para el software (driver): el conjunto de programas del sistema operativo que permite usar un dispositivo concreto. Para no confundirlos conviene precisar si se habla del componente hardware o del programa.

Tecnologías de interfaz hardware y conectividad
Los puertos son los conectores externos de la placa base (tarjeta madre) a los que se enchufan los periféricos. Las principales tecnologías de interfaz hardware son:

USB (Universal Serial Bus)
Es la interfaz más extendida para ratones, teclados, memorias flash y discos externos. Velocidades máximas por versión:

Estándar	Velocidad máxima
USB 2.0	480 Mbps
USB 3.0 / 3.1 Gen 1	5 Gbps
USB 3.1 Gen 2 (= USB 3.2 Gen 2)	10 Gbps
USB 3.2 Gen 2x2	20 Gbps (requiere conector USB-C)
USB4 (USB 4.0)	40 Gbps
El conector USB Type-C se introdujo junto con USB 3.1. Importante: USB-C se refiere solo a la forma del conector, no a la velocidad; por eso «USB Type-C» no es lo mismo que «USB 3.1». El USB 3.2 Gen 2x2 necesita obligatoriamente conectores USB-C para alcanzar sus 20 Gbps. La función Power Delivery (PD) 2.0, soportada por USB 3.2 Gen 2, permite ofrecer hasta 100 vatios de potencia para cargar dispositivos. El más rápido de la familia es USB 4.0.

Thunderbolt
Interfaz de alto rendimiento que combina en un solo cable transferencia de datos y vídeo. Thunderbolt 2 alcanza 20 Gbps y Thunderbolt 3 llega a 40 Gbps (sobre conector USB-C). Permite conexión en cadena (daisy-chain) de dispositivos sin necesidad de concentrador o switch. Un puerto Thunderbolt 3 admite también dispositivos USB-C (no solo Thunderbolt 3).

Vídeo y otras interfaces
HDMI: transmite vídeo y audio de alta definición por un solo cable. La especificación HDMI 2.1 alcanza un ancho de banda máximo de 48 Gbps.

DisplayPort: transmite vídeo y audio mediante paquetes de datos (micro-packets).

FireWire: utiliza el protocolo IEEE 1394; ofrece transmisión en tiempo real con baja latencia y sincronización isócrona de datos.

Wi-Fi: conexión inalámbrica a Internet y a la red local mediante router o punto de acceso.

Bluetooth: conexión inalámbrica de corto alcance (auriculares, altavoces, ratones).

Una VUI (Voice User Interface) no es una tecnología de interfaz de hardware, a diferencia de USB, Thunderbolt o HDMI. Por último, un dispositivo SAI (Sistema de Alimentación Ininterrumpida) es un protector de la energía eléctrica que garantiza el suministro ante cortes.

Teclados
La distribución QWERTZ se emplea principalmente en regiones germanohablantes (frente a la QWERTY anglosajona o la AZERTY francófona).

Fuentes
USB Implementers Forum (USB-IF), USB4® y especificaciones USB: https://www.usb.org/usb4 y https://www.usb.org/documents

Intel / Thunderbolt Technology, «Thunderbolt 3 – The USB-C That Does It All» (40 Gbps, 100 W): https://www.thunderbolttechnology.net/

HDMI Licensing Administrator, especificación HDMI 2.1 (48 Gbps): https://www.hdmi.org/spec/hdmi2_1 y https://www.hdmi.org/spec2sub/ultrahdmicables

IEEE 1394 (FireWire), IEEE Standards Association: https://standards.ieee.org/

VESA DisplayPort Standard: https://www.vesa.org/featured-technologies/displayport/

Elegir cuántas
Hacer test Art. 1
Art. 2
Elementos de impresión

Cayó en examen
· 1
TAI Bloque II · Tema 202
Elementos de impresión
La impresora es el periférico de salida que reproduce sobre un soporte físico (habitualmente papel) la información generada por el equipo. Se clasifica según su mecanismo de impresión en dos grandes familias: impresoras de impacto (el elemento impresor golpea el papel a través de una cinta entintada) e impresoras sin impacto (láser, inyección de tinta, térmicas, LED, sublimación). Conviene tener presente que «Ink Powered Impresión» no es ninguna categoría real de mecanismo de impresión.

Impresoras de impacto
Aplican presión mecánica sobre una cinta entintada. Sus tipos principales son las matriciales o de matriz de puntos, las de margarita y las de rueda/cadena o tambor. La inyección de tinta NO es una tecnología de impacto (es sin impacto).

Impresoras láser
Funcionamiento (electrofotográfico): un haz de luz (láser) incide sobre un tambor fotoconductor electrostático, descargando o cargando selectivamente su superficie según la imagen a imprimir. Las zonas cargadas atraen el tóner en polvo; la imagen así impregnada se transfiere al papel por contacto y se fija con calor (fusor). En resumen: utiliza luz para cargar eléctricamente el tambor de impresión y aplica un haz de luz sobre un tambor electrostático que cambia la carga de la superficie y posteriormente la imagen impregnada se transfiere al papel por contacto.

Ventajas: velocidad de impresión muy rápida y coste por página muy bajo, lo que las hace idóneas en entornos profesionales por velocidad, durabilidad y bajo coste por página, y para alto volumen de trabajo mensual.

Desventajas: su sistema de funcionamiento es complejo y se calientan con un uso intenso (el fusor genera calor).

Láser monocromo: imprime en un solo color (por norma general negro). Es la más adecuada para imprimir en un único color y para documentos en blanco y negro de alto volumen, por su gran velocidad y coste de impresión muy bajo.

Láser multifunción: integra impresión, escaneo, copia y a veces fax; permite ahorrar espacio y consumo y facilita el acceso al equipo de trabajo sin depender de servicios de terceros.

Impresoras LED
Variante de la tecnología electrofotográfica que sustituye el láser por una barra de diodos LED como fuente de luz sobre el tambor. Al no necesitar el conjunto óptico móvil del láser, su principal ventaja es un menor tamaño y mejor aprovechamiento del área de la impresora. Por ello es incorrecto afirmar que «su tamaño suele ser mayor que el de otros tipos».

Impresoras de inyección de tinta
Proyectan diminutas gotas de tinta líquida sobre el papel. En la variante térmica («inyección de tinta térmica» o burbuja), se aplica una corriente eléctrica a elementos resistivos que calientan la tinta, formando una burbuja que expulsa las gotas.

Ventajas: su capacidad para imprimir en color con gran resolución, calidad fotográfica y bajo coste inicial. Son las más económicas y comunes en entornos domésticos.

Inyección a color: mejor opción para documentos a color de alta calidad y para trabajar con mapas, imágenes y gráficos con calidad fotográfica.

Inyección multifunción: la más adecuada para integrar una amplia variedad de tareas en un solo aparato.

Impresoras térmicas
Emplean únicamente calor para fijar el texto sobre un papel termosensible, sin usar tinta ni tóner. Su principal ventaja es que no requieren tinta, lo que se traduce en un bajo coste de mantenimiento a largo plazo. Se usan mucho en tickets, etiquetas y TPV.

Sublimación de tinta
La impresión por sublimación utiliza el calor para transferir la tinta al soporte de impresión (la tinta sólida pasa a gas y se fija sobre el material). Ofrece degradados suaves y se emplea en fotografía y textil.

Impresoras 3D
No imprimen sobre papel: construyen objetos tridimensionales por adición sucesiva de material (fabricación aditiva). Son la opción adecuada para fabricar prótesis y elementos del campo de la medicina y piezas específicas para sectores industriales. Según la norma ISO/ASTM 52900, existen siete categorías de fabricación aditiva; una de ellas es la inyección de aglutinante (binder jetting), en la que un agente líquido aglutinante se deposita de forma selectiva para unir un material en polvo. Otras tecnologías 3D son la extrusión de material (FDM), la fotopolimerización (SLA) y la fusión de lecho de polvo (SLS).

Impresoras de tarjetas PVC
Las impresoras PVC permiten la impresión sobre tarjetas plásticas con el propósito de producir identificaciones (carnés, credenciales, tarjetas de acceso).

Modelos de color: RGB frente a CMYK
Modelo	Tipo de síntesis	Componentes	Uso principal
RGB	Aditivo (suma de luces)	Rojo, Verde, Azul	Pantallas y visualización
CMYK	Sustractivo (absorción de luz)	Cian, Magenta, Amarillo, Negro (Key)	Impresión sobre papel
La principal diferencia es que RGB es aditivo mientras que CMYK es sustractivo. Como las impresoras trabajan con tintas (síntesis sustractiva), es importante convertir los colores de RGB a CMYK antes de imprimir para garantizar la precisión del color en la impresión y evitar variaciones respecto a lo visto en pantalla.

Internet Printing Protocol (IPP)
El Internet Printing Protocol (IPP) es una colección de estándares abiertos que define un protocolo de impresión en red de alto nivel. Permite enviar trabajos de impresión, consultar las capacidades de la impresora y monitorizar su estado a través de redes IP. Fue desarrollado por el Printer Working Group (PWG) junto al IETF; IPP/1.1 fue adoptado como Internet Standard 92 en 2018 y su transporte se apoya en HTTP/HTTPS (esquema ipp/ipps). Es la base de tecnologías modernas como AirPrint e IPP Everywhere.

Fuentes
Printer Working Group — IPP FAQ y estándares: https://www.pwg.org/ipp/faq.html y https://www.pwg.org/ipp/

IETF Datatracker — RFC 8011 (IPP/1.1, STD 92): https://datatracker.ietf.org/doc/html/rfc8011

IETF Datatracker — RFC 7472 (IPP over HTTPS, esquema ipps): https://datatracker.ietf.org/doc/html/rfc7472

ISO/ASTM 52900 — Fabricación aditiva, principios generales y categorías (proyección de aglutinante / binder jetting): https://www.iso.org/standard/74514.html

W3C — CSS Color Module (modelos RGB) y perfiles de color: https://www.w3.org/TR/css-color-4/

Elegir cuántas
Hacer test Art. 2
Art. 3
Elementos de almacenamiento

Cayó en examen
· 3
TAI Bloque II · Tema 202
Elementos de almacenamiento
Un periférico de almacenamiento es aquel que permite guardar datos de forma persistente (disco duro, SSD, disco compacto CD/DVD, memoria USB, cinta). Se distingue de un SAI (Sistema de Alimentación Ininterrumpida, en inglés UPS), que no almacena datos: es un dispositivo protector de la energía eléctrica que mantiene el suministro ante cortes.

Unidades de medida
La unidad mínima es el bit. Las agrupaciones básicas son:

1 byte = 8 bits.

1 nibble = 4 bits (medio byte); por tanto cuatro nibbles = 16 bits = 2 bytes.

64 Gbit = 8 GByte (se dividen los bits entre 8).

16 MByte = 128 Mbit = 2^17 Kbit (16 × 8 × 1024 kbit).

Hay que diferenciar el sistema decimal (SI) del sistema binario (IEC):

Decimal (potencias de 10)	Binario (potencias de 2)
1 KB = 10^3 bytes	1 KiB = 1024 bytes
1 MB = 10^6	1 MiB = 1024 KiB
1 TB = 10^12 bytes	1 TiB = 1024 GiB
Así, 1 MiB = 1024 KiB y 1 GiB = 1024 MiB; un disco de 1 GiB más otro de 1024 KiB (= 1 MiB) suman 1025 MiB. Ordenadas de mayor a menor capacidad: Yottabyte > Zettabyte > Exabyte > Petabyte > Terabyte > Gigabyte. Entre estas, el Yottabyte es la mayor y el Petabyte la menor.

Disco duro mecánico (HDD)
El disco duro convencional (HDD) almacena datos sobre platos o discos magnéticos que giran mientras cabezales de lectura/escritura acceden a ellos. Sus zonas son:

Plato: cada uno de los discos físicos.

Cara: cada uno de los dos lados de un plato (NO es el sector).

Pista: circunferencia concéntrica de una cara.

Sector: la mínima porción direccionable de una pista (NO es "cada lado de un plato").

Cilindro: conjunto de pistas situadas en la misma posición en todos los platos, es decir una pila vertical de pistas (NO de sectores).

El tamaño de sector y de bloque no tiene por qué ser siempre de 512 bytes (existe Advanced Format de 4096 bytes). La desfragmentación reordena los archivos para que queden contiguos, sin fragmentos dispersos, mejorando el acceso en HDD. El HDD mecánico es el dispositivo que suele ofrecer mayor capacidad por menor coste.

El sistema de archivos no asigna el espacio sector a sector, sino en clústeres (unidades de asignación): un clúster es una unidad lógica formada por uno o más sectores contiguos, y su tamaño depende del tamaño de la partición.

Unidad de estado sólido (SSD)
SSD significa Solid State Drive (unidad de estado sólido): un dispositivo que almacena datos en memoria no volátil sin partes móviles, fabricado con componentes exclusivamente electrónicos (circuitos integrados). Emplea memoria flash basada en puertas lógicas NAND, y es precisamente esa memoria flash la que hace que los datos no se borren al apagar el equipo (no es volátil, a diferencia de la RAM). Afirmar que un SSD es "como RAM pero volátil" es incorrecto.

Ventajas frente al HDD: mayor velocidad de acceso, menor tiempo de acceso y latencia, menor consumo de energía, copia/duplicación de archivos más rápida, arranque más rápido (no hay platos que deban alcanzar velocidad constante) y menor sensibilidad a golpes al carecer de partes móviles. Desventajas: mayor coste que un HDD y vida útil limitada por el desgaste de las celdas, medida en TBW (TeraBytes Written, terabytes escritos que las memorias soportan); depende del uso intensivo de escritura/lectura.

El SSD no pierde información por magnetismo (a diferencia del HDD) y no debe desfragmentarse: la desfragmentación no tiene sentido y conviene desactivarla. Componentes típicos son la memoria flash NAND y la controladora; un electroimán NO es componente de un SSD. Formatos físicos: 2,5" o 3,5", mSATA, M.2 y NF1.

Al optimizar unidades, Windows aplica por defecto la operación que corresponde al tipo de unidad: un HDD se desfragmenta y un SSD con soporte TRIM se optimiza con TRIM (retrim), sin desfragmentarlo.

Tipos de celda
SLC (Single Level Cell): 1 bit por celda; la más duradera y de rendimiento constante, idónea para entornos empresariales.

MLC: 2 bits por celda.

TLC (Triple Level Cell): tres bits por celda.

QLC: 4 bits por celda.

No toda tecnología de estado sólido es NAND: el SSD Optane (3D XPoint) no se basa en memoria NAND Flash.

Gestión del desgaste
TRIM: comando/tecnología que permite a la unidad gestionar cómo borra los datos, evitando la degradación de rendimiento tras mucho uso en memorias NAND.

Garbage Collection (GC), recolección de basura: útil cuando el PC no está encendido todo el día; se combina con TRIM (p. ej. en ZFS).

Wear leveling (nivelación de desgaste): distribuye uniformemente las escrituras entre todas las celdas; junto a la gestión de bloques defectuosos mitiga la vida útil limitada.

SSHD (disco híbrido)
El SSHD combina un HDD tradicional con una parte SSD de caché: ofrece el rendimiento cercano al SSD con la capacidad de un HDD y a menor coste. Frente a un SSD puro, su inconveniente es una velocidad de transferencia más lenta; frente a un HDD, su ventaja es mayor velocidad de transferencia.

Interfaces y buses de conexión
PATA (IDE paralelo): interfaz antigua que soporta hasta 133 MB/s (Ultra ATA/133).

SATA: comunicación/señalización en serie; es la interfaz clásica de discos y la más antigua de las usadas hoy en SSD de consumo. eSATA (basado en SATA II) es más rápido que USB 2.0 pero más lento que USB 3.0.

SCSI: en discos mecánicos ofrecía mayor velocidad de transferencia que PATA/SATA de consumo.

PCIe: conecta el SSD directamente a la CPU, evitando el controlador SATA.

NVMe (Non-Volatile Memory express): especificación de interfaz de controlador de host para memoria no volátil; funciona sobre PCIe y alcanza del orden de 20 veces más IOPS que SATA.

M.2: formato compacto ideal para portátiles/ultraportátiles. U.2: interfaz de alta velocidad para SSD empresariales. mSATA: formato mini. DVI NO es interfaz de almacenamiento (es de vídeo).

M.2 es un factor de forma (un formato físico, definido por PCI-SIG), no un protocolo: una unidad M.2 puede comunicarse por SATA o por PCIe, y la mayoría de los SSD M.2 son NVMe.

ReadyBoost, introducido en Windows Vista, usa memorias USB/flash como caché para mejorar el rendimiento.

RAID
Nivel	Técnica	Mín. discos
RAID 0	striping por bloques, sin paridad; alto rendimiento; limitado por el disco más pequeño	2
RAID 1	disk mirroring (espejo), redundancia; fiabilidad muy alta	2
RAID 3	división a nivel de bytes con disco de paridad dedicado	3
RAID 4	división a nivel de bloques con disco de paridad dedicado (cuello de botella en escritura)	3
RAID 5	división a nivel de bloques con paridad distribuida entre todos los discos	3
En RAID 1 conviene usar controladoras de disco independientes y puede dividirse el espejo para hacer copias de seguridad. La paridad de RAID 3 se calcula con los bits correspondientes; en RAID 5 se recomienda soporte hardware para calcularla eficientemente.

Otros conceptos
ZFS + SSD: puede usarse un SSD como ZIL (ZFS Intent Log), tecnología de registro de intención de ZFS (Solaris 10u6, OpenSolaris); se combina con TRIM y GC.

exFAT: sistema de ficheros usable de forma nativa en Windows (volúmenes > 32 GB) y macOS.

Algoritmo Gutmann: método de sobrescritura que asegura el borrado irrecuperable de un archivo.

Fuentes
SATA-IO, SATA Revision 3.0 FAQ: https://sata-io.org/sites/default/files/documents/SATA-Revision-3.0-FAQ-FINAL.pdf

Wikipedia (EN), Serial ATA (velocidades SATA I/II/III, comparación con PATA/133): https://en.wikipedia.org/wiki/Serial_ATA

Kingston Technology, What is NVMe SSD technology: https://www.kingston.com/en/ssd/what-is-nvme-ssd-technology

TechTarget, NVMe SSD speeds explained (IOPS SATA vs NVMe): https://www.techtarget.com/searchstorage/feature/NVMe-SSD-speeds-explained

NVM Express, NVMe Base Specification: https://nvmexpress.org/specifications/

SNIA, Solid State Storage / NAND Flash (tipos de celda SLC/MLC/TLC/QLC, wear leveling, TRIM): https://www.snia.org/

Oracle, ZFS Intent Log (ZIL) and separate log devices: https://docs.oracle.com/cd/E19253-01/819-5461/gfgaa/index.html

Microsoft Learn, exFAT file system specification: https://learn.microsoft.com/en-us/windows/win32/fileio/exfat-specification

BOE-A-2025-26262 (epígrafe oficial del temario TAI)

Elegir cuántas
Hacer test Art. 3
Art. 4
Elementos de visualización y digitalización

Cayó en examen
· 1
TAI Bloque II · Tema 202
Elementos de visualización y digitalización
Este apartado del temario cubre los periféricos y formatos relacionados con mostrar (visualización) y capturar (digitalización) información gráfica: interfaces y tecnologías de pantalla, escáneres, modelos de color, y los formatos de imagen y vídeo más habituales.

Digitalización de la información
La digitalización es el proceso de conversión de datos analógicos (una señal continua: luz, sonido, tensión) en datos digitales (valores discretos, representados en binario). En imagen, la unidad mínima es el píxel, y la cantidad de información que describe cada píxel se llama profundidad de color (o profundidad de bits).

La relación entre bits por píxel y número de colores representables es una potencia de dos: con n bits se pueden codificar 2ⁿ colores.

Bits por píxel	Colores disponibles
1 bit	2 colores (2¹)
4 bits	16 colores (2⁴)
8 bits	256 colores (2⁸)
24 bits	16,7 millones (2²⁴, «color verdadero»)
Así, 1 bit por píxel permite elegir 2 colores, y un archivo con 4 bits por píxel (típico de un GIF de color indexado) dispone de 16 colores.

Modelos de color: RGB, CMYK y HSB
RGB (Red, Green, Blue): modelo aditivo, propio de las pantallas emisoras de luz.

CMYK (Cyan, Magenta, Yellow, Key/negro): modelo sustractivo, propio de la impresión.

HSB (Hue, Saturation, Brightness; en español Tono, Saturación y Brillo): modelo basado en la percepción humana del color. Describe tres características:

Tono (Hue): el color en sí (rojo, verde, azul…), medido en grados (0°–360°) sobre la rueda de color.

Saturación (Saturation): la intensidad o pureza del color, como porcentaje de 0 % (gris) a 100 % (color puro).

Brillo (Brightness): la luminosidad u oscuridad relativa del color, de 0 % (negro) a 100 % (blanco).

Es un error frecuente confundir los términos: la luminosidad u oscuridad relativa medida de 0 % (negro) a 100 % (blanco) corresponde al brillo, NO a la saturación. La saturación mide la pureza o intensidad del color.

Formatos de archivo de imagen
Formato	Compresión	Colores / profundidad	Transparencia	Uso idóneo
GIF	Sin pérdida (LZW)	Color indexado, máx. 256 (8 bits)	Sí (1 bit, binaria)	Paletas de color limitadas, animaciones
JPEG	Con pérdida	Hasta 24 bits (color verdadero)	No	Fotografía
PNG	Sin pérdida	Hasta 48 bits (16 por canal)	Sí (canal alfa)	Gráficos web con transparencia
TIFF	Sin pérdida (o sin comprimir)	Alta (hasta 48 bits)	Sí	Edición profesional de imágenes
Detalles que el temario evalúa:

GIF usa una paleta de color indexado y es el más adecuado para imágenes con una paleta de colores limitada.

JPEG significa Joint Photographic Experts Group y emplea compresión con pérdida: su principal ventaja es el pequeño tamaño de archivo, pero su desventaja es que la calidad de la imagen se degrada con cada compresión.

PNG significa Portable Network Graphics. Su característica principal es la compresión sin pérdida; entre sus ventajas destacan que soporta transparencia de canal alfa y que admite una profundidad de color de hasta 48 bits (16 bits por canal RGB).

TIFF es el formato preferido para la edición profesional por su calidad sin pérdida y alta profundidad de color.

Formatos y códecs de vídeo
Los códecs comprimen y descomprimen vídeo. Entre los más relevantes:

VP9: códec de vídeo abierto y libre de regalías desarrollado por Google, sucesor de VP8.

AV1 (AOMedia Video 1): nuevo códec de vídeo abierto y libre de regalías, desarrollado por la Alliance for Open Media como sucesor de VP9. Es un códec de vídeo, por lo que es FALSO afirmar que sea «un formato de compresión de audio de alta eficiencia».

OGM (OGG Media): formato contenedor libre capaz de almacenar audio y vídeo.

Otros formatos de vídeo/contenedor: MP4, AVI, MKV, WebM, MPEG. ODT (OpenDocument Text) NO es un formato de vídeo: es un formato de documento de texto ofimático.

Tecnologías e interfaces de visualización
VGA (Video Graphics Array): interfaz de hardware que transmite vídeo analógico desde el ordenador a un monitor o proyector. Es una salida que solo ofrece señal en modo analógico (a diferencia de DVI, HDMI o DisplayPort, que son digitales).

OLED (Organic Light-Emitting Diode): tecnología de pantalla que utiliza una capa de material orgánico que emite luz propia para mostrar imágenes. Al ser autoemisiva, no necesita retroiluminación, a diferencia del LCD.

Resoluciones de pantalla habituales
La resolución de una pantalla es el número de píxeles en horizontal por el número de píxeles en vertical. Las denominaciones más usadas, en formato panorámico 16:9, son:

Denominación	Resolución
HD (720p)	1280 x 720 píxeles
Full HD (1080p)	1920 x 1080 píxeles
WQHD / QHD (1440p)	2560 x 1440 píxeles
4K Ultra HD (2160p)	3840 x 2160 píxeles
8K UHD (4320p)	7680 x 4320 píxeles
En formato 16:10, más alargado en vertical, la resolución de 1920 x 1200 píxeles se llama WUXGA; no es una resolución HD.

Así, WQHD equivale a 2560 x 1440 píxeles, cuatro veces los píxeles de HD 720p; el formato 1920 x 1080 recibe el nombre de Full HD para distinguirlo del HD de 1280 x 720, y es también la resolución de la televisión de alta definición (HDTV).

Dispositivos de digitalización: escáneres
El escáner captura documentos o imágenes físicas y las convierte en datos digitales. Tipos principales:

Escáner plano (flatbed): el más común de sobremesa.

Escáner de tambor (drum): de gran tamaño y elevada resolución óptica, permite escaneos por modelos de color CMYK o RGB; por su calidad se emplea en estudios de diseño gráfico o artístico.

Escáner 3D: dispositivo de entrada idóneo para capturar imágenes y realizar modelado 3D, obteniendo la geometría de objetos reales.

Nota sobre portabilidad: entre los tipos clásicos citados (plano, de tambor, de rodillo/alimentación), ninguno se considera propiamente portátil en el sentido del temario, ya que son equipos de sobremesa o de gran formato.

Fuentes
W3C — Portable Network Graphics (PNG) Specification (profundidad de color hasta 48 bits, canal alfa): https://www.w3.org/TR/PNG-DataRep.html y https://w3c.github.io/png/

W3C — GIF / especificaciones de imagen y color indexado: https://www.w3.org/Graphics/GIF/spec-gif89a.txt

ISO/IEC 10918 — JPEG (Joint Photographic Experts Group): https://jpeg.org/jpeg/

Alliance for Open Media — AV1 codec (códec de vídeo, sucesor de VP9): https://aomedia.org/av1/

Google / WebM Project — VP9 video codec: https://www.webmproject.org/vp9/

Xiph.Org Foundation — Ogg / OGM (audio y vídeo libre): https://xiph.org/ogg/

VESA — VGA (Video Graphics Array), señal analógica: https://vesa.org/

OASIS — OpenDocument Format (ODT, documento de texto): https://www.oasis-open.org/committees/office/

Elegir cuántas
Hacer test Art. 4
Art. 5
Elementos de videoconferencia
Concepto
Una videoconferencia es una comunicación en tiempo real y bidireccional de audio y vídeo (y, opcionalmente, de datos) entre dos o más puntos. Interesa en dos planos: los dispositivos que captan y reproducen imagen y sonido, y la infraestructura y los protocolos que los transportan por la red.

Componentes de un puesto y de una sala
Elemento	Función
Cámara web	Entrada de vídeo de un puesto individual
Cámara PTZ	Cámara motorizada de sala con giro horizontal (pan), inclinación vertical (tilt) y zoom, gobernada a distancia
Micrófono	Entrada de audio; en salas, matrices de micrófonos (beamforming) que captan la voz desde toda la sala
Altavoz y pantalla	Salida de audio y de imagen (participantes remotos y contenido compartido)
Barra de vídeo	Equipo todo en uno que integra cámara, matriz de micrófonos y altavoces, a menudo con el software de videoconferencia incorporado
Terminal o códec de sala	Codifica y descodifica audio y vídeo y establece la llamada
La cámara PTZ suele guardar posiciones predefinidas (presets) de giro, inclinación y zoom, a las que se salta con un botón del mando. Muchos equipos de sala añaden seguimiento del orador y encuadre automático según el número de asistentes.

Cancelación de eco
El problema acústico típico es el eco: lo que suena por los altavoces vuelve a entrar por el micrófono. La cancelación de eco consiste en eliminar de la señal del micrófono el sonido que se está reproduciendo. Se completa con el control automático de ganancia y la supresión de ruido; en los navegadores, las tres se gobiernan con las propiedades echoCancellation, autoGainControl y noiseSuppression de la API de captura de medios del W3C.

Infraestructura multipunto: MCU y SFU
MCU (Multipoint Control Unit): recibe los flujos de todos y, en su modo típico, los descodifica y los mezcla (en vídeo, un mosaico con una ventana por participante; en audio, la suma de voces) y envía a cada uno un único flujo. En audio, cada participante recibe la mezcla de los demás salvo la suya, para no provocar eco. Mezclar exige transcodificar, lo que consume recursos y añade retardo.

SFU (Selective Forwarding Unit; el IETF la llama Selective Forwarding Middlebox): no mezcla, reenvía selectivamente a cada receptor el flujo o la capa que conviene según su ancho de banda o la disposición de pantalla. Se apoya en la codificación escalable o en el simulcast (el emisor envía varias calidades). Frente a la MCU que transcodifica, tiene retardo muy bajo, no procesa la señal y escala a muchos usuarios; a cambio, cada terminal descodifica varios flujos. Ejemplo de código abierto: Jitsi Videobridge, una SFU que retransmite el vídeo en lugar de mezclarlo.

Completan la infraestructura las pasarelas (gateways), que interconectan redes o protocolos distintos, y los servidores de señalización, que localizan a los participantes y negocian la sesión.

Protocolos y estándares
H.323 (UIT-T)
La Recomendación UIT-T H.323 (Packet-based multimedia communications systems) regula la comunicación multimedia sobre redes de paquetes que pueden no garantizar la calidad de servicio. El audio es obligatorio; vídeo y datos, opcionales. Componentes:

Componente	Función
Terminal	Punto final de comunicación en tiempo real y bidireccional
Gateway (pasarela)	Comunica la red de paquetes con terminales de redes de conmutación de circuitos (por ejemplo, H.320 sobre RDSI)
Gatekeeper	Entidad opcional que hace la traducción de direcciones (alias a dirección de transporte), el control de admisión y el control del ancho de banda de los equipos de su zona
MCU	Permite conferencias de tres o más terminales. Consta de un controlador multipunto (MC), obligatorio, que negocia capacidades, y de procesadores multipunto (MP), opcionales, que mezclan o conmutan los flujos
H.323 agrupa otras recomendaciones: H.225.0 (señalización de llamada y canal RAS —registro, admisión y estado— con el gatekeeper), H.245 (control: intercambio de capacidades y canales lógicos) y H.235 (seguridad). Todo terminal H.323 debe soportar el audio G.711.

SIP (IETF)
El SIP (Session Initiation Protocol, RFC 3261) es un protocolo de señalización de nivel de aplicación para crear, modificar y terminar sesiones. Es de texto y sigue un modelo petición/respuesta parecido a HTTP. Elementos: agentes de usuario, servidores proxy (encaminan las peticiones hacia la ubicación del usuario) y registrador (atiende las peticiones REGISTER). Puertos por defecto: 5060 (UDP, TCP o SCTP) y 5061 (TLS). Los medios se describen con SDP (RFC 8866), que se negocia con el modelo oferta/respuesta (RFC 3264).

WebRTC
WebRTC (comunicación en tiempo real en la web) permite estas comunicaciones desde el navegador. Une una API JavaScript del W3C (RTCPeerConnection) y protocolos del IETF:

La señalización no está normalizada: cada aplicación usa la suya (SIP sobre WebSockets, XMPP o una propia).

Para atravesar NAT usa ICE, que se apoya en STUN (descubre la IP y el puerto públicos asignados por el NAT) y TURN (un servidor de retransmisión cuando no cabe la conexión directa).

RTP y RTCP
El RTP (RFC 3550) transporta extremo a extremo audio y vídeo en tiempo real, pero no reserva recursos ni garantiza la calidad de servicio. Lo acompaña RTCP, que informa de la calidad de la distribución: sus informes de emisor (SR) y receptor (RR) incluyen la fracción de paquetes perdidos y el jitter entre llegadas. RTCP no debería superar el 5 % del ancho de banda de la sesión; Por convención (RFC 3550), RTP usa un puerto par y RTCP el impar siguiente; WebRTC, en cambio, exige poder multiplexar RTP y RTCP en un mismo flujo, negociándolo antes en la señalización (RFC 8834).

Códecs de vídeo y de audio
Códec	Tipo	Rasgos
H.264 / AVC (= ISO/IEC 14496-10)	Vídeo	Evolución de H.261, H.262 y H.263
H.265 / HEVC (= ISO/IEC 23008-2)	Vídeo	High Efficiency Video Coding, sucesor de H.264 para lograr mayor compresión
VP8	Vídeo	Formato descrito en el RFC 6386 (autores de Google)
VP9	Vídeo	Códec abierto del proyecto WebM (2013)
AV1	Vídeo	Códec abierto de la Alliance for Open Media (2018), libre de regalías
G.711	Audio	PCM, 8 bits × 8.000 muestras/s = 64 kbit/s; leyes A (PCMA) y µ (PCMU)
G.722	Audio	Banda ancha (50-7.000 Hz), SB-ADPCM a 64, 56 o 48 kbit/s
Opus (RFC 6716)	Audio	De 6 kbit/s (voz) a 510 kbit/s (música estéreo); con corrección de errores (FEC)
WebRTC obliga a implementar VP8 y H.264 (vídeo) y Opus y G.711 (audio).

Calidad de la comunicación
Ancho de banda: limita la calidad que puede recibir cada participante; la SFU se adapta a él y Opus trabaja por defecto con tasa de bits variable.

Latencia (retardo en un sentido): según UIT-T G.114, por debajo de 150 ms la interactividad es prácticamente transparente, y no deben superarse los 400 ms en la planificación general de redes.

Jitter: variación del retardo entre paquetes; lo absorbe en el receptor un búfer de compensación (de-jitter buffer). Indica congestión transitoria; la pérdida de paquetes, congestión persistente.

Pérdida de paquetes: se mitiga, por ejemplo, con la FEC de Opus, que repite la información importante a menor tasa en un paquete posterior.

QoS: la red prioriza el tráfico con marcas DSCP. EF (Expedited Forwarding, valor 46), pensado para bajo retardo, bajo jitter y baja pérdida, es el recomendado para el audio de WebRTC de prioridad media o alta; el vídeo interactivo de esas prioridades usa AF41-AF43 (AF41/AF42 en alta, AF42/AF43 en media).

Seguridad
SRTP (RFC 3711): perfil de RTP con confidencialidad, autenticación y protección contra la repetición; por defecto, AES en modo contador y HMAC-SHA1. No define el intercambio de claves; WebRTC usa DTLS-SRTP.

En WebRTC el cifrado es obligatorio: prohibido enviar medios por RTP sin cifrar.

TLS protege la señalización SIP; en H.323, la seguridad se rige por H.235.

Buenas prácticas: contraseña de acceso, sala de espera para que el anfitrión admita a cada asistente, bloqueo de la reunión, cifrado de extremo a extremo, control de la difusión de la convocatoria, compartir pantalla solo lo necesario, avisar antes de grabar y mantener la aplicación actualizada.

Elegir cuántas
Hacer test Art. 5