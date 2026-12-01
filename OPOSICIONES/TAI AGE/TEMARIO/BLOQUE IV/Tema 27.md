Tema 3: Servidores de correo. Contenedores y microservicios
Administración de servidores de correo electrónico y sus protocolos. Administración de contenedores y microservicios. Cloud Computing. IaaS, PaaS, SaaS. Nubes privadas, públicas e híbridas.

1 ley
5 artículos
3 artículos con preguntas de examen
Temario de este tema actualizado el 30 de noviembre de 2026. Regístrate para recibir actualizaciones cuando la legislación cambie.

🆕 Qué ha cambiado en este tema (últimos 30 días)

Servidores de Correo y Contenedores
Servidores de Correo y Contenedores

5 artículos
3 artículos cayeron en examen
Escuchar

Configurar
🔊 Aprovecha el transporte, conducción, gimnasio, paseos, deporte y rutinas diarias para escuchar las leyes — todo suma

AA
Hacer test de Servidores de Correo y Contenedores →
🔧 Elegir qué artículos entran
Art. 1
Servidores de correo y protocolos

Cayó en examen
· 1
TAI Bloque 4 · Tema 403
Servidores de correo electrónico y sus protocolos
Un sistema de correo electrónico distingue dos funciones básicas: el envío de mensajes (correo saliente) y la recepción/consulta de mensajes (correo entrante). Cada función la gestiona un protocolo distinto de la familia TCP/IP: SMTP para el correo saliente y POP3 o IMAP para el correo entrante. Conviene tener claro que SNMP (Simple Network Management Protocol) NO es un protocolo de correo electrónico, sino de gestión de red.

SMTP (Simple Mail Transfer Protocol)
SMTP es el protocolo de correo saliente: se emplea para enviar mensajes desde un cliente a un servidor de correo y, sobre todo, para transferirlos de un servidor a otro a través de Internet. Está definido en la RFC 5321 (que actualiza la RFC 2821). En un envío completo, SMTP se usa desde el ordenador del usuario de origen hasta el servidor de origen y de este al servidor de destino; después, POP3 o IMAP entregan el mensaje desde el servidor de destino al ordenador del destinatario cuando este se conecta.

Puertos SMTP:

Puerto	Uso
25	SMTP estándar (transferencia entre servidores, MTA-MTA)
465	SMTP con SSL implícito (cifrado desde el primer byte)
587	Envío (submission) con STARTTLS (arranca en claro y actualiza a TLS)
El protocolo STARTTLS en SMTP permite negociar una capa de cifrado TLS sobre una conexión existente, proporcionando una forma segura de transmitir el correo por Internet sin necesidad de un puerto dedicado a SSL implícito.

Comandos SMTP principales:

HELO / EHLO: inician la sesión. EHLO es el comando recomendado para abrir una sesión en servidores que admiten extensiones ESMTP (RFC 2821/5321); HELO es la forma clásica.

MAIL FROM: indica el remitente.

RCPT TO: indica el destinatario del mensaje.

DATA: anuncia el comienzo del cuerpo del mensaje. Si se acepta, el servidor responde con un mensaje intermedio 354 que indica que puede iniciarse el envío del cuerpo (termina con <CRLF>.<CRLF>).

AUTH: permite autenticarse en el servidor de correo.

RSET: reinicia la transacción; NOOP, QUIT, VRFY: sin operación, cierre y verificación.

La secuencia típica de una sesión SMTP simple según la RFC 2821 es: HELO, MAIL FROM, RCPT TO, DATA.

Según la RFC 5321 (sección 4.5.1), una implementación mínima debe tener implementados en todos los receptores los comandos: EHLO, HELO, MAIL, RCPT, DATA, RSET, NOOP, QUIT, VRFY.

Códigos de respuesta SMTP (numéricos de tres dígitos):

Código	Significado
220	El servidor está listo para recibir comunicación (saludo inicial)
221	El servidor cierra la conexión una vez establecida la comunicación
250	Acción solicitada completada correctamente
354	Iniciar la entrada del mensaje (respuesta a DATA)
553	La dirección de los parámetros "DE" o "PARA" no se registra correctamente (nombre de buzón no permitido)
POP3 (Post Office Protocol v3)
POP3 es un protocolo de correo entrante. Se pone en contacto con el servicio de correo y descarga todos los mensajes nuevos en el dispositivo del cliente, y puede eliminarlos del servidor tras la descarga. Su modelo natural reduce el uso de espacio en el servidor, pero está pensado para un único dispositivo.

Puerto por defecto: 110 (sin cifrar). Con SSL/TLS (POP3S): puerto 995.

Configurando la opción de "mantener copia en el servidor", POP3 permite descargar los mismos correos en varios dispositivos configurados con la misma cuenta.

Comandos: STAT (devuelve el número de mensajes en el servidor y el total que ocupan en bytes), RSET (resetea la sesión), LIST, RETR, DELE, QUIT.

