Tema 2: Administración de bases de datos. Backup y virtualización
Administración de bases de datos. Sistemas de almacenamiento y su virtualización. Políticas, sistemas y procedimientos de backup y su recuperación. Backup de sistemas físicos y virtuales. Virtualización de sistemas y virtualización de puestos de usuario.

1 ley
4 artículos
3 artículos con preguntas de examen
Actualizado a 1 de diciembre de 2026. Regístrate para recibir actualizaciones cuando la legislación cambie.


Administración de Bases de Datos y Backup
Administración de Bases de Datos y Backup

4 artículos
3 artículos cayeron en examen
Escuchar

Configurar
🔊 Aprovecha el transporte, conducción, gimnasio, paseos, deporte y rutinas diarias para escuchar las leyes — todo suma

AA
Hacer test de Administración de Bases de Datos y Backup →
🔧 Elegir qué artículos entran
Art. 1
Administración de SGBD
TAI Bloque 4 · Tema 402
Administración de SGBD
La administración de un Sistema Gestor de Bases de Datos (SGBD) es el conjunto de tareas orientadas a garantizar la disponibilidad, integridad, rendimiento y seguridad de los datos corporativos. El responsable de estas tareas es el Administrador de Bases de Datos (DBA).

Funciones del Administrador de Bases de Datos (DBA)
Entre las funciones propias del DBA se encuentran:

Instalar, configurar y actualizar el SGBD y sus parches.

Crear y gestionar usuarios, roles, privilegios y perfiles de seguridad.

Definir y ejecutar las políticas de copia de seguridad (backup) y recuperación.

Monitorizar y optimizar el rendimiento (índices, planes de ejecución, tuning).

Gestionar el almacenamiento (tablespaces, ficheros de datos, crecimiento).

Garantizar la integridad y la alta disponibilidad de la información.

NO es función del DBA diseñar los diagramas UML de los sistemas corporativos: el modelado UML corresponde al analista o al equipo de desarrollo/diseño de software, no a la administración de la base de datos.

Consultar las cuentas de usuario en MySQL
En MySQL, las cuentas de usuario se guardan en la tabla de permisos mysql.user. Cada cuenta se identifica por la pareja formada por el nombre de usuario (columna User) y el equipo desde el que puede conectarse (columna Host, que admite un nombre, una IP o comodines como %). Por eso, para saber qué usuarios acceden a la base de datos y desde qué host o IP, se ejecuta en la consola de MySQL SELECT user,host FROM mysql.user;. Si se consulta solo la columna user, se obtienen los nombres pero no su origen; la vista ALL_USERS es propia de Oracle, y mysql -u root -p es la orden de shell que abre la consola, no una consulta.

Sentencias del lenguaje SQL: DML frente a DDL
El SQL se organiza, entre otros, en dos sublenguajes clave:

DML (Data Manipulation Language): manipula los datos contenidos en las tablas. Incluye SELECT, INSERT, UPDATE y DELETE.

DDL (Data Definition Language): define y modifica la estructura de los objetos. Incluye CREATE, ALTER, DROP y TRUNCATE.

Puntos críticos que conviene distinguir con precisión:

Sentencia	Tipo	Efecto
DELETE	DML	Elimina filas de una tabla, pero no la definición de la tabla. Permite WHERE, es transaccional (admite ROLLBACK).
TRUNCATE	DDL	Vacía todas las filas de una tabla de forma rápida; conserva la estructura.
DROP	DDL	Elimina el objeto completo (tabla, índice, vista o base de datos), incluida su definición.
Por tanto, para eliminar los datos de una tabla pero no la propia definición de la tabla se usa DELETE (o TRUNCATE si se quieren borrar todas las filas). Es incorrecto afirmar que "DELETE sirve para borrar de forma sencilla distintos objetos como bases de datos, tablas o índices": esa es la función de DROP, no de DELETE.

Propiedades ACID
Las bases de datos relacionales garantizan la fiabilidad de las transacciones mediante las propiedades ACID:

A — Atomicidad (Atomicity): la transacción se ejecuta completa o no se ejecuta (todo o nada).

C — Consistencia (Consistency): la base de datos pasa de un estado válido a otro estado válido, respetando las restricciones.

I — Aislamiento (Isolation): las transacciones concurrentes no interfieren entre sí; el resultado es como si se ejecutasen en serie.

D — Durabilidad (Durability): una vez confirmada (COMMIT), la transacción persiste aunque falle el sistema.

Anomalías de concurrencia
Cuando el aislamiento no es total, aparecen las anomalías típicas de acceso concurrente:

Lecturas sucias (dirty reads): leer datos modificados por una transacción aún no confirmada.

Lecturas no repetibles (non-repeatable reads): un mismo dato leído dos veces devuelve valores distintos.

Lecturas fantasma (phantom reads): una consulta repetida devuelve filas nuevas insertadas por otra transacción.

Las denominadas "lecturas hundidas" NO existen; es un término inventado y, por tanto, no constituye una anomalía real de las bases de datos.

Arquitectura de una instancia Oracle
Una instancia Oracle está compuesta por estructuras de memoria y procesos en segundo plano (background). Las dos estructuras de memoria básicas son:

SGA (System Global Area): memoria compartida por todos los procesos de la instancia (buffer cache, redo log buffer, shared pool, etc.).

PGA (Program Global Area): memoria privada asociada a cada proceso servidor de usuario.

Procesos background de Oracle
Los procesos en segundo plano obligatorios incluyen, entre otros:

PMON (Process Monitor): cuando un proceso de usuario falla, PMON se encarga de limpiar la caché (buffer cache) y liberar los recursos que utilizaba el proceso, además de recuperar el proceso de servidor o dispatcher.

SMON (System Monitor): realiza la recuperación de instancia tras un fallo y tareas de limpieza a nivel de sistema.

DBWn (Database Writer): escribe los bloques modificados del buffer cache a los ficheros de datos.

LGWR (Log Writer): escribe la información del redo log buffer a los ficheros de redo log.

CKPT (Checkpoint): escribe la información de los puntos de sincronización (checkpoint) en los ficheros de control y en las cabeceras de los ficheros de datos, y avisa a DBWn.

ARCn (Archiver): archiva los redo logs cuando la base opera en modo ARCHIVELOG.

RECO (Recoverer): resuelve transacciones distribuidas dudosas.

No existe un proceso background de Oracle llamado "BLCK"; el proceso de bloqueo real es LCKn (lock process), asociado a Oracle RAC/servidor paralelo.

Configuración de la conexión: tnsnames.ora
En el cliente Oracle, las cadenas de conexión (descriptores de red que asocian un alias con host, puerto y nombre de servicio) se configuran en el fichero tnsnames.ora, ubicado normalmente en $ORACLE_HOME/network/admin. Cuando llega una nueva cadena de conexión a la base de datos, es en tnsnames.ora donde debe configurarse.

Motor de persistencia (mapeo objeto-relacional)
El motor de persistencia (ORM, Object-Relational Mapping) actúa como capa intermedia entre un lenguaje orientado a objetos y una base de datos relacional. Su función es traducir entre los dos formatos de datos: de registros a objetos y de objetos a registros, resolviendo la llamada "impedancia objeto-relacional". Ejemplos: Hibernate (Java) o Entity Framework (.NET).

SQL Server Machine Learning Services
Machine Learning Services es una característica de SQL Server que proporciona la capacidad de ejecutar scripts de Python y R con datos relacionales, directamente dentro de la base de datos (in-database), sin mover los datos fuera de SQL Server ni por la red.

Entre sus paquetes destaca RevoScaleR, el paquete de R que permite realizar transformaciones y manipulaciones de datos, resúmenes estadísticos, visualizaciones y numerosas formas de modelado de manera escalable y paralelizable. Su equivalente en Python es revoscalepy.

Fuentes
Oracle Database — Process Architecture / Background Processes (procesos PMON, SMON, DBWn, LGWR, CKPT). https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/process-architecture.html

Oracle Database — Background Processes (referencia). https://docs.oracle.com/en/database/oracle/oracle-database/26/dbiad/db_backgroundprocesses.html

Oracle Database — Database Net Services Reference: tnsnames.ora. https://docs.oracle.com/en/database/oracle/oracle-database/21/netrf/local-naming-parameters-in-tns-ora-file.html

Microsoft Learn — What is SQL Server Machine Learning Services (Python and R)?. https://learn.microsoft.com/en-us/sql/machine-learning/sql-server-machine-learning-services

Microsoft Learn — RevoScaleR package for R. https://learn.microsoft.com/en-us/previous-versions/microsoft-r/r-reference/revoscaler/revoscaler

ISO/IEC 9075 (SQL) — sentencias DML (DELETE) y DDL (DROP, TRUNCATE); modelo transaccional ACID y niveles de aislamiento.

Microsoft Learn — SQL Docs: DELETE / DROP TABLE / TRUNCATE TABLE (Transact-SQL). https://learn.microsoft.com/en-us/sql/t-sql/statements/delete-transact-sql

Elegir cuántas
Hacer test Art. 1
Art. 2
Sistemas de almacenamiento y virtualización

Cayó en examen
· 2
TAI Bloque 4 · Tema 402
Sistemas de almacenamiento y su virtualización
La administración del almacenamiento en un CPD combina tres grandes pilares: la agregación de discos mediante RAID, la conexión del almacenamiento a los servidores (DAS, NAS y SAN) y la virtualización del espacio (provisionamiento fino o grueso). Todos ellos persiguen mejorar rendimiento, disponibilidad y aprovechamiento de la capacidad.

RAID: agregación de discos
RAID es el acrónimo de Redundant Array of Independent Disks (matriz redundante de discos independientes). Su función principal es mejorar el almacenamiento de datos combinando múltiples discos duros en una única unidad lógica, aumentando el rendimiento, la capacidad y/o la tolerancia a fallos. Los niveles se estandarizan por la SNIA (Common RAID Disk Drive Format). Las tres técnicas base son:

Striping (división): reparte los datos entre varios discos para leer/escribir en paralelo.

Mirroring (espejo): copia idéntica de los datos en dos o más discos.

Parity (paridad): información redundante de control que permite reconstruir un disco perdido.

Niveles principales
Nivel	Técnica	Tolerancia a fallos	Discos mínimos
RAID 0	Striping puro	Ninguna	2
RAID 1	Mirroring (espejo)	1 disco	2
RAID 4	Striping por bloques + paridad dedicada (1 disco)	1 disco	3
RAID 5	Striping por bloques + paridad distribuida	1 disco	3
RAID 6	Striping + doble paridad distribuida	2 discos	4
RAID 0 es un nivel que distribuye los datos equitativamente entre dos o más discos. Mejora el rendimiento pero NO es tolerante a fallos: si un disco falla, se pierde toda la información. Es incorrecto afirmar que RAID 0 sea tolerante a fallos.

RAID 1 es un nivel que duplica (espeja) los datos en dos discos diferentes, ofreciendo una copia exacta y completa. NO utiliza paridad para recuperar datos (esa es su diferencia con los niveles de paridad); es incorrecto decir que RAID 1 usa paridad.

RAID 5 permite acceso independiente con paridad distribuida entre todos los discos del conjunto. Tolera un único fallo de dispositivo sin pérdida de datos.

RAID 4 distribuye la información a nivel de bloques pero con un único disco de paridad dedicado (no dos). Por ello, afirmar que RAID 4 usa dos discos de paridad dedicados es incorrecto.

Conexión del almacenamiento: DAS, NAS y SAN
Según cómo se presente el almacenamiento y a qué nivel opere, distinguimos:

NAS (Network Attached Storage)
El NAS es un dispositivo de almacenamiento compartido basado en archivos. Opera a nivel de fichero (file-level) y se conecta a la red de datos (LAN/Ethernet) empleando protocolos estándar de comunicaciones como TCP/IP. Comparte carpetas y archivos mediante protocolos de red de ficheros, siendo los más habituales:

NFS (Network File System) — entornos Unix/Linux.

CIFS/SMB (Common Internet File System / Server Message Block) — entornos Windows.

Así, los protocolos que pueden usarse para compartir archivos en un NAS son NFS y CIFS. El NAS es ideal para compartición de ficheros, colaboración y copias de seguridad sobre red IP.

SAN (Storage Area Network)
La SAN es una red dedicada de almacenamiento de alta velocidad que opera a nivel de bloque (block-level), no de fichero. Es el sistema donde se ubican los datos que deben ser accesibles a gran velocidad y se almacenan en bloques (bases de datos, máquinas virtuales). Un servidor se conecta a una SAN mediante tecnologías como Fibre Channel (canal de fibra) o iSCSI. Por tanto, si un sistema de almacenamiento es remoto y utiliza tecnología Fibre Channel, hablamos de una SAN; Fibre Channel es la tecnología de red característica de estas arquitecturas.

Resumen NAS vs SAN: NAS opera a nivel de fichero y SAN a nivel de bloque. NAS presenta y gestiona el sistema de archivos a los clientes; SAN entrega bloques "en crudo" y deja que el servidor gestione el sistema de ficheros.

Tecnologías de bus y transporte
SATA (Serial ATA): tecnología de almacenamiento en disco mediante bus serie, para conexión de unidades internas.

InfiniBand: bus de comunicaciones serie de alta velocidad, baja latencia y baja sobrecarga de CPU, diseñado tanto para conexiones internas como externas, muy usado en clústeres de alto rendimiento y almacenamiento.

Fibre Channel: transporte serie de alta velocidad usado principalmente en arquitecturas SAN.

Virtualización del almacenamiento y provisionamiento
La virtualización de almacenamiento abstrae la capacidad física presentándola como recursos lógicos flexibles. Según dónde reside esa capa de abstracción, hay tres tipos: basada en host (en el propio servidor, mediante su sistema operativo o un gestor de volúmenes), basada en la cabina o matriz de discos (array-based: la hace la controladora del sistema de almacenamiento) y basada en red (network-based: un appliance o un conmutador de la SAN situado entre los servidores y las cabinas).

Dentro de la gestión del espacio destacan dos técnicas de aprovisionamiento:

Thin provisioning (aprovisionamiento fino): técnica/método de virtualización de almacenamiento que asigna el espacio de forma dinámica, bajo demanda y de manera justa y puntual, sin reservar físicamente todo el espacio desde el inicio. Optimiza el uso de la capacidad (se consume según se necesita).

Thick provisioning (aprovisionamiento grueso): técnica que reserva el espacio en disco de forma estática para una partición desde el principio. Su beneficio es mejor rendimiento y estabilidad gracias a esa reserva fija, a costa de un menor aprovechamiento inicial de la capacidad.

Subasignación (suballocation): creación de particiones de almacenamiento más pequeñas de lo que realmente se necesita, para un uso más granular del espacio.

Fuentes
SNIA — Standard RAID levels y Common RAID Disk Drive Format (DDF): https://en.wikipedia.org/wiki/Standard_RAID_levels

SNIA Dictionary (definiciones de almacenamiento, SAN, NAS, thin/thick provisioning): https://www.snia.org/education/dictionary

IBM — SAN vs NAS (block-level vs file-level, NFS/CIFS/SMB, Fibre Channel): https://www.ibm.com/think/topics/san-vs-nas

Elegir cuántas
Hacer test Art. 2
Art. 3
Backup y recuperación

Cayó en examen
· 3
TAI Bloque 4 · Tema 402
Backup y recuperación
El backup (copia de seguridad) consiste en crear una réplica de los datos originales con el propósito de restaurarlos en caso de pérdida, daño, borrado accidental o error. La política de respaldo de una organización define qué se copia, con qué frecuencia, dónde se guarda y durante cuánto tiempo se retiene, buscando un equilibrio entre la ventana de copia, el espacio ocupado y el objetivo de recuperación admisible (RPO, Recovery Point Objective).

Tipos de copia de seguridad
Existen tres estrategias fundamentales que se distinguen por qué datos incluyen y respecto a qué copia previa se calculan los cambios:

Tipo	Qué copia	Punto de referencia
Completa (full)	Todos los datos seleccionados	Ninguno (copia íntegra)
Incremental	Solo lo modificado desde la última copia (sea completa o incremental)	La copia anterior, del tipo que sea
Diferencial	Solo lo modificado desde la última copia completa	Siempre la última copia completa
Copia completa: salvaguarda la totalidad de la información seleccionada. Es la base sobre la que se apoyan las demás y la que más tiempo y espacio consume, pero permite la restauración más sencilla (un solo conjunto).

Copia incremental: copia únicamente lo que ha cambiado desde el último backup, ya sea completo o incremental. Es la más rápida de generar y la que menos espacio ocupa, pero la restauración exige la última copia completa más toda la cadena de incrementales posteriores en orden.

Copia diferencial: partiendo de una copia completa, realiza una copia de todos los datos modificados desde que se hizo ese backup completo. A diferencia de la incremental, la diferencial no toma como referencia copias intermedias, sino siempre la última completa; por ello crece cada día hasta que se hace una nueva completa, pero la restauración solo necesita dos conjuntos: la completa y la última diferencial.

Ejemplo ilustrativo (semana): si el lunes se hace una copia completa, el martes una incremental y el miércoles una diferencial, la copia del miércoles contendrá todos los archivos que han cambiado con respecto a la copia completa del lunes (la diferencial ignora la incremental del martes y se refiere siempre a la última completa).

Otras variantes
Copia espejo (mirror): es una copia completa y exacta del disco duro, que a diferencia de una copia completa comprimida no comprime los datos ni los protege mediante contraseña. Refleja el origen tal cual, lo que agiliza el acceso a los ficheros pero no aporta versionado ni cifrado por sí misma.
RPO y frecuencia de la copia
El RPO determina la pérdida potencial máxima de datos tolerable. Para garantizar que no se pierda más de 24 horas de trabajo, una medida válida es realizar al final de cada día una salvaguarda automática de toda la información contenida en los discos, lanzada por un procedimiento automatizado del administrador del sistema. Así, ante un fallo, como máximo se pierde el trabajo del día en curso desde la última copia diaria.

La regla 3-2-1
Es la buena práctica de referencia para asegurar la resiliencia de las copias. Consiste en conservar:

3 copias de los datos (el original más dos respaldos),

en 2 medios o soportes diferentes,

con 1 copia almacenada fuera de la ubicación principal (off-site), por ejemplo en otra sede o en la nube.

Con ello se mitigan a la vez el fallo de un soporte, el fallo de un tipo de medio y los desastres físicos que afecten a la ubicación principal.

Sincronización eficiente: rsync
RSYNC es la herramienta estándar para sincronizar ficheros y directorios de una ubicación a otra minimizando la transferencia de datos. Emplea un algoritmo de transferencia diferencial (delta-transfer) que solo envía las porciones de los ficheros que han cambiado, por lo que resulta idóneo para copias remotas incrementales y espejos sincronizados a través de la red.

Empaquetar y comprimir con tar
En Unix/Linux, la forma clásica de guardar un directorio entero en un único fichero de copia es tar, que empaqueta ficheros y directorios (conservando su estructura) en un archivo. Sus operaciones principales son -c (create: crear un archivo nuevo), -x (extract: extraer su contenido) y -t (listarlo); -f indica el nombre del archivo y -z lo pasa por gzip para comprimirlo. Así, para crear una copia comprimida .tar.gz de un directorio se ejecuta:

Con -x en lugar de -c se haría lo contrario (extraer). Por su parte, gzip solo comprime ficheros normales uno a uno, sin empaquetar directorios en un único archivo, y zip genera un archivo en formato ZIP, no un .tar.gz.

Snapshot frente a backup
En sistemas de almacenamiento virtualizado conviene distinguir ambos conceptos:

Un snapshot (instantánea) es una captura del estado completo de un sistema o conjunto de datos en un momento específico. Suele apoyarse en punteros y en técnicas copy-on-write sobre el mismo almacenamiento, por lo que es muy rápido de crear, pero depende del volumen original y no protege frente a su pérdida.

Un backup consiste en crear una réplica exacta de los datos originales con el propósito de restaurarlos en caso de pérdida, daño o error, típicamente en un soporte o ubicación independientes.

Esa es la diferencia esencial: el snapshot fotografía un estado puntual (ideal para retrocesos rápidos), mientras que el backup es una copia autónoma y restaurable pensada para la recuperación ante desastres.

Alta disponibilidad y recuperación en productos concretos
Microsoft Exchange 2013 – DAG (Database Availability Group): agrupa hasta 16 servidores de buzones que replican copias de base de datos entre sí. Los posibles estados de una base de datos dentro de un DAG son activa y pasiva: solo una copia está activa (montada y sirviendo a los clientes) en cada momento, mientras las demás permanecen pasivas (reciben la replicación de los registros de transacciones y pueden activarse ante un fallo).

Oracle – ARCHIVELOG: el mecanismo de protección de Oracle ante fallos de disco (fallo de medio) es el modo ARCHIVELOG. En este modo se archivan los redo log llenos antes de reutilizarlos, de forma que, combinando una copia de seguridad con los redo log en línea y archivados, se pueden recuperar todas las transacciones confirmadas tras un fallo de disco. En modo NOARCHIVELOG solo se protege frente a fallo de instancia, no de medio.

Fuentes
Oracle Database Administrator's Guide — Managing Archived Redo Log Files (ARCHIVELOG vs NOARCHIVELOG): https://docs.oracle.com/en/database/oracle/oracle-database/19/admin/managing-archived-redo-log-files.html

Oracle Database — Choosing Between NOARCHIVELOG and ARCHIVELOG Mode: https://docs.oracle.com/cd/B28359_01/server.111/b28310/archredo002.htm

Microsoft Learn — Managing mailbox database copies: Exchange 2013 Help (copias activa/pasiva en un DAG): https://learn.microsoft.com/en-us/exchange/managing-mailbox-database-copies-exchange-2013-help

Microsoft Learn — Active Manager (Exchange 2013): https://learn.microsoft.com/en-us/exchange/active-manager-exchange-2013-help

rsync — sitio y documentación oficial (algoritmo delta-transfer): https://rsync.samba.org/documentation.html

CISA / US-CERT — Data Backup Options (regla 3-2-1): https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf

Elegir cuántas
Hacer test Art. 3
Art. 4
Virtualización de sistemas y puestos

Cayó en examen
· 1
TAI Bloque 4 · Tema 402
Virtualización de sistemas y puestos de usuario
La virtualización es la tecnología que permite crear versiones lógicas (software) de recursos físicos —servidores, almacenamiento, redes o escritorios— de modo que un mismo hardware pueda ser compartido y aprovechado por varias cargas de trabajo aisladas entre sí. Su propósito principal es ejecutar múltiples sistemas operativos simultáneamente sobre un único servidor físico para optimizar los recursos (CPU, memoria, disco), aumentar la consolidación, reducir costes y ganar flexibilidad. Es importante destacar que la virtualización NO requiere aumentar la inversión en hardware específico: al contrario, reduce el número de máquinas físicas necesarias y exprime el hardware ya disponible.

El hipervisor
El componente central es el hipervisor (VMM, Virtual Machine Monitor), que crea, ejecuta y gestiona las máquinas virtuales (VM) y reparte los recursos físicos entre ellas. Existen dos tipos:

Hipervisor de tipo 1 (nativo o "bare-metal"): se ejecuta directamente sobre el hardware físico, sin necesidad de un sistema operativo anfitrión. Ofrece mayor rendimiento y es el habitual en entornos de servidor. Ejemplos: VMware ESXi, Microsoft Hyper-V, Citrix Hypervisor (XenServer), KVM.

Hipervisor de tipo 2 (alojado): se ejecuta como una aplicación sobre un sistema operativo anfitrión ya instalado. Ejemplos: VMware Workstation, Oracle VirtualBox.

Un rasgo clave del aislamiento es que el reinicio o fallo de una máquina virtual no tiene ningún efecto sobre el resto de máquinas virtuales que conviven en el mismo servidor: cada VM es independiente.

Como la máquina virtual no depende de un servidor físico concreto, puede migrarse en caliente (live migration: vMotion en VMware, Live Migration en Hyper-V) de un host a otro mientras sigue en ejecución, sin interrumpir el servicio, lo que permite hacer el mantenimiento del hardware sin paradas planificadas. Y las funciones de alta disponibilidad (HA) reinician automáticamente en otro host del clúster las máquinas virtuales de un servidor que falla.

Principales soluciones de virtualización
Solución	Fabricante
ESXi / vSphere / vCenter	VMware
Hyper-V	Microsoft
PowerVM	IBM
Citrix (Hypervisor / XenDesktop)	Citrix
Nutanix	Nutanix (hiperconvergencia)
KVM / RHV	Red Hat
Todas ellas son soluciones de virtualización. Nutanix destaca por ofrecer infraestructura hiperconvergente (HCI) en la nube, integrando cómputo, almacenamiento y red, y permitiendo el almacenamiento en un Data store único.

Entorno VMware
VMware es el referente del mercado. Sus conceptos principales:

vSphere: es la plataforma de virtualización de computación en nube de VMware (suite que engloba el hipervisor ESXi y vCenter Server).

Datastore: es un espacio de almacenamiento independiente que centraliza los datos físicos de una máquina virtual (ficheros de configuración, discos VMDK, snapshots, logs). Se apoya en sistemas de ficheros como VMFS o en NFS.

VMDK (Virtual Machine Disk): fichero que representa el disco duro virtual de una VM.

vmkfstools: comando del ESXi Shell que se utiliza para crear un archivo de disco virtual (VMDK) y gestionar volúmenes VMFS. La opción -c crea el disco (formatos: zeroedthick, eagerzeroedthick, thin).

Snapshot: es la instantánea del estado de una máquina virtual en un momento determinado, que permite volver a ese punto (preserva disco, memoria y configuración).

Virtualización de puestos de usuario: VDI
La VDI (Virtual Desktop Infrastructure) es una tecnología de virtualización de escritorio que almacena y ejecuta el sistema operativo del puesto de usuario en un servidor centralizado de un centro de datos (CPD), en lugar de en el equipo físico del usuario. El usuario accede a su escritorio de forma remota desde un cliente ligero, PC o dispositivo móvil.

Ventajas: centralización de la gestión y las copias de seguridad, refuerzo de la seguridad (los datos no salen del CPD), rápido aprovisionamiento y acceso desde cualquier dispositivo. Conviene matizar un mito frecuente: la principal ventaja de VDI NO es el ahorro de costes de almacenamiento en el servidor (de hecho concentra el almacenamiento en el CPD); sus ventajas reales son la gestión centralizada y la seguridad.

Existen dos modalidades de escritorio virtual:

VDI persistente: cada usuario tiene su propia imagen de escritorio, que conserva su configuración y cambios una vez cerrada la sesión (escritorio personalizado, uno a uno).

VDI no persistente: los usuarios comparten una imagen maestra común y, al cerrar la sesión, el escritorio se restablece y NO conserva la configuración personalizada del usuario. (Por tanto, es FALSO afirmar que en modo no persistente cada usuario mantiene su propia imagen y configuración tras cerrar sesión: eso describe el modo persistente.)

Computación en la nube (Cloud Computing) y modelos de servicio
Según la definición del NIST (SP 800-145), la computación en la nube se compone de 5 características esenciales, 4 modelos de despliegue y 3 modelos de servicio:

SaaS (Software como Servicio): el proveedor ofrece la aplicación ya lista para usar. Los usuarios finales acceden a las aplicaciones a través de un navegador de Internet, sin instalar ni mantener nada. El proveedor se encarga del mantenimiento y la administración del servicio. Ejemplo típico: un programa de correo electrónico basado en la web (webmail).

PaaS (Plataforma como Servicio): proporciona a los desarrolladores un entorno completo para desarrollar y desplegar aplicaciones, eliminando la necesidad de gestionar el hardware y los sistemas operativos subyacentes. Su principal ventaja es que permite a los desarrolladores crear aplicaciones más rápidamente (mayor velocidad de desarrollo). Con PaaS no es necesaria la gestión del sistema operativo.

IaaS (Infraestructura como Servicio): ofrece recursos de infraestructura virtualizados (servidores, almacenamiento, red). Su objetivo es abstraer (indireccionar) los detalles de bajo nivel de la infraestructura, y su principal ventaja es proporcionar al cliente un mayor nivel de control sobre los recursos de infraestructura en comparación con PaaS o SaaS.

De menor a mayor control del cliente: SaaS → PaaS → IaaS. En IaaS el cliente gestiona SO, middleware y aplicaciones; en PaaS solo aplicaciones y datos; en SaaS únicamente el uso del software.

Fuentes
NIST — Special Publication 800-145, The NIST Definition of Cloud Computing (5 características, 3 modelos de servicio SaaS/PaaS/IaaS, 4 modelos de despliegue): https://csrc.nist.gov/pubs/sp/800/145/final

VMware / Broadcom TechDocs — Using vmkfstools in vSphere: Creating a Virtual Disk (comando vmkfstools, opción -c, datastore VMFS, formatos de disco VMDK): https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/vsphere-storage/using-vmkfstools-in-vsphere.html

Microsoft Learn — Hyper-V on Windows Server (hipervisor de Microsoft): https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/hyper-v-technology-overview

Microsoft Learn / Azure — Persistent vs. non-persistent VDI y virtualización de escritorio (Azure Virtual Desktop): https://learn.microsoft.com/en-us/azure/virtual-desktop/environment-setup

Nutanix — Hyperconverged Infrastructure (HCI): https://www.nutanix.com/info/hyperconverged-infrastructure

Elegir cuántas
Hacer test Art. 4