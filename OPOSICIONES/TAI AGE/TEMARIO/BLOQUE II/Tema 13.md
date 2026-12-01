Tema 4: Sistemas operativos: Windows, Unix/Linux y móviles
Sistemas operativos. Características y elementos constitutivos. Sistemas Windows. Sistemas Unix y Linux. Sistemas operativos para dispositivos móviles.

1 ley
4 artículos
2 artículos con preguntas de examen
Actualizado a 1 de diciembre de 2026. Regístrate para recibir actualizaciones cuando la legislación cambie.


Sistemas Operativos (técnico)
Sistemas operativos: Windows, Unix/Linux y móviles (nivel técnico)

4 artículos
2 artículos cayeron en examen
Escuchar

Configurar
🔊 Aprovecha el transporte, conducción, gimnasio, paseos, deporte y rutinas diarias para escuchar las leyes — todo suma

AA
Hacer test de Sistemas Operativos (técnico) →
🔧 Elegir qué artículos entran
Art. 1
Sistemas operativos: características y elementos constitutivos
TAI Bloque II · Tema 204
Concepto y funciones del sistema operativo
La informática es el estudio del tratamiento automático de la información mediante dispositivos electrónicos. Dentro de un sistema informático (compuesto por hardware, software, datos y personas/usuarios), el sistema operativo (SO) es el software base que actúa de intermediario entre el hardware y las aplicaciones. La unidad de medida de la información (bit, byte) no es un componente del sistema informático, sino una magnitud.

El SO desempeña funciones esenciales:

Gestión de procesos: crea, planifica y finaliza procesos y reparte el tiempo del procesador.

Gestión de memoria: asigna y libera memoria principal, controla su uso.

Gestión de archivos y directorios: administra el sistema de archivos permitiendo crear, eliminar y manipular archivos y carpetas.

Gestión del almacenamiento: controla cómo se guarda la información de forma permanente en unidades de disco.

Seguridad y protección: crea mecanismos que evitan el acceso de intrusos a recursos o servicios no autorizados.

Comunicación entre procesos (IPC): el mecanismo por el que el kernel permite que procesos y servidores se comuniquen entre sí.

El núcleo (kernel)
El kernel o núcleo es la parte más básica e importante del sistema operativo: el software que gestiona los recursos del hardware (procesador, memoria, dispositivos) y regula la interacción entre el hardware y el software. Se ejecuta en modo privilegiado (modo kernel), en el que el código accede al hardware sin restricciones. Frente a él, el modo usuario está limitado: si un proceso falla en modo usuario, el daño es limitado y el kernel puede gestionar su impacto, sin comprometer todo el sistema.

A un sistema operativo se le denomina habitualmente por el nombre de su kernel (por ejemplo, se habla de sistemas «Linux» por su núcleo). Conceptualmente el kernel estructura sus responsabilidades en capas: la interfaz con el hardware, la gestión de la memoria, el gestor de procesos y el sistema de archivos.

Son funciones del kernel la gestión de procesos, del almacenamiento y de la memoria (supervisar el uso de la memoria). En cambio, la gestión de usuarios y contraseñas NO es una función propia del kernel (corresponde a servicios de nivel superior del SO).

Tipos de kernel según su arquitectura
Según consideraciones arquitectónicas, los núcleos se categorizan en:

Tipo	Característica
Monolítico	Todos los servicios corren en espacio de núcleo; ofrece mayor rendimiento que un microkernel.
Microkernel (micronúcleo)	Solo lo esencial en el núcleo; el resto son servidores en modo usuario que dialogan por IPC.
Híbrido	Combina rasgos de ambos.
Multitarea y planificación de procesos
Un SO multitarea es capaz de ejecutar varias tareas o programas al mismo tiempo. Como el procesador atiende un flujo cada vez, el SO reparte el tiempo del procesador entre las aplicaciones, alternándolas de forma muy rápida, dando sensación de simultaneidad.

Según cómo se ceda el procesador se distinguen dos tipos de algoritmos de planificación:

Apropiativos (preventivos/preemptive): el SO puede expulsar del procesador a un proceso en ejecución. En la multitarea preventiva (apropiativa) el sistema emplea interrupciones de hardware para forzar la cesión del procesador a otros procesos, aunque el proceso actual no esté listo para detenerse.

No apropiativos (cooperativos): el proceso conserva el procesador hasta que lo cede voluntariamente.

Algoritmos y planificadores (schedulers)
Round Robin (RR): asigna a cada proceso un «quantum» o «time-slice» (rodaja de tiempo); agotado el quantum, el proceso pasa al final de la cola.

Selfish Round Robin (SRR): variante de RR que emplea dos colas, una para los procesos nuevos y otra para los procesos antiguos (aceptados); los nuevos esperan y aumentan su prioridad hasta ser admitidos, favoreciendo a los antiguos.

Existen tres planificadores según su ámbito de decisión:

Scheduler	Decisión
Long term (largo plazo)	Decide qué procesos se admiten en el sistema.
Short term (corto plazo)	Decide qué proceso entra en el procesador para ejecutarse.
Mid term (medio plazo)	Decide qué proceso activo se retira para liberar memoria cuando el sistema está sobrecargado (swapping).
Gestión de memoria
Al usar paginación, cuando se asigna un marco de página a un proceso puede no aprovecharse todo el espacio reservado; ese desperdicio dentro de la unidad asignada se denomina fragmentación interna. Es, por tanto, un efecto que la paginación puede provocar.

Sistemas multiusuario
Un SO es multiusuario cuando permite tener configurados varios usuarios distintos y está capacitado para administrar los recursos de forma que múltiples usuarios utilicen el mismo hardware sin interferir entre sí.

Software propietario frente a software libre
Sistemas operativos propietarios (código cerrado/oculto): desarrollados por empresas para uso comercial, con el código fuente oculto; solo los creadores y la empresa titular tienen acceso al código fuente y su distribución requiere un pago previo (licencia). Ejemplo típico: Windows.

Sistemas operativos libres (código abierto): creados por una comunidad sin fines comerciales, con código abierto; su uso y distribución son libres y gratuitos, pudiéndose realizar y distribuir modificaciones sin pagar licencias. La diferencia clave de mantenimiento: los propietarios los desarrolla una empresa específica, los libres una comunidad abierta.

Conceptos relacionados
Lenguajes de programación: los de bajo nivel (por ejemplo, ensamblador) son los más cercanos al hardware; el ensamblador no es un lenguaje de alto nivel.

Complejidad algorítmica: medida del consumo de recursos de un algoritmo en función del tamaño de la entrada.

Arquitectura de Von Neumann: su característica clave es la memoria compartida (datos e instrucciones en la misma memoria); su limitación es el cuello de botella de Von Neumann (el bus único entre CPU y memoria limita el rendimiento).

Modelo CISC: la microprogramación es una característica esencial.

Extensiones de archivo frecuentes
Tipo de contenido	Extensión
Hoja de cálculo	.ods
Presentación	.pptx
Imagen (web)	.png
Vídeo	.mp4
Audio	.mp3
Texto plano	.txt
Fuentes
The Linux Kernel documentation — https://docs.kernel.org/

Microsoft Learn, Windows kernel-mode / user-mode — https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode

GeeksforGeeks, «Selfish Round Robin CPU Scheduling» — https://www.geeksforgeeks.org/operating-systems/selfish-round-robin-cpu-scheduling/

GeeksforGeeks, «Difference between Short-Term, Medium Term, and Long-Term Scheduler» — https://www.geeksforgeeks.org/operating-systems/difference-between-short-term-medium-term-and-long-term-scheduler/

OASIS OpenDocument Format (ODF) specification — https://docs.oasis-open.org/office/OpenDocument/

W3C, PNG (Portable Network Graphics) Specification — https://www.w3.org/TR/png/

Elegir cuántas
Hacer test Art. 1
Art. 2
Sistemas Windows
TAI Bloque II · Tema 204
Sistemas Windows: características, administración y la nube de Microsoft
Windows es el sistema operativo de Microsoft destinado a computadoras personales (PC). Es un ejemplo característico de sistema operativo de propiedad privada (privativo o propietario): su código fuente no es abierto y su uso está sujeto a licencia, a diferencia de Unix/Linux. Windows es un sistema multitarea, es decir, capaz de ejecutar varias tareas de forma simultánea; una actividad que evidencia esta capacidad es, por ejemplo, redactar un documento en Word al tiempo que se escucha música y se navega por Internet.

Sistemas de archivos
Windows utiliza a lo largo de su historia sistemas de archivos propios como FAT/FAT32, exFAT, NTFS y ReFS. Frente a ellos, Ext2 (Second Extended Filesystem) no fue creado para Windows, sino que es un sistema de archivos nativo del entorno Linux/Unix. Por tanto, ante una pregunta sobre qué sistema de archivos no nació para Windows, la respuesta es Ext2.

Motores web
Aunque Windows integra su propio navegador (hoy Edge, basado en el motor Chromium/Blink), conviene distinguir los motores de renderizado web. Gecko es el motor web desarrollado por The Mozilla Foundation (empleado en Firefox), distinto de Blink (Google/Chromium) o WebKit (Apple).

Seguridad y cifrado: BitLocker
BitLocker es una característica de cifrado de unidad de Windows. Es una característica de protección de la información que ayuda a mitigar el acceso no autorizado a los datos, mejorando las protecciones de archivo y de sistema. Cifra el volumen completo (disco duro y unidades extraíbles) y ofrece su máxima protección cuando se combina con un chip TPM (Trusted Platform Module) de la placa base, que genera y custodia las claves y detecta manipulaciones del hardware mientras el sistema está sin conexión. En equipos sin TPM puede usarse con clave de inicio o contraseña. BitLocker es, por tanto, un programa de cifrado para equipos con sistema operativo Windows.

Es importante desmentir un error frecuente: BitLocker NO es un virus ni ransomware; afirmar que "cifra el disco y luego pide un rescate económico para descifrarlo" es incorrecto. BitLocker es una herramienta legítima de protección al servicio del propietario del equipo, no un programa malicioso.

Administración mediante Directivas de grupo (Group Policy)
Una Política (o Directiva) de grupo es un método centralizado para administrar ajustes y configuraciones en un contexto de Active Directory. Permite a los administradores imponer, de forma uniforme y desde un punto único, configuraciones de seguridad, restricciones y comportamientos sobre usuarios y equipos de un dominio.

Ejemplos de directivas relevantes:

Bloquear el acceso al símbolo del sistema: prohíbe la utilización del símbolo del sistema (CMD) y la ejecución de archivos por lotes de tipo CMD o BAT.

Restringir el acceso al Panel de control y a Configuración: sirve para evitar cambios no autorizados en la configuración del sistema por parte de usuarios no administrativos.

El Editor de directivas de grupo local (gpedit.msc) solo está disponible en las versiones profesionales, educativas y empresariales de Windows 10 (ediciones Professional, Education y Enterprise); la edición Home carece de él. Se accede a él mediante el cuadro Ejecutar (gpedit.msc), desde la búsqueda o vía una consola MMC, pero NO a través del Panel de Control.

En cuanto a la relación entre dominios y equipos locales, es correcto afirmar que en Windows los administradores de dominio pueden ser administradores locales de una máquina.

Sincronización con dispositivos móviles
La tecnología que Microsoft emplea en sus sistemas Windows para sincronizar datos entre equipos de escritorio y dispositivos móviles es ActiveSync (y su evolución Exchange ActiveSync para correo, contactos y calendario).

Microsoft Azure: la nube de Microsoft
Microsoft Azure (también denominado simplemente Azure) es el servicio y plataforma informática en la nube de Microsoft. Su función principal es proveer, de forma integrada, un amplio catálogo de servicios de computación, almacenamiento, red, bases de datos, IA, etc.; por ello puede decirse que todos sus servicios constituyen funciones de Microsoft Azure. Azure es compatible con software y sistemas específicos de Microsoft y de terceros, incluyendo sistemas operativos Windows, Linux y macOS, así como numerosos lenguajes de programación y herramientas.

Componentes y conceptos clave de Azure
Elemento	Qué es
Fabric Controller (capa controladora)	Núcleo ("kernel") de Azure que gestiona máquinas físicas y virtuales; su función es escalar y manejar la confiabilidad (fiabilidad) del sistema
Hipervisor de Azure	Una versión personalizada de Hyper-V
Rol (role)	Un componente de una aplicación en Azure
Service Fabric	Plataforma de sistemas distribuidos que facilita el empaquetado, la implementación y la administración de microservicios; proyecto de código abierto que sustenta la infraestructura principal de Azure y otros servicios de Microsoft
Azure Virtual Network	Una serie de funciones de red que permite conectar de forma segura recursos en la nube
Traffic Manager	Equilibra la carga del tráfico en servicios hospedados (balanceo de tráfico basado en DNS)
CDN (Content Delivery Network)	Una red de entrega de contenido para distribuir contenido con baja latencia
Azure Marketplace	Un mercado en línea para compartir, comprar y vender aplicaciones SaaS y conjuntos de datos
Un matiz importante de examen: entre los componentes de la plataforma Azure figura SQL Database (base de datos gestionada), pero SQL Server NO es un componente de la plataforma Azure propiamente dicho, sino un motor de base de datos tradicional que se instala on-premises o en máquinas virtuales; por ello, cuando se pregunta cuál NO es componente de Azure, la respuesta es SQL Server.

Fuentes
Microsoft Learn — Información general de Azure Service Fabric: https://learn.microsoft.com/es-es/azure/service-fabric/service-fabric-overview

Microsoft Learn — Información general y preguntas frecuentes sobre BitLocker: https://learn.microsoft.com/es-es/windows/security/operating-system-security/data-protection/bitlocker/

Microsoft Learn — Preguntas frecuentes sobre BitLocker (TPM, cifrado XTS-AES): https://learn.microsoft.com/es-es/windows/security/operating-system-security/data-protection/bitlocker/faq

Microsoft Learn — Componentes y límites del sistema de información de Azure (Fabric Controller): https://learn.microsoft.com/en-us/azure/security/fundamentals/infrastructure-components

Microsoft Learn — Editor de directivas de grupo local (gpedit.msc): https://learn.microsoft.com/en-us/answers/questions/3842434/how-to-enable-the-gpedit-msc-on-windows-10-and-11

Mozilla — Motor Gecko: https://developer.mozilla.org/es/docs/Glossary/Gecko

Microsoft Learn — Microsoft Azure (documentación de servicios: Virtual Network, Traffic Manager, CDN, Marketplace): https://learn.microsoft.com/es-es/azure/

Elegir cuántas
Hacer test Art. 2
Art. 3
Sistemas Unix y Linux

Cayó en examen
· 1
TAI Bloque II · Tema 204
Sistemas Unix y Linux
Unix es una familia de sistemas operativos multiusuario y multitarea. GNU/Linux es un sistema operativo libre y de código abierto de tipo Unix: la parte GNU aporta las herramientas y el compilador, y Linux es estrictamente el kernel (núcleo). Una distribución de GNU/Linux es un sistema operativo construido sobre el núcleo Linux al que se añade un conjunto de aplicaciones, gestor de paquetes y entorno de escritorio.

El kernel y su papel
El kernel es la parte fundamental del sistema operativo: es el software que reside en memoria y actúa como interfaz entre el hardware y los procesos, indicando a la CPU qué debe hacer. Sus funciones esenciales son controlar los procesos, la memoria y la administración de los dispositivos. Como Linux es el kernel, define las capacidades centrales y el rendimiento de todos los sistemas operativos basados en él. Las características del núcleo se añaden o quitan compilando el núcleo y reiniciando el sistema.

La memoria se divide en espacio del kernel y espacio del usuario para separar los privilegios de seguridad. El espacio del usuario es donde se encuentran los archivos y programas visibles para el usuario. Un demonio (daemon) es un proceso que se ejecuta en segundo plano.

Procesos
Cada proceso tiene un PID, un UID (identificador de usuario propietario), un identificador de grupo y de sesión. El UID 0 corresponde al superusuario (root); es falso afirmar que el UID efectivo 1 sea privilegiado. El proceso init es el primer proceso del arranque (PID 1), no el arranque de un usuario.

fork(): crea un proceso hijo duplicando al padre. Al padre le devuelve el PID del hijo y al hijo le devuelve 0; tras la llamada padre e hijo no comparten la misma memoria (tienen copias independientes). Es falso que devuelva al hijo el PID del padre.

clone(): crea procesos hijos especificando qué partes del contexto comparte con el hijo.

En el núcleo, do_fork (en fork.c) invoca a copy_process, que crea la task_struct del nuevo proceso.

El comando ps (Process Status) muestra los procesos. Opciones habituales: -e lista todos los procesos del sistema; -f genera un listado completo (información detallada); -x elimina la restricción BSD de listar solo procesos con tty (lista todos los del usuario, mismo EUID); -j muestra identificador de sesión y de grupo. ps -ef | grep httpd filtra la información del proceso httpd, y ps -ef | grep $USER muestra los procesos del usuario actual.

Sistema de ficheros y arranque
En Unix, la información de cada fichero se guarda en un inodo (inode): tipo, permisos, propietario, tamaño, marcas de tiempo y punteros a los bloques de datos. El nombre del fichero NO se almacena en el inodo (reside en el directorio). El sistema de ficheros tradicionalmente predeterminado en la mayoría de distribuciones fue ext3 (hoy ext4); FAT16 no fue creado para Linux. Directorios clave: /etc (ficheros de configuración del sistema y de las aplicaciones), /bin (ejecutables y utilidades básicas), /sbin (ejecutables de arranque y recuperación reservados al administrador). El gestor de arranque GRUB 2 reemplazó al antiguo GRUB, que pasó a denominarse GRUB Legacy.

Comandos esenciales
Comando	Función
ls / ls -l	Lista ficheros; -l da listado detallado (la primera columna son permisos; d = directorio)
cd / pwd	Cambia de directorio / muestra el directorio de trabajo actual
mkdir / rmdir	Crea directorio / borra directorio vacío
rm / rm -r	Borra archivos / borra recursivamente carpetas con contenido
cat / less	Muestra todo el fichero / lo muestra paginado e interactivo con búsquedas
touch	Crea un archivo vacío o actualiza la fecha/hora de modificación; admite opciones para fijar una hora distinta
cp, mv	Copiar y mover
chown / passwd	Cambia el propietario / cambia la contraseña de un usuario
du / df	Espacio usado por un directorio y sus subdirectorios / espacio de las particiones (total, % usado, libre). -h muestra unidades legibles
grep	Busca patrones: -c cuenta líneas coincidentes, -v invierte (líneas que NO contienen el patrón)
tar	Empaqueta: tar tvf f.tar lista contenido, tar -xvf f -C /ruta/ extrae en una ruta
gunzip -l	Lista el contenido de un .gz
mount / umount	Monta / desmonta sistemas de ficheros en puntos de montaje
Los comandos get, put, mget, mput pertenecen a FTP.

Permisos: chmod
chmod (change mode, ligado a POSIX) cambia los permisos. Las letras son r (read, lectura, valor 4), w (write, escritura, 2) y x (ejecución, 1); un guion - indica permiso desactivado. El 7 representa el conjunto completo rwx. En notación octal, tres dígitos indican propietario, grupo y otros:

754 → propietario rwx (total), grupo r-x (lectura+ejecución), otros r-- (lectura).

750 → propietario rwx, grupo r-x, otros sin permisos.

640 → propietario rw-, grupo r--, otros ninguno.

614 → propietario rw-, grupo --x, otros r--.

461 → propietario r--, grupo rw-, otros --x.

Opciones: -f silencia los mensajes de error, -v (verbose) lista los ficheros procesados, -R aplica el cambio recursivamente.

Editor vi
vi trabaja en modos. En modo comandos: dd borra la línea del cursor, dw borra la palabra, A inserta al final de la línea. El modo Ex o de última línea permite escribir órdenes en la línea inferior: :q sale, :q! sale sin guardar. El modo edición/inserción añade texto. Invocación: vi (sin fichero), vi fich1 fich2 (varios), vi +[n] fichero (empieza en una línea).

Principales distribuciones
Debian: código abierto, estricta política de software libre (con repositorios contrib y non-free para software propietario), formato de paquete .deb, base de Ubuntu y Linux Mint, sin entorno gráfico predominante. Debian 12 (Bookworm) soporta oficialmente nueve arquitecturas. Herramientas como apt/dpkg (FileZilla NO es una de ellas).

Ubuntu: desarrollada por Canonical y la comunidad, basada en Debian, orientada a la facilidad de uso; ejecutable en equipos y máquinas virtuales. Derivadas: Kubuntu (KDE Plasma), Trisquel (100% libre).

Linux Mint: basada en Ubuntu, experiencia sencilla. Entornos Cinnamon, MATE y Xfce (Cinnamon es desarrollo propio de Mint); Update Manager comprueba y ofrece actualizaciones; Driver Manager / Gestor de controladores heredado de Ubuntu; TimeShift crea instantáneas incrementales del sistema de ficheros; amplia personalización.

Red Hat Enterprise Linux (RHEL): distribución comercial de Red Hat, orientada a estabilidad y seguridad empresarial. CentOS es una copia binariamente compatible que elimina las marcas y logos de Red Hat, con soporte de hasta diez años y gestor yum; CentOS Stream es la plataforma upstream de desarrollo de RHEL.

Otras: Gentoo (paquetes Portage, compila desde el código fuente, difícil de instalar), Arch (rolling release, control total), Fedora (desarrollo), Slackware (estabilidad), Whonix (privacidad), Manjaro (basada en Arch), Solus (gestor eopkg).

Distribuciones inmutables: Vanilla OS
Una distribución inmutable tiene su sistema de ficheros mayoritariamente de solo lectura. Vanilla OS (derivada de Ubuntu) usa ABRoot, que aplica los cambios mediante transacciones atómicas entre dos particiones raíz (A y B); incorpora el gestor de paquetes tradicional Apx, ofrece de serie los formatos universales Flatpak y AppImage, y requiere un mínimo de 50 GiB de almacenamiento.

Seguridad: SELinux
SELinux (Security-Enhanced Linux) es una arquitectura de seguridad para sistemas Linux desarrollada originalmente por la NSA de Estados Unidos. Define controles de acceso obligatorios sobre aplicaciones, procesos y ficheros mediante un contexto de seguridad (identidad y permisos de cada objeto/sujeto). Sus decisiones se guardan en la caché de vector de acceso (AVC); si SELinux no puede resolver el acceso con la caché, envía la solicitud al servidor de seguridad. Cuando se deniega un permiso, aparece el mensaje avc: denied en /var/log/messages.

Otras herramientas
Rufus crea unidades USB de arranque a partir de archivos ISO (p. ej. de Ubuntu). zpaq es una utilidad de compresión incremental libre (GPLv3) para Windows, Linux y OS/X. GNU/Linux destaca por su personalización y coste (código abierto, sin licencias caras), a cambio de una curva de aprendizaje que exige conocimientos técnicos más avanzados.

Fuentes
Debian, «Debian bookworm Release Information» (arquitecturas soportadas): https://www.debian.org/releases/bookworm/

Debian, «Debian 12 bookworm released»: https://www.debian.org/News/2023/20230610

Vanilla OS, «Apx, an unconventional package manager» y documentación ABRoot: https://vanillaos.org/

Red Hat, «Security-Enhanced Linux» (RHEL) y mensajes de denegación AVC: https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/6/html/security-enhanced_linux/

Oracle Linux, «Troubleshooting Access-Denial Messages (SELinux AVC)»: https://docs.oracle.com/en/operating-systems/oracle-linux/selinux/

GNU Coreutils / man-pages POSIX (chmod, touch, ls, du, df, grep, tar): https://www.gnu.org/software/coreutils/manual/

The Linux Kernel documentation (procesos, fork, clone): https://www.kernel.org/doc/html/latest/

Elegir cuántas
Hacer test Art. 3
Art. 4
Sistemas operativos para dispositivos móviles

Cayó en examen
· 3
TAI Bloque II · Tema 204
Sistemas operativos para dispositivos móviles
Un sistema operativo móvil gestiona los recursos de smartphones y tablets. Frente a los de escritorio, son más sencillos y están orientados a la interacción táctil (manipulación por contacto) y a la conectividad inalámbrica, optimizando la experiencia de usuario para tareas concretas y un uso eficiente de recursos limitados (batería, memoria). El diseño simplificado busca precisamente esa optimización, no una menor capacidad. Los dos ecosistemas dominantes son Android (Google) e iOS (Apple).

Android
Android es un sistema operativo de código abierto que permite a programadores y fabricantes realizar modificaciones; esta filosofía facilita que cada fabricante adapte el sistema a sus dispositivos y personalice la interfaz, lo que ha sido clave para llegar a más dispositivos. Es, además, la distribución de Linux más utilizada en sistemas embebidos.

Núcleo: Android se basa en un kernel Linux (modificado). Una característica técnica que lo diferencia significativamente de un kernel Linux estándar es el uso de un subsistema IPC exclusivo llamado Binder para la comunicación entre procesos.

Máquina virtual: desde KitKat (Android 4.4), las aplicaciones y servicios del sistema se ejecutan sobre ART (Android Runtime), que sustituyó a Dalvik.

Aplicaciones: se distribuyen en paquetes con extensión .apk. El lenguaje empleado para desarrollar aplicaciones nativas es Java. El Android NDK permite programar en C/C++ y sí permite la reutilización de código, pudiendo usar bibliotecas de otros desarrolladores.

Capas de personalización: modificaciones propias que los fabricantes crean sobre Android (One UI, MIUI, etc.). PenPoint OS NO es una capa de personalización (era un antiguo SO de lápiz óptico).

Android no exige conexión física (por cable) para sincronizarse con un ordenador.

Versiones de Android (nombre en clave ↔ número)
Versión	Nombre en clave	Novedad destacada
2.0	Eclair (2009)	Primer soporte multi-touch
3.0	Honeycomb	Exclusiva para tablets
4.1	Jelly Bean	Asistente Google Now
4.4	KitKat	Mejoras de gestión de RAM; llega ART
6.0	Marshmallow	Ahorro de energía Doze
7.0	Nougat	Seamless Updates (actualización en segundo plano sin interrumpir al usuario); pantalla dividida
8.0	Oreo	Primer Picture-in-Picture (PiP) móvil
9.0	Pie	Batería inteligente
10	(Quince Tart)	Navegación por gestos
11	(Red Velvet Cake)	PiP ajustable, Nearby Sharing, burbujas flotantes, mejoras de privacidad
12	Snow Cone	Material You, formato de imagen AVIF, transcodificación automática HEVC
13	Tiramisú	Panlingual (idioma por aplicación)
14	Upside Down Cake	API de inflexión gramatical; fuente hasta 200%
Precisiones frecuentes: la navegación por gestos se introdujo en Android 10, no en la 12 (por eso atribuirla a la 12 es incorrecto). El Modo PiP ajustable de Android 11 permite ajustar el tamaño de los vídeos que se reproducen en el fondo de aplicaciones, y Nearby Sharing permite enviar todo tipo de contenido entre dispositivos sin conexión a Internet. En Snow Cone (12): Material You adapta los iconos al estilo de la pantalla de inicio; se mejora el rendimiento de servicios como WindowManager, PackageManager, servidor del sistema e interrupciones; y en audio se añade audio espacial, códec MPEG-H y hasta 24 canales. En Tiramisú (13), Panlingual permite aplicar la configuración de idioma por aplicación, con independencia del idioma de todo el sistema. Jaguar NO es una versión de Android (es Mac OS X 10.2).

iOS (Apple)
iOS fue creado por Apple y se usa en dispositivos como el iPhone y el iPad. Está diseñado específicamente para el hardware de Apple, lo que asegura optimización y eficiencia. Es un sistema de código cerrado (su principal desventaja frente a Android, ya que limita la libertad del usuario) y se caracteriza por una integración profunda entre hardware y software.

Diferencia con macOS: iOS está pensado para dispositivos móviles, mientras que macOS es para ordenadores de escritorio y portátiles.

SwiftUI: tecnología que permite a los desarrolladores crear aplicaciones para iOS y macOS con un único conjunto de herramientas y API.

Multitarea: su rasgo distintivo es que las aplicaciones se suspenden/cierran a los pocos segundos de no estar en uso activo.

Seguridad: el sandboxing garantiza que cada aplicación solo acceda a sus propios recursos y datos.

Sistema de archivos APFS: permite realizar copias instantáneas (snapshots) y clonaciones de archivos.

Accesibilidad: VoiceOver (lector de pantalla) es una función exclusiva de Apple.

La App Store ofrece aplicaciones gratuitas y de pago.

Sistemas operativos móviles alternativos
Ubuntu Touch: versión de Ubuntu diseñada para teléfonos móviles (Canonical); la variante para móviles se denomina Touch.

Tizen: sistema operativo para móviles impulsado por Samsung como alternativa a Android.

MeeGo: sistema operativo para móviles (Nokia/Intel).

Sailfish OS: desarrollado por Jolla, basado en una versión de Linux modificada, con interfaz basada en gestos, y capaz de ejecutar aplicaciones Android de forma nativa.

PostmarketOS: utiliza el entorno de escritorio Plasma Mobile de KDE y está pensado para dispositivos obsoletos, ofreciendo larga vida útil con actualizaciones constantes.

PureOS: opción de código abierto centrada en la privacidad.

Replicant: de código abierto, centrado en la privacidad y la seguridad, evitando el software propietario.

Sincronización: ActiveSync
Microsoft ActiveSync es el software de sincronización de datos desarrollado por Microsoft para sincronizar información entre equipos de escritorio y dispositivos móviles en sistemas Windows. Emplea el protocolo Exchange ActiveSync (EAS).

Exchange ActiveSync es un protocolo basado en HTTP y XML que permite a los dispositivos móviles acceder a la información de una organización (correos, contactos, calendario y tareas) alojada en servidores Microsoft Exchange, incluso trabajando sin conexión, con sincronización en tiempo real.

Servidores compatibles (ActiveSync de escritorio): una variedad que incluye Microsoft Exchange Server, AXIGEN Mail Server y Zimbra, entre otros.

Sistemas móviles compatibles: Windows Mobile, Windows CE, Palm OS y plataformas Symbian.

Funcionalidades adicionales además de la sincronización: transferencia manual de archivos y copia de seguridad limitada.

Gestión de dispositivos móviles (MDM)
Los sistemas MDM (Mobile Device Management) permiten a una organización administrar de forma centralizada sus móviles y tabletas: aplicar políticas de seguridad, distribuir aplicaciones y configuraciones o borrar el terminal a distancia. El enrolamiento (enrollment) es el proceso por el que un dispositivo se registra en el MDM de la organización y queda asociado al usuario que lo va a utilizar; durante el proceso se instala en el terminal un perfil o certificado de gestión que permite aplicarle las políticas. Insertar la tarjeta SIM o restablecer el terminal a fábrica son tareas de preparación que a veces se hacen antes, y un simple inventario de dispositivos en una base de datos no permite gestionarlos: ninguna de esas tareas es el enrolamiento.

Fuentes
Android Open Source Project — Codenames, tags, and build numbers: https://source.android.com/docs/setup/reference/build-numbers

Android version history (Wikipedia): https://en.wikipedia.org/wiki/Android_version_history

Microsoft Learn — Exchange ActiveSync: https://learn.microsoft.com/en-us/exchange/clients/exchange-activesync/exchange-activesync

Microsoft Learn — [MS-ASHTTP] Exchange ActiveSync: HTTP Protocol: https://learn.microsoft.com/en-us/openspecs/exchange_server_protocols/ms-ashttp/4cbf28dc-2876-41c6-9d87-ba9db86cd40d

Apple Developer — SwiftUI: https://developer.apple.com/xcode/swiftui/

Apple Support — Apple File System (APFS): https://support.apple.com/guide/security/apple-file-system-apfs-sec4ba1ea1cb/web

Exchange ActiveSync (Wikipedia): https://en.wikipedia.org/wiki/Exchange_ActiveSync

Elegir cuántas
Hacer test Art. 4