IMAP (Internet Message Access Protocol)
IMAP es un protocolo de correo entrante orientado a mantener los mensajes en el servidor. Permite gestionar y manipular los mensajes directamente en el servidor sin necesidad de descargarlos, y acceder a los correos desde múltiples ubicaciones/dispositivos sin eliminarlos del servidor, manteniéndolos sincronizados con el cliente. Esta es su principal ventaja frente a POP3, que descarga localmente.

Puerto por defecto: 143.

IMAP sobre TLS / IMAP4-SSL (IMAPS): puerto 993 (TCP).

Comandos: SUBSCRIBE (suscribirse a una carpeta específica del servidor), SELECT, FETCH, STORE, SEARCH, etc.

Diferencia clave POP3 vs IMAP: POP3 descarga los correos al dispositivo local (gestión offline, ahorro de espacio en servidor); IMAP los mantiene y gestiona en el servidor, sincronizándolos entre múltiples clientes.

Seguridad en la transmisión
Para garantizar confidencialidad se emplean las variantes cifradas: POP3S e IMAPS, que son los protocolos clásicos encapsulados en túneles de cifrado SSL/TLS. Es importante distinguir: TLS cifra la comunicación en tránsito, pero NO el contenido del mensaje en origen. Para cifrar el propio contenido de extremo a extremo se usa S/MIME (envío de correo seguro con firma y cifrado).

Microsoft Exchange Server y Exchange ActiveSync
Microsoft Exchange Server es un servidor de correo electrónico al que puede accederse mediante un navegador web (Outlook on the web/OWA) y que es compatible con aplicaciones cliente como Microsoft Outlook. Ofrece correo, calendario y contactos, pero NO proporciona funcionalidades ajenas al correo como la administración de acceso remoto seguro a archivos del sistema operativo.

Exchange ActiveSync (EAS) es un protocolo cliente de sincronización basado en HTTP y XML que permite a los dispositivos móviles sincronizar su buzón (correos, calendario, contactos) alojado en servidores Exchange, incluso trabajando sin conexión. Características relevantes:

Soporta mensajes en formato HTML.

Está basado en HTTP y XML (NO en JSON): es FALSO afirmar que reduce el peso de los mensajes empleando JSON.

Fuentes
IETF RFC 5321, Simple Mail Transfer Protocol (comandos, implementación mínima §4.5.1, códigos de respuesta): https://datatracker.ietf.org/doc/html/rfc5321

IETF RFC 2821, Simple Mail Transfer Protocol (EHLO/ESMTP, secuencia): https://datatracker.ietf.org/doc/html/rfc2821

IETF RFC 1939, Post Office Protocol - Version 3 (comandos STAT, RSET): https://datatracker.ietf.org/doc/html/rfc1939

IETF RFC 3501, Internet Message Access Protocol - Version 4rev1: https://datatracker.ietf.org/doc/html/rfc3501

IANA Service Name and Transport Protocol Port Number Registry (puertos 25, 110, 143, 465, 587, 993, 995): https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml

Microsoft Learn, Exchange Server y Exchange ActiveSync: https://learn.microsoft.com/en-us/exchange/clients/exchange-activesync/exchange-activesync

Elegir cuántas
Hacer test Art. 1
Art. 2
Administración de correo
TAI Bloque 4 · Tema 403
Administración de servidores de correo electrónico y sus protocolos
La administración de correo electrónico abarca la configuración, el mantenimiento y la seguridad de los servidores que transportan, entregan y almacenan mensajes, así como la gestión de los mecanismos de autenticación que evitan la suplantación (spoofing) y el correo no solicitado. Un servidor de correo combina normalmente un MTA (Mail Transfer Agent, p. ej. Postfix, Exim, Sendmail) que enruta el correo entre dominios, un MDA (Mail Delivery Agent, p. ej. Dovecot) que lo entrega al buzón, y el MUA (Mail User Agent) del usuario final.

En Postfix, el nombre que el servidor anuncia en el saludo HELO/EHLO de sus conexiones SMTP salientes lo fija el parámetro smtp_helo_name, cuyo valor por defecto es $myhostname (el nombre del propio servidor). Se define en el fichero principal de configuración, /etc/postfix/main.cf, y desde ahí se aplica a todos los clientes SMTP de esa instalación; en master.cf solo puede sobrescribirse para un transporte concreto con la opción -o. Tras editar main.cf se recarga o reinicia Postfix para que el cambio surta efecto. Para que el nuevo nombre lo muestren todos los servidores de correo, la misma línea de main.cf se lleva a cada uno de ellos.

Protocolos básicos de correo
Protocolo	Función	Puerto por defecto	Puerto seguro (TLS/SSL)
SMTP	Envío y transferencia de mensajes entre servidores	25	587 (submission) / 465 (SMTPS)
POP3	Descarga de correo del servidor al cliente	110	995 (POP3S)
IMAP	Acceso y sincronización del buzón en el servidor	143	993 (IMAPS)
SMTP (Simple Mail Transfer Protocol) es un protocolo de envío: transfiere el mensaje del cliente al servidor y de un servidor a otro. Su extensión ESMTP añade autenticación (AUTH) y cifrado oportunista mediante el comando STARTTLS.

POP3 descarga los mensajes y, por defecto, los elimina del servidor, siendo adecuado para un único dispositivo.

IMAP mantiene los mensajes en el servidor y sincroniza carpetas y estados entre múltiples dispositivos, siendo hoy la opción preferida.

El DNS es esencial en la administración de correo: los registros MX (Mail eXchanger) indican qué servidores reciben el correo de un dominio, ordenados por prioridad.

Autenticación de correo: SPF, DKIM y DMARC
Para combatir la falsificación del remitente, la administración de correo se apoya en tres mecanismos complementarios publicados como registros DNS.

SPF (Sender Policy Framework)
El SPF, definido en el RFC 7208, es un mecanismo de autenticación cuyo propósito principal es comprobar que el correo proviene de una dirección IP autorizada por el dominio del remitente. En otras palabras, los registros SPF indican los servidores de correo autorizados a enviar correo en nombre de un dominio determinado.

Características clave:

Se publica como un registro DNS de tipo TXT en la zona del dominio (el tipo de registro SPF propio quedó obsoleto).

La cadena comienza con el identificador de versión v=spf1, seguida de mecanismos (ip4, ip6, a, mx, include, all) y cualificadores.

Los cualificadores determinan el resultado: + (Pass, autorizado), - (Fail, rechazar), ~ (SoftFail, aceptar pero marcar) y ? (Neutral).

El servidor receptor consulta la IP del emisor (identidad MAIL FROM o HELO) contra el registro SPF del dominio; si la IP no está autorizada, puede rechazar el mensaje antes de recibir el cuerpo.

Ejemplo de registro: v=spf1 ip4:192.0.2.0/24 include:_spf.google.com -all. Aquí solo el rango indicado y los servidores de Google están autorizados; el resto se marca como fallo (-all).

DKIM (DomainKeys Identified Mail)
Definido en el RFC 6376, DKIM añade a cada mensaje una firma criptográfica en una cabecera (DKIM-Signature) generada con una clave privada del dominio emisor. El receptor recupera la clave pública desde un registro DNS TXT del dominio y verifica que el mensaje no ha sido alterado y que procede del dominio firmante. Aporta integridad y autenticación de dominio, complementando a SPF.

DMARC (Domain-based Message Authentication, Reporting and Conformance)
Especificado originalmente en el RFC 7489 y, desde mayo de 2026, en el RFC 9989, que lo sustituye junto con el RFC 9990 (informes agregados) y el RFC 9991 (informes de fallos), DMARC se apoya en SPF y DKIM: define, mediante un registro DNS TXT (v=DMARC1), la política que debe aplicar el receptor cuando un mensaje no supera la autenticación (p=none, p=quarantine, p=reject) y establece el requisito de alineación (alignment) entre el dominio del From visible y los dominios validados por SPF/DKIM. Además genera informes agregados y forenses.

Cifrado y firma de mensajes: S/MIME
S/MIME (Secure/Multipurpose Internet Mail Extensions), en su versión 4.0 definida por el RFC 8551 y basado en la sintaxis criptográfica CMS (derivada de PKCS #7), proporciona seguridad de extremo a extremo al propio mensaje, empleando certificados X.509 de una infraestructura de clave pública (PKI). Ofrece cuatro servicios de seguridad:

Autenticación del remitente.

Integridad del mensaje (garantía de no alteración).

No repudio de origen, mediante firma digital.

Confidencialidad de los datos, mediante cifrado.

Es fundamental distinguir sus dos operaciones:

La firma digital proporciona autenticación, integridad y, sobre todo, no repudio: como la firma se genera con la clave privada del remitente (que solo él posee), este no puede negar haber enviado el correo. Esta es precisamente la característica de S/MIME que asegura que el remitente no pueda negar haber enviado un mensaje.

El cifrado (con la clave pública del destinatario) proporciona confidencialidad, no repudio.

En resumen: mientras SPF, DKIM y DMARC autentican el dominio y el trayecto del correo a nivel de transporte, S/MIME protege el contenido del mensaje y vincula jurídicamente al firmante mediante criptografía asimétrica.

Fuentes
IETF — RFC 7208, Sender Policy Framework (SPF) for Authorizing Use of Domains in Email, Version 1: https://datatracker.ietf.org/doc/html/rfc7208

IETF — RFC 8551, Secure/Multipurpose Internet Mail Extensions (S/MIME) Version 4.0 Message Specification: https://datatracker.ietf.org/doc/html/rfc8551

IETF — RFC 6376, DomainKeys Identified Mail (DKIM) Signatures: https://datatracker.ietf.org/doc/html/rfc6376

IETF — RFC 7489, Domain-based Message Authentication, Reporting, and Conformance (DMARC): https://datatracker.ietf.org/doc/html/rfc7489 (sustituido en mayo de 2026 por el RFC 9989: https://www.rfc-editor.org/info/rfc9989)

IETF — RFC 5321, Simple Mail Transfer Protocol (SMTP): https://datatracker.ietf.org/doc/html/rfc5321

RFC Editor — Información RFC 7208: https://www.rfc-editor.org/info/rfc7208/

Elegir cuántas
Hacer test Art. 2
Art. 3
Contenedores

Cayó en examen
· 2
TAI Bloque 4 · Tema 403
Contenedores: concepto y virtualización a nivel de sistema operativo
Un contenedor es una unidad estándar de software que empaqueta el código de una aplicación junto con todas sus dependencias (bibliotecas, binarios, ficheros de configuración y entorno de ejecución) de forma que la aplicación se ejecute de manera rápida y fiable en cualquier entorno. Los contenedores son la expresión práctica de la llamada virtualización a nivel de sistema operativo (OS-level virtualization): en lugar de virtualizar el hardware completo, se aíslan procesos que comparten el mismo núcleo (kernel) del sistema operativo anfitrión, empleando mecanismos del propio kernel como namespaces (aislamiento) y cgroups (control de recursos) en Linux.

Esta aproximación contrasta con la virtualización tradicional basada en máquinas virtuales (VM), donde un hipervisor emula hardware y cada VM incluye su propio sistema operativo invitado completo. Al no arrastrar un sistema operativo por cada instancia, el contenedor es mucho más ligero.

Docker
Docker es la plataforma de contenedores más extendida. Es una herramienta de virtualización a nivel de sistema operativo que permite empaquetar y distribuir aplicaciones junto con todas sus dependencias en contenedores. Su objetivo principal es facilitar el despliegue de aplicaciones en contenedores de software, estandarizando el modo en que una aplicación se construye, se distribuye y se ejecuta.

Docker introduce una capa de abstracción entre la aplicación y la infraestructura subyacente. El propósito de esa abstracción es aumentar la portabilidad de las aplicaciones: una imagen de contenedor se ejecuta igual en el portátil del desarrollador, en un servidor de pruebas o en la nube, sin las diferencias de entorno que producen el clásico problema de "en mi máquina funciona".

Ventajas frente a la virtualización tradicional
La principal ventaja de Docker frente a la virtualización tradicional es la eficiencia en el uso de los recursos del sistema. Como los contenedores comparten el kernel del anfitrión y no replican un sistema operativo completo por instancia:

Consumen menos memoria y CPU que las máquinas virtuales equivalentes.

Arrancan en segundos (o milisegundos), frente a los minutos de una VM.

Ocupan menos espacio en disco, al reutilizar capas de imagen comunes.

Permiten una densidad mucho mayor (más aplicaciones por servidor físico).

Característica	Contenedores (Docker)	Máquinas virtuales
Nivel de virtualización	Sistema operativo (kernel compartido)	Hardware (hipervisor)
Sistema operativo invitado	No lo incluye (usa el del host)	Uno completo por VM
Consumo de recursos	Bajo (eficiente)	Alto
Tiempo de arranque	Segundos/milisegundos	Minutos
Portabilidad	Muy alta	Menor
Ecosistema de contenerización
Docker no es la única tecnología de contenedores. Entre las tecnologías relacionadas con la contenerización y la gestión de contenedores destacan Docker, containerd y Podman:

Docker: plataforma completa (CLI, motor y formato de imagen) que popularizó los contenedores.

containerd: runtime de contenedores de bajo nivel, proyecto de la CNCF, encargado de gestionar el ciclo de vida completo del contenedor (imágenes, ejecución, almacenamiento, red). Es el motor que utiliza internamente Docker y también Kubernetes.

Podman: motor de contenedores sin demonio (daemonless) y con soporte rootless, compatible con la Open Container Initiative (OCI) y con una interfaz de comandos muy similar a la de Docker.

Todos estos motores se apoyan en los estándares de la OCI (Open Container Initiative), que definen las especificaciones de imagen, de ejecución (runtime) y de distribución, garantizando la interoperabilidad y la portabilidad de las imágenes entre distintas herramientas.

El comando
docker run
El comando docker run es la instrucción fundamental de Docker: crea e inicia un nuevo contenedor, descargando la imagen si es necesario, y ejecuta en el contenedor un comando especificado. Formalmente, docker run crea una capa de contenedor escribible sobre la imagen indicada y a continuación la arranca; equivale a encadenar las operaciones de creación (docker create) y de arranque (docker start) del contenedor.

Su sintaxis básica es:

Si la imagen indicada no está disponible localmente, Docker la descarga automáticamente desde el registro (por defecto Docker Hub) antes de crear el contenedor. Es el comando con más opciones de todo Docker, permitiendo configurar red, volúmenes de almacenamiento, variables de entorno, límites de recursos y parámetros de seguridad.

Descargar imágenes, parar y eliminar contenedores
Otras órdenes básicas de la CLI de Docker (los contenedores se pueden indicar por su nombre, por su ID o por un prefijo del ID):

docker pull IMAGEN: descarga una imagen desde un registro al equipo local; por defecto el registro es Docker Hub y, si no se indica etiqueta, usa :latest. Es la forma abreviada de docker image pull. En cambio, docker images solo lista las imágenes que ya hay en local.

docker stop CONTENEDOR: detiene el contenedor de forma ordenada; su proceso principal recibe SIGTERM y, pasado un periodo de gracia, SIGKILL.

docker kill CONTENEDOR: mata el contenedor de inmediato, enviando a su proceso principal la señal SIGKILL (es la señal por defecto; con -s se puede elegir otra).

docker rm CONTENEDOR: elimina uno o varios contenedores (es el alias de docker container rm); para eliminar uno que siga en ejecución hay que forzarlo con -f.

Los nombres de repositorio de las imágenes se escriben en minúsculas (letras de la a a la z, dígitos y separadores).

Contenedores en el sistema: Vanilla OS y Apx
La filosofía de contenedores también se aplica al propio sistema operativo. Vanilla OS es una distribución Linux inmutable que gestiona la implementación (instalación) de software mediante contenedores controlados por Apx para reducir conflictos y peligros para el sistema.

Apx es el gestor de paquetes por defecto de Vanilla OS: actúa como envoltorio (wrapper) sobre varios gestores de paquetes e instala el software dentro de uno o más contenedores gestionados, sin alterar el sistema de ficheros raíz. De este modo, el sistema base permanece limpio e inmutable y se minimiza el riesgo de rotura por paquetes incompatibles, mal construidos o en conflicto, a la vez que las aplicaciones contenerizadas siguen pudiendo usar los mismos controladores, servidor gráfico y recursos del sistema. Apx utiliza motores de contenedores como Podman (recomendado) o Docker por debajo.

Fuentes
Docker Docs — docker container run (CLI reference): https://docs.docker.com/reference/cli/docker/container/run/

Docker Docs — Running containers: https://docs.docker.com/engine/containers/run/

Podman — What is Podman? (documentación oficial): https://docs.podman.io/

containers/Podman — repositorio oficial (OCI, daemonless): https://github.com/containers/podman

Vanilla OS Documentation — Apx (introducción y funcionamiento): https://docs.vanillaos.org/docs/en/apx

Vanilla-OS/apx — repositorio oficial: https://github.com/Vanilla-OS/apx

Open Container Initiative (OCI) — especificaciones de imagen, runtime y distribución: https://opencontainers.org/

Elegir cuántas
Hacer test Art. 3
Art. 4
Orquestación y microservicios

Cayó en examen
· 1
TAI Bloque 4 · Tema 403
Orquestación y microservicios
Qué es la arquitectura de microservicios
La arquitectura de microservicios es un estilo de diseño de software en el que las aplicaciones se descomponen en pequeños servicios independientes que se comunican entre sí mediante API (habitualmente REST/HTTP, gRPC o mensajería asíncrona). Cada uno de estos servicios es autónomo, se despliega por separado y es responsable de una tarea específica o de una capacidad de negocio concreta. Se opone al modelo monolítico, donde toda la funcionalidad reside en un único artefacto desplegable.

Una característica común es, por tanto, que cada servicio es responsable de una tarea específica, con su propio ciclo de vida, su base de datos (patrón database per service) y, con frecuencia, tecnologías heterogéneas.

Ventajas
Escalabilidad independiente: cada servicio se escala según su demanda sin replicar toda la aplicación.

Mayor tolerancia a fallos en comparación con la arquitectura monolítica: el fallo de un microservicio puede aislarse (mediante circuit breakers, timeouts, bulkheads) sin derribar el sistema completo.

Despliegue continuo y ciclos de entrega más cortos por servicio.

Autonomía tecnológica de los equipos.

Inconvenientes y dificultades
Los microservicios no son una solución ideal para resolver todos los problemas de escalabilidad (afirmación falsa clásica): introducen coste y complejidad que no siempre compensan. Entre las principales dificultades y desventajas destaca la mayor complejidad en el proceso de desarrollo: sistemas distribuidos, comunicación por red, consistencia eventual, observabilidad, gestión de configuración, seguridad entre servicios y necesidad de una robusta automatización (CI/CD y contenedores).

Buenas prácticas de diseño
Dividir los servicios en función de la lógica de negocio y de las entidades de negocio que manejan (alineados con los bounded contexts del Domain-Driven Design), buscando alta cohesión y bajo acoplamiento. La descomposición por capacidad/entidad de negocio evita servicios anémicos o excesivamente acoplados.

Diseñar servicios pequeños y autónomos, con contratos de API bien definidos y versionados.

Automatizar despliegue y pruebas; instrumentar logging, métricas y trazas distribuidas.

Composición: coreografía y orquestación
Las funcionalidades se implementan mediante la composición de varios microservicios. Existen dos estrategias para gestionar esa composición:

Orquestación: un componente central (el orquestador) coordina y dirige explícitamente las llamadas a los distintos servicios, controlando el flujo del proceso de negocio.

Coreografía: no hay coordinador central; cada servicio reacciona a eventos publicados por otros (típicamente sobre un bus de eventos), colaborando de forma descentralizada.

Ambas son las dos aproximaciones habituales al patrón Saga para transacciones distribuidas: coreografía y orquestación.

Patrones de infraestructura: gateway y balanceo de carga
API Gateway: es un componente que actúa como intermediario entre los clientes y los servicios. Ofrece un único punto de entrada y centraliza responsabilidades transversales: enrutamiento, autenticación y autorización, rate limiting, agregación de respuestas, terminación TLS y traducción de protocolos. Evita que el cliente conozca la topología interna de servicios.

Balanceo de carga (load balancing): es un proceso que permite distribuir la carga de trabajo entre los diferentes servicios (o entre las réplicas de un mismo servicio), mejorando el rendimiento, la disponibilidad y la tolerancia a fallos.

Orquestación de contenedores: Kubernetes
Kubernetes (K8s) es la plataforma de referencia para orquestar contenedores. Fue creado originalmente por Google (inspirado en su sistema interno Borg) y donado en 2015 a la Cloud Native Computing Foundation (CNCF). Su objetivo principal es automatizar el despliegue —así como el escalado y la gestión— de aplicaciones en contenedores.

Plano de control (Control Plane)
El plano de control gobierna el estado del clúster. Sus componentes principales son:

Componente	Función
kube-apiserver	Expone la API HTTP de Kubernetes; punto central de gestión
etcd	Almacén clave-valor consistente y de alta disponibilidad donde se persiste todo el estado del clúster
kube-scheduler	Decide en qué nodo debe ejecutarse cada Pod aún no asignado, en función de los recursos disponibles y restricciones
kube-controller-manager	Ejecuta los controllers (bucles de control) que llevan el estado actual hacia el deseado
cloud-controller-manager	Integra la lógica específica del proveedor cloud (opcional)
Por tanto, el componente del plano de control responsable de decidir en qué nodo debe ejecutarse un Pod basándose en los recursos disponibles es el kube-scheduler.

Componentes de nodo
En cada nodo worker se ejecutan: el kubelet (agente que garantiza que los Pods y sus contenedores están en ejecución), el kube-proxy (mantiene las reglas de red que implementan los Services) y el runtime de contenedores (containerd, CRI-O, etc.).

Objetos básicos de Kubernetes
Los objetos básicos de Kubernetes son Pod, Service, Volume y Namespace:

Pod: unidad de despliegue más pequeña; agrupa uno o varios contenedores que comparten red y almacenamiento.

Service: abstracción que expone un conjunto de Pods bajo una dirección estable y balancea el tráfico entre ellos.

Volume: mecanismo de almacenamiento asociado a los Pods.

Namespace: partición lógica del clúster para aislar recursos.

Sobre ellos se construyen objetos de nivel superior (controllers) como Deployment, ReplicaSet, StatefulSet, DaemonSet o Job.

Protocolos de un Service: cada puerto de un Service de Kubernetes admite tres protocolos de transporte: TCP (el valor por defecto), UDP y SCTP. Los protocolos de aplicación como HTTP, HTTPS, FTP o SSH no se declaran como protocolo del Service, sino que viajan sobre TCP.

Estructura de un objeto: el campo metadata
Todo objeto de Kubernetes se describe con cuatro campos requeridos: apiVersion, kind, metadata y spec. El campo en el que hay que incluir los valores que permiten identificar unívocamente al objeto es metadata, que contiene entre otros el name, el UID (identificador único asignado por el sistema) y el namespace. Además, spec describe el estado deseado y status (gestionado por el sistema) el estado actual.

Fuentes
Kubernetes — Components (plano de control y nodos): https://kubernetes.io/docs/concepts/overview/components/

Kubernetes — Understanding Kubernetes Objects (campos requeridos y metadata): https://kubernetes.io/docs/concepts/overview/working-with-objects/kubernetes-objects/

Kubernetes — kube-scheduler: https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/

CNCF / Kubernetes — historia y origen (Google/Borg): https://kubernetes.io/blog/

Microsoft Learn — Microservices architecture / API Gateway pattern: https://learn.microsoft.com/azure/architecture/microservices/

Microsoft Learn — Saga pattern (orquestación y coreografía): https://learn.microsoft.com/azure/architecture/reference-architectures/saga/saga

Elegir cuántas
Hacer test Art. 4
Art. 5
Cloud Computing: modelos de servicio y de despliegue
Concepto de computación en la nube
La definición de referencia es la de la NIST SP 800-145, The NIST Definition of Cloud Computing (NIST de EE. UU., septiembre de 2011, Peter Mell y Timothy Grance): la computación en la nube (cloud computing) es un modelo que permite el acceso ubicuo, cómodo y bajo demanda, a través de la red, a un conjunto compartido de recursos informáticos configurables (redes, servidores, almacenamiento, aplicaciones y servicios) que pueden aprovisionarse y liberarse rápidamente con un mínimo esfuerzo de gestión o de interacción con el proveedor.

El modelo NIST se compone de cinco características esenciales, tres modelos de servicio y cuatro modelos de despliegue.

Las cinco características esenciales
Característica (NIST)	En qué consiste
Autoservicio bajo demanda (on-demand self-service)	El consumidor se aprovisiona capacidades (tiempo de servidor, almacenamiento) automáticamente, sin interacción humana con el proveedor.
Amplio acceso a la red (broad network access)	Acceso por la red con mecanismos estándar desde clientes heterogéneos (móviles, tabletas, portátiles, estaciones de trabajo).
Agrupación de recursos (resource pooling)	Los recursos sirven a muchos consumidores con un modelo multiinquilino (multi-tenant) y se reasignan según la demanda. Independencia de la ubicación: el cliente no conoce la ubicación exacta, aunque puede fijarla a alto nivel (país, región, centro de datos).
Elasticidad rápida (rapid elasticity)	Se aprovisiona y libera capacidad, a veces automáticamente, para escalar hacia fuera y hacia dentro según la demanda; al consumidor a menudo le parece ilimitada y que puede disponer de ella en cualquier cantidad y momento.
Servicio medido (measured service)	El uso se controla con una capacidad de medición propia de cada servicio (almacenamiento, procesamiento, ancho de banda, cuentas activas) y se informa con transparencia a proveedor y consumidor.
La NIST precisa que la medición se hace normalmente con un modelo de pago por uso (pay-per-use / charge-per-use).

La NIST llama infraestructura de nube al conjunto de hardware y software que hace posibles estas cinco características. Tiene una capa física (servidores, almacenamiento y red) y, encima, una capa de abstracción, el software que materializa esas características. En la práctica, esa capa de abstracción suele apoyarse en la virtualización (lo destaca, por ejemplo, la Estrategia de nube de las Administraciones Públicas): los recursos físicos se virtualizan y se reparten dinámicamente, y el hipervisor es la capa de virtualización sobre la que corren las máquinas virtuales.

Modelos de servicio: IaaS, PaaS y SaaS
Se diferencian por hasta dónde controla el consumidor; en ninguno gestiona la infraestructura de nube subyacente.

IaaS — Infraestructura como Servicio (Infrastructure as a Service). El consumidor obtiene procesamiento, almacenamiento y redes donde ejecuta software arbitrario, incluidos sistemas operativos; controla sistemas operativos, almacenamiento y aplicaciones y, de forma limitada, algún componente de red (cortafuegos del host). Ejemplos: Amazon EC2, Azure Virtual Machines, o un PC virtual alojado en la nube.

PaaS — Plataforma como Servicio (Platform as a Service). El consumidor despliega aplicaciones propias o adquiridas hechas con lenguajes y herramientas que soporta el proveedor; no controla red, servidores, sistemas operativos ni almacenamiento, pero sí sus aplicaciones y, posiblemente, la configuración del entorno. Ejemplos: Azure App Service, Azure SQL Database, una plataforma de base de datos o una solución de inteligencia artificial.

SaaS — Software como Servicio (Software as a Service). El consumidor usa las aplicaciones del proveedor desde un cliente ligero, como el navegador (p. ej., el correo web), o una interfaz de programa; no controla ni las funcionalidades de la aplicación, salvo ajustes limitados de usuario. Ejemplos: Microsoft 365, Dynamics 365 o, en la Administración, GEISER (registro).

Capa	Local (on-premises)	IaaS	PaaS	SaaS
Datos, cuentas e identidades	Cliente	Cliente	Cliente	Cliente
Aplicaciones	Cliente	Cliente	Compartida	Compartida
Controles de red	Cliente	Cliente	Compartida	Proveedor
Sistema operativo	Cliente	Cliente	Proveedor	Proveedor
Hosts, red y centro de datos físicos	Cliente	Proveedor	Proveedor	Proveedor
(Reparto según el modelo de responsabilidad compartida de Microsoft Azure.)

Modelo de responsabilidad compartida
La seguridad se reparte: AWS distingue la seguridad «de» la nube (of the cloud), del proveedor (hardware, software, red e instalaciones), y la seguridad «en» la nube (in the cloud), del cliente, que depende de los servicios que elija: en un IaaS como EC2 el cliente configura el sistema operativo invitado, las aplicaciones y el cortafuegos; en servicios más abstractos el proveedor opera también el sistema operativo y la plataforma.

En cualquier modelo el cliente conserva siempre sus datos, los dispositivos finales, las cuentas y la gestión de accesos.

Serverless y FaaS
En la computación serverless (sin servidor) el código se ejecuta sin aprovisionar ni gestionar servidores: el proveedor se encarga de la capacidad, el escalado y los parches (ejemplo: AWS Lambda). El FaaS (Function as a Service) ejecuta funciones disparadas por eventos: la instancia se inicia con cada petición y termina tras ejecutarse, y solo se paga el tiempo de cómputo. Serverless y FaaS se usan a menudo como sinónimos, pero son conceptos distintos; y el FaaS se diferencia del PaaS en que este mantiene recursos disponibles de forma continua.

Modelos de despliegue
Modelo (NIST)	Uso	Propiedad y gestión	Ubicación
Privada	Exclusivo de una organización (con varios consumidores, p. ej. unidades de negocio)	La organización, un tercero o ambos	Dentro o fuera de las instalaciones
Comunitaria	Exclusivo de una comunidad de organizaciones con intereses compartidos (misión, seguridad, política, cumplimiento)	Una o varias de ellas, un tercero o ambos	Dentro o fuera
Pública	Uso abierto al público en general	Una empresa, una entidad académica, un organismo público o una combinación de ellos	En las instalaciones del proveedor
Híbrida	Composición de dos o más infraestructuras de nube distintas (privada, comunitaria o pública), que siguen siendo entidades propias	La de cada nube que la compone	La de cada nube
En la híbrida, las nubes se unen con tecnología estándar o propietaria que permite la portabilidad de datos y aplicaciones; el ejemplo de la NIST es el cloud bursting (desbordar carga hacia otra nube para equilibrarla).

Conceptos asociados:

Multinube (multi-cloud): emplear varios proveedores de nube pública para un mismo servicio, sin depender de un único proveedor.

Edge computing: servicios prestados cerca del usuario para mejorar los tiempos de respuesta y ahorrar ancho de banda.

Actores de la arquitectura de referencia (NIST SP 500-292)
La NIST SP 500-292 (2011) define cinco actores: consumidor (usa los servicios), proveedor (los pone a disposición), auditor (evalúa de forma independiente servicios, operación, rendimiento y seguridad), broker o intermediario (gestiona el uso, el rendimiento y la entrega de los servicios y negocia las relaciones entre proveedores y consumidores; presta intermediación, agregación y arbitraje de servicios) y carrier o transportista (aporta la conectividad entre proveedor y consumidor).

La nube en la Administración española
Estrategia de nube híbrida y NubeSARA
La Estrategia de servicios en la nube híbrida para las Administraciones Públicas (diciembre de 2022), dentro del Plan de Digitalización de las Administraciones Públicas 2021-2025, tiene 7 pilares y 19 iniciativas. El primer pilar es la nube híbrida por diseño; el tercero, «nube híbrida primero» (hybrid first): priorizar los servicios en la nube frente a las soluciones tradicionales.

La nube de la Administración del Estado es NubeSARA, puesta en marcha en 2015 por la entonces Dirección de Tecnologías de la Información y las Comunicaciones (desde 2016, Secretaría General de Administración Digital, y desde finales de 2024, Agencia Estatal de Administración Digital), con un catálogo de servicios IaaS y PaaS de coste conocido y con acuerdos de nivel de servicio. Se define como híbrida, con cuatro elementos: la nube privada o propia del Estado (dos centros de proceso de datos y uno de respaldo; datos sensibles y procesos críticos), las nubes de otras Administraciones españolas o de la UE, la nube «exterior» de proveedores de nube pública (datos poco sensibles) y capacidades de edge computing.

Esquema Nacional de Seguridad (Real Decreto 311/2022)
El ENS dedica a la nube el grupo de medidas op.nub, «Servicios en la nube», con una sola medida: op.nub.1, «Protección de servicios en la nube».

Quien presta servicios en la nube al sector público debe cumplir las medidas que fijen las guías CCN-STIC según el modelo de servicio (SaaS, PaaS o IaaS).

Si se usan servicios de terceros, sus sistemas deben ser conformes con el ENS o cumplir una guía CCN-STIC con requisitos de, entre otros, pentesting, transparencia, cifrado y gestión de claves y jurisdicción de los datos.

Refuerzo R1 — Servicios certificados: los servicios de terceros deben estar certificados con una metodología reconocida por el Organismo de Certificación del Esquema Nacional de Evaluación y Certificación de Seguridad de las Tecnologías de la Información.

Refuerzo R2: la configuración de seguridad debe seguir la guía CCN-STIC de configuración de seguridad específica.

Categoría del sistema	Exigencia
BÁSICA	op.nub.1
MEDIA	op.nub.1 + R1
ALTA	op.nub.1 + R1 + R2
Elegir cuántas
Hacer test Art. 5