const DOGV = 'https://sede.gva.es/es/detall-ocupacio-publica?id_emp=110206&id_info=info_basica';
const S = {
  ce: ['Constitución Española · BOE', 'https://www.boe.es/legislacion/documentos/ConstitucionCASTELLANO.pdf'],
  estatut: ['Estatut d’Autonomia · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2006-6472'],
  consell: ['Ley 5/1983, del Consell · DOGV', 'https://dogv.gva.es/datos/1983/12/30/pdf/1983_803153.pdf'],
  tue: ['Tratado de la Unión Europea · EUR-Lex', 'https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:12012M/TXT'],
  igualdad: ['LO 3/2007 · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-6115'],
  violencia: ['LO 1/2004 · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2004-21760'],
  transparencia: ['Ley 19/2013 · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2013-12887'],
  lpac: ['Ley 39/2015 · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565'],
  lrjsp: ['Ley 40/2015 · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566'],
  subvenciones: ['Ley 38/2003 · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-20977'],
  contratos: ['Ley 9/2017 · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902'],
  funcion: ['Ley 4/2021 · DOGV', 'https://dogv.gva.es/datos/2021/04/20/pdf/2021_4192.pdf'],
  presupuesto: ['Ley 1/2015 · DOGV', 'https://dogv.gva.es/datos/2015/02/12/pdf/2015_1091.pdf'],
  estatuto: ['Real Decreto Legislativo 5/2015 · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719'],
  programa: ['Convocatoria 58/26 · Sede GVA', DOGV]
};
const Q = (q, opts, correct, why) => ({ q, opts, correct, why });
const topics = [
  { n: 1, b: 'general', title: 'Constitución Española: Título Preliminar y derechos fundamentales', detail: 'Título Preliminar y Título I: derechos y deberes fundamentales.', src: ['ce'], qs: [
    Q('Según el artículo 1.1 de la Constitución, España se constituye en un Estado…', ['social y democrático de Derecho', 'federal y presidencialista', 'confesional y centralizado'], 0, 'El artículo 1.1 define España como un Estado social y democrático de Derecho.'),
    Q('¿En qué título se regulan los derechos y deberes fundamentales?', ['Título I', 'Título II', 'Título VIII'], 0, 'El Título I de la Constitución trata de los derechos y deberes fundamentales.')
  ]},
  { n: 2, b: 'general', title: 'Constitución Española: Corona y Cortes Generales', detail: 'Título II, la Corona; Título III, capítulos I (Cámaras) y II (elaboración de las leyes).', src: ['ce'], qs: [
    Q('¿En qué título constitucional se regula la Corona?', ['Título I', 'Título II', 'Título IV'], 1, 'La Corona se regula en el Título II.'),
    Q('¿Qué capítulos del Título III incluye este tema?', ['Cámaras y elaboración de las leyes', 'Gobierno y Poder Judicial', 'Organización territorial y reforma constitucional'], 0, 'El tema comprende los capítulos I y II del Título III: las Cámaras y la elaboración de las leyes.')
  ]},
  { n: 3, b: 'general', title: 'Constitución Española: Gobierno y relaciones con las Cortes', detail: 'Título IV, Gobierno y Administración; Título V, relaciones entre el Gobierno y las Cortes Generales.', src: ['ce'], qs: [
    Q('¿Qué título regula el Gobierno y la Administración?', ['Título III', 'Título IV', 'Título V'], 1, 'El Título IV se dedica al Gobierno y la Administración.'),
    Q('¿Qué materia regula el Título V?', ['Las relaciones entre el Gobierno y las Cortes Generales', 'La organización territorial', 'El Poder Judicial'], 0, 'El Título V regula las relaciones entre el Gobierno y las Cortes Generales.')
  ]},
  { n: 4, b: 'general', title: 'Constitución Española: Poder Judicial y Tribunal Constitucional', detail: 'Título VI, Poder Judicial; Título IX, Tribunal Constitucional.', src: ['ce'], qs: [
    Q('¿Qué título de la Constitución regula el Poder Judicial?', ['Título VI', 'Título VIII', 'Título IX'], 0, 'El Poder Judicial se regula en el Título VI.'),
    Q('¿En qué título se regula el Tribunal Constitucional?', ['Título V', 'Título VI', 'Título IX'], 2, 'El Tribunal Constitucional se regula en el Título IX.')
  ]},
  { n: 5, b: 'general', title: 'Constitución Española: organización territorial del Estado', detail: 'Título VIII de la Constitución Española.', src: ['ce'], qs: [
    Q('¿Qué título constitucional trata de la organización territorial del Estado?', ['Título VI', 'Título VIII', 'Título IX'], 1, 'La organización territorial del Estado se recoge en el Título VIII.'),
    Q('¿Qué título incluye este tema según el programa?', ['Título VIII', 'Título V', 'Título X'], 0, 'El programa delimita este tema al Título VIII.')
  ]},
  { n: 6, b: 'general', title: 'Estatut d’Autonomia de la Comunitat Valenciana', detail: 'Preámbulo y títulos I a IV: Comunitat Valenciana, derechos, Generalitat y competencias.', src: ['estatut'], qs: [
    Q('¿Qué título del Estatut regula la Generalitat?', ['Título II', 'Título III', 'Título IV'], 1, 'El Título III del Estatut regula la Generalitat.'),
    Q('¿En qué título se regulan las competencias de la Comunitat Valenciana?', ['Título I', 'Título II', 'Título IV'], 2, 'Las competencias se regulan en el Título IV.')
  ]},
  { n: 7, b: 'general', title: 'Ley 5/1983, del Consell: Presidencia y órganos de gobierno', detail: 'Título I y Título II, capítulos I a III y VI; relaciones entre el Consell y Les Corts (Título III).', src: ['consell'], qs: [
    Q('¿Qué título de la Ley 5/1983 regula al President de la Generalitat?', ['Título I', 'Título II', 'Título III'], 0, 'El Título I de la Ley 5/1983 regula al President de la Generalitat.'),
    Q('¿Qué órgano trata el Título II de la Ley 5/1983?', ['El Consell', 'Les Corts', 'La Sindicatura de Comptes'], 0, 'El Título II regula el Consell y las materias incluidas en sus capítulos.')
  ]},
  { n: 8, b: 'general', title: 'Ley 5/1983, del Consell: Conselleries y Administración', detail: 'Título II, capítulos IV y V; Títulos IV y V: Administración Pública y responsabilidad.', src: ['consell'], qs: [
    Q('¿Qué capítulos del Título II se estudian en este tema?', ['IV y V', 'I y II', 'II y III'], 0, 'El programa incluye los capítulos IV y V, sobre Conselleries, Consellers y su estatuto personal.'),
    Q('¿Qué materia regula el Título IV de la Ley 5/1983?', ['La Administración Pública de la Generalitat', 'Les Corts Generales', 'El procedimiento presupuestario estatal'], 0, 'El Título IV regula la Administración Pública de la Generalitat.')
  ]},
  { n: 9, b: 'general', title: 'Unión Europea: tratados y actos jurídicos', detail: 'Disposiciones comunes del TUE; actos jurídicos de la Unión y procedimientos de adopción del TFUE.', src: ['tue'], qs: [
    Q('¿Qué tratado contiene las disposiciones comunes de la Unión Europea?', ['Tratado de la Unión Europea (TUE)', 'Tratado de Lisboa exclusivamente', 'Convenio Europeo de Derechos Humanos'], 0, 'El tema incluye las disposiciones comunes del Tratado de la Unión Europea.'),
    Q('¿Cuál de estos es un acto jurídico de la Unión previsto en el artículo 288 TFUE?', ['Reglamento', 'Ordenanza municipal', 'Decreto autonómico'], 0, 'El artículo 288 TFUE enumera, entre otros, reglamentos, directivas y decisiones.')
  ]},
  { n: 10, b: 'general', title: 'Igualdad efectiva y políticas públicas de igualdad', detail: 'LO 3/2007, títulos Preliminar, I y II; Ley valenciana 9/2003, títulos I y III; Ley 4/2023: protección y medidas administrativas.', src: ['igualdad'], extra: [['Ley 9/2003 · DOGV', 'https://dogv.gva.es/datos/2003/04/04/pdf/2003_3695.pdf'], ['Ley 4/2023 · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-5366']], qs: [
    Q('¿Qué título de la LO 3/2007 regula las políticas públicas para la igualdad?', ['Título I', 'Título II', 'Título III'], 1, 'Las políticas públicas para la igualdad se regulan en el Título II.'),
    Q('¿Qué ley valenciana de este tema incluye un título específico sobre igualdad y Administración Pública?', ['Ley 9/2003', 'Ley 4/2021', 'Ley 1/2015'], 0, 'La Ley 9/2003 incluye en su Título III la igualdad y la Administración Pública.')
  ]},
  { n: 11, b: 'general', title: 'Medidas de protección integral contra la violencia de género', detail: 'LO 1/2004: Título Preliminar y Títulos I y II.', src: ['violencia'], qs: [
    Q('¿Qué ley orgánica regula las medidas de protección integral contra la violencia de género?', ['LO 1/2004', 'LO 3/2007', 'LO 3/2018'], 0, 'La norma indicada es la Ley Orgánica 1/2004.'),
    Q('¿Qué título de la LO 1/2004 regula derechos de las mujeres víctimas?', ['Título I', 'Título II', 'Título III'], 1, 'El Título II regula los derechos de las mujeres víctimas de violencia de género.')
  ]},
  { n: 12, b: 'general', title: 'Transparencia y buen gobierno', detail: 'Ley 19/2013, títulos Preliminar y I; Ley valenciana 1/2022, de Transparencia y Buen Gobierno.', src: ['transparencia'], extra: [['Ley 1/2022 · DOGV', 'https://dogv.gva.es/datos/2022/04/22/pdf/2022_3442.pdf']], qs: [
    Q('¿Qué ley estatal regula el derecho de acceso a la información pública y el buen gobierno?', ['Ley 19/2013', 'Ley 39/2015', 'Ley 40/2015'], 0, 'La Ley 19/2013 regula la transparencia, el acceso a la información pública y el buen gobierno.'),
    Q('¿Qué norma valenciana complementa la materia de transparencia y buen gobierno?', ['Ley 1/2022', 'Ley 1/2015', 'Ley 4/2021'], 0, 'La norma autonómica incluida en el tema es la Ley 1/2022.')
  ]},
  { n: 13, b: 'especial', title: 'Ley 39/2015: disposiciones generales, interesados y actividad', detail: 'Título Preliminar; Título I, interesados; Título II, actividad de las Administraciones Públicas.', src: ['lpac'], qs: [
    Q('¿Qué ley regula el procedimiento administrativo común de las Administraciones Públicas?', ['Ley 39/2015', 'Ley 40/2015', 'Ley 9/2017'], 0, 'La Ley 39/2015 es la Ley del Procedimiento Administrativo Común.'),
    Q('¿Qué título regula a las personas interesadas en el procedimiento?', ['Título I', 'Título II', 'Título III'], 0, 'Las personas interesadas se regulan en el Título I.')
  ]},
  { n: 14, b: 'especial', title: 'Ley 39/2015: actos administrativos', detail: 'Título III de la Ley 39/2015.', src: ['lpac'], qs: [
    Q('¿Qué título de la Ley 39/2015 regula los actos administrativos?', ['Título II', 'Título III', 'Título IV'], 1, 'Los actos administrativos se regulan en el Título III.'),
    Q('¿A qué ley pertenece el Título III estudiado en este tema?', ['Ley 39/2015', 'Ley 40/2015', 'Ley 38/2003'], 0, 'El programa incluye el Título III de la Ley 39/2015.')
  ]},
  { n: 15, b: 'especial', title: 'Ley 39/2015: procedimiento y revisión en vía administrativa', detail: 'Título IV, procedimiento administrativo común; Título V, revisión de actos en vía administrativa.', src: ['lpac'], qs: [
    Q('¿Qué título de la Ley 39/2015 regula las disposiciones sobre el procedimiento administrativo común?', ['Título III', 'Título IV', 'Título V'], 1, 'El procedimiento administrativo común se regula en el Título IV.'),
    Q('¿Qué título regula la revisión de los actos en vía administrativa?', ['Título II', 'Título IV', 'Título V'], 2, 'La revisión de los actos en vía administrativa se recoge en el Título V.')
  ]},
  { n: 16, b: 'especial', title: 'Órganos administrativos y competencia', detail: 'Órganos de las Administraciones Públicas, principios de funcionamiento y competencia; coordinación, jerarquía, delegación, encomienda y avocación.', src: ['lrjsp'], qs: [
    Q('¿Qué norma regula los órganos de las Administraciones Públicas y las relaciones interorgánicas?', ['Ley 40/2015', 'Ley 39/2015', 'Ley 19/2013'], 0, 'La Ley 40/2015 regula el régimen jurídico del sector público, incluidos sus órganos.'),
    Q('¿Cuál es una técnica de alteración del ejercicio de la competencia?', ['Delegación', 'Recurso de alzada', 'Silencio administrativo'], 0, 'La delegación, junto con figuras como la avocación y la encomienda de gestión, se estudia en este tema.')
  ]},
  { n: 17, b: 'especial', title: 'Actividad administrativa y régimen de subvenciones', detail: 'Actividad de limitación, arbitral y de fomento; Ley 38/2003, títulos Preliminar y I; Ley 1/2015, título X.', src: ['subvenciones'], qs: [
    Q('¿Qué tipo de actividad administrativa se asocia a la concesión de subvenciones?', ['Actividad de fomento', 'Actividad jurisdiccional', 'Actividad constituyente'], 0, 'La concesión de subvenciones es una manifestación de la actividad de fomento.'),
    Q('¿Qué título de la Ley valenciana 1/2015 regula las subvenciones?', ['Título VII', 'Título X', 'Título II'], 1, 'El programa incluye el Título X de la Ley 1/2015.')
  ]},
  { n: 18, b: 'especial', title: 'Contratos del sector público', detail: 'Objeto, ámbito, tipos contractuales, contratos administrativos y privados, preparación, partes y garantías.', src: ['contratos'], qs: [
    Q('¿Qué norma estatal regula los contratos del sector público?', ['Ley 9/2017', 'Ley 38/2003', 'Ley 40/2015'], 0, 'La norma básica es la Ley 9/2017, de Contratos del Sector Público.'),
    Q('¿Qué distingue el programa entre los tipos de contratos?', ['Contratos administrativos y privados', 'Contratos estatales y judiciales', 'Contratos ordinarios y constitucionales'], 0, 'El programa incluye la delimitación de los tipos contractuales y la distinción entre contratos administrativos y privados.')
  ]},
  { n: 19, b: 'especial', title: 'Administración electrónica y atención a la ciudadanía', detail: 'Administración electrónica en la Comunitat Valenciana, protección de datos y Decreto 30/2025 sobre atención y oficinas de asistencia.', src: ['programa'], extra: [['Decreto 30/2025 · DOGV', 'https://dogv.gva.es/datos/2025/02/28/pdf/2025_3723_es.pdf'], ['LO 3/2018 · BOE', 'https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673']], qs: [
    Q('¿Qué decreto regula la atención a la ciudadanía y las oficinas de asistencia en materia de registro?', ['Decreto 30/2025', 'Decreto 42/2019', 'Decreto 54/2025'], 0, 'El Decreto 30/2025 regula la atención a la ciudadanía y las oficinas de asistencia en materia de registro.'),
    Q('¿Qué materia se estudia junto a la Administración electrónica?', ['Protección de datos personales', 'Contratación laboral privada', 'Régimen electoral'], 0, 'El programa incluye la protección de datos de carácter personal.')
  ]},
  { n: 20, b: 'especial', title: 'Función pública: marco constitucional y legislación básica', detail: 'Regulación constitucional; EBEP; objeto, principios y ámbito de aplicación de la Ley 4/2021 y organización de la función pública valenciana.', src: ['funcion', 'estatuto'], qs: [
    Q('¿Qué norma aprueba el texto refundido del Estatuto Básico del Empleado Público?', ['Real Decreto Legislativo 5/2015', 'Ley 4/2021', 'Ley 40/2015'], 0, 'El EBEP fue aprobado por el Real Decreto Legislativo 5/2015.'),
    Q('¿Qué ley regula la Función Pública Valenciana?', ['Ley 4/2021', 'Ley 5/1983', 'Ley 1/2015'], 0, 'La Ley 4/2021, de 16 de abril, regula la Función Pública Valenciana.')
  ]},
  { n: 21, b: 'especial', title: 'Personal empleado público y ordenación del empleo', detail: 'Clases de personal, Dirección Pública Profesional, puestos de trabajo, planificación y registros de personal.', src: ['estatuto', 'funcion'], qs: [
    Q('¿Cuál es una clase de personal empleado público prevista en el EBEP?', ['Personal funcionario de carrera', 'Personal legislativo', 'Personal jurisdiccional'], 0, 'El EBEP distingue, entre otras clases, al personal funcionario de carrera.'),
    Q('¿Qué instrumento se estudia para ordenar los puestos de trabajo?', ['Relación de puestos de trabajo', 'Registro de contratos privados', 'Censo electoral'], 0, 'La ordenación de los puestos de trabajo y sus instrumentos forma parte del tema.')
  ]},
  { n: 22, b: 'especial', title: 'Situaciones, derechos, deberes y régimen disciplinario', detail: 'Situaciones administrativas; condiciones de trabajo; incompatibilidades; régimen disciplinario; nacimiento, extinción, provisión, movilidad y promoción.', src: ['funcion', 'estatuto'], qs: [
    Q('¿Qué norma valenciana contempla el régimen disciplinario del personal empleado público?', ['Ley 4/2021', 'Ley 1/2022', 'Ley 9/2017'], 0, 'El tema incluye el régimen disciplinario de la Ley 4/2021.'),
    Q('¿Cuál de estas materias forma parte del tema?', ['Incompatibilidades del personal empleado público', 'Tipos de contratos mercantiles', 'Procedimientos legislativos europeos'], 0, 'El programa incorpora expresamente el régimen de incompatibilidades.')
  ]},
  { n: 23, b: 'especial', title: 'Presupuesto de la Generalitat (I): elaboración y estructura', detail: 'Concepto, principios, programación, créditos iniciales, elaboración, aprobación, prórroga y presupuestos consolidados.', src: ['presupuesto'], qs: [
    Q('¿Qué ley regula la Hacienda Pública de la Generalitat y sus presupuestos?', ['Ley 1/2015', 'Ley 4/2021', 'Ley 19/2013'], 0, 'La Ley 1/2015 regula la Hacienda Pública, el Sector Público Instrumental y las Subvenciones.'),
    Q('¿Qué elemento forma parte de la elaboración del presupuesto?', ['Créditos iniciales', 'Recursos de alzada', 'Registro de personal'], 0, 'El contenido y los créditos iniciales forman parte de la preparación presupuestaria.')
  ]},
  { n: 24, b: 'especial', title: 'Presupuesto de la Generalitat (II): gestión y ejecución', detail: 'Gestión presupuestaria, créditos y modificaciones, ejecución del gasto, pagos a justificar y anticipos de caja fija.', src: ['presupuesto'], qs: [
    Q('¿Para qué se utilizan los anticipos de caja fija?', ['Para atender gastos periódicos o repetitivos', 'Para aprobar leyes presupuestarias', 'Para sustituir la contabilidad pública'], 0, 'Los anticipos de caja fija permiten atender determinados gastos periódicos o repetitivos.'),
    Q('¿Qué puede ser objeto de modificaciones presupuestarias?', ['Los créditos presupuestarios', 'Las competencias constitucionales', 'Los derechos fundamentales'], 0, 'El tema incluye las modificaciones de los créditos presupuestarios.')
  ]},
  { n: 25, b: 'especial', title: 'Control interno y externo de la gestión económico-financiera', detail: 'Intervención General, función interventora, control financiero, auditoría pública y Tribunal de Cuentas.', src: ['presupuesto'], qs: [
    Q('¿Qué órgano efectúa el control interno de la gestión económico-financiera de la Generalitat?', ['Intervención General de la Generalitat', 'Tribunal Constitucional', 'Consejo de Estado'], 0, 'El programa atribuye este control interno a la Intervención General de la Generalitat.'),
    Q('¿Qué institución ejerce el control externo estatal estudiado en el tema?', ['Tribunal de Cuentas', 'Intervención General', 'Consejo General del Poder Judicial'], 0, 'El control externo incluye la función fiscalizadora del Tribunal de Cuentas.')
  ]},
  { n: 26, b: 'especial', title: 'Contabilidad del sector público de la Generalitat', detail: 'Ley 1/2015, Título VII: contabilidad del sector público de la Generalitat.', src: ['presupuesto'], qs: [
    Q('¿Qué título de la Ley 1/2015 regula la contabilidad del sector público?', ['Título V', 'Título VII', 'Título X'], 1, 'La contabilidad del sector público de la Generalitat se regula en el Título VII.'),
    Q('¿A qué ámbito se refiere el Título VII incluido en este tema?', ['Sector público de la Generalitat', 'Solo empresas privadas', 'Administración de la Unión Europea'], 0, 'El programa delimita este tema a la contabilidad del sector público de la Generalitat.')
  ]},
  { n: 27, b: 'especial', title: 'Informática básica y seguridad informática', detail: 'Hardware, software, almacenamiento, conectividad, sistemas operativos y nociones de seguridad informática.', src: ['programa'], qs: [
    Q('¿Cuál es un componente físico de un sistema informático?', ['Hardware', 'Software', 'Navegador'], 0, 'Hardware es el conjunto de componentes físicos del sistema.'),
    Q('¿Cuál es uno de los contenidos de seguridad de este tema?', ['Nociones básicas de seguridad informática', 'Tramitación de contratos', 'Recursos administrativos'], 0, 'El programa incluye nociones básicas de seguridad informática.')
  ]},
  { n: 28, b: 'especial', title: 'Windows 11: entorno y herramientas básicas', detail: 'Entorno gráfico, ventanas, iconos, menús, escritorio, Inicio, barra de tareas, Calculadora, Bloc de notas y Recortes.', src: ['programa'], qs: [
    Q('¿Qué herramienta de Windows permite capturar una zona de la pantalla?', ['Herramienta Recortes', 'Outlook', 'Excel'], 0, 'La herramienta Recortes permite realizar capturas de pantalla.'),
    Q('¿Qué elementos del entorno gráfico incluye el programa?', ['Ventanas, iconos y menús contextuales', 'Órganos colegiados y competencias', 'Créditos y modificaciones presupuestarias'], 0, 'El tema incluye el trabajo con ventanas, iconos, menús contextuales y cuadros de diálogo.')
  ]},
  { n: 29, b: 'especial', title: 'Explorador de archivos, carpetas, OneDrive y búsquedas', detail: 'Gestión de archivos y carpetas, búsqueda, carpetas locales y de red, accesos directos, Descargas y OneDrive.', src: ['programa'], qs: [
    Q('¿Qué servicio de Microsoft se estudia para almacenar y sincronizar archivos en la nube?', ['OneDrive', 'Bloc de notas', 'Calculadora'], 0, 'El tema incluye el acceso y la organización de documentos en OneDrive.'),
    Q('¿Qué carpeta del entorno se incluye expresamente en las operaciones de archivos?', ['Descargas', 'Bandeja de salida', 'Papelera de correo'], 0, 'El programa menciona la carpeta de descarga de archivos.')
  ]},
  { n: 30, b: 'especial', title: 'Outlook: correo electrónico y calendario', detail: 'Redacción, envío, respuesta y reenvío; búsquedas, reglas, libretas de direcciones, carpetas y calendario.', src: ['programa'], qs: [
    Q('¿Qué herramienta de Outlook se utiliza para organizar citas y reuniones?', ['Calendario', 'Reglas de recepción', 'Libreta de direcciones'], 0, 'El calendario permite gestionar citas y reuniones de trabajo.'),
    Q('¿Cuál es una operación básica de correo incluida en el programa?', ['Responder y reenviar mensajes', 'Modificar créditos presupuestarios', 'Delegar competencias'], 0, 'El temario incluye redactar, enviar, recibir, responder y reenviar mensajes.')
  ]},
  { n: 31, b: 'especial', title: 'Word de Microsoft 365: creación y edición de documentos', detail: 'Creación, estructuración, formato, guardado, recuperación, impresión, importación, exportación, dictado y revisión.', src: ['programa'], qs: [
    Q('¿Qué aplicación de Microsoft 365 se estudia para crear documentos de texto?', ['Word', 'Excel', 'Teams'], 0, 'Word es el procesador de textos del tema.'),
    Q('¿Cuál es una función incluida en el programa de Word?', ['Revisión de documentos', 'Gestión de créditos presupuestarios', 'Registro de órganos administrativos'], 0, 'El programa incluye la revisión de documentos.')
  ]},
  { n: 32, b: 'especial', title: 'Excel de Microsoft 365: hojas de cálculo', detail: 'Libros, hojas, celdas, configuración, datos, fórmulas, funciones, gráficos y gestión e importación de datos.', src: ['programa'], qs: [
    Q('¿Cómo se denomina la intersección de una fila y una columna en Excel?', ['Celda', 'Libro', 'Gráfico'], 0, 'Una celda es la intersección de una fila y una columna.'),
    Q('¿Qué permite realizar una fórmula en una hoja de cálculo?', ['Operaciones con datos', 'Crear órganos colegiados', 'Aprobar presupuestos'], 0, 'Las fórmulas permiten efectuar cálculos y operaciones con los datos de las celdas.')
  ]},
  { n: 33, b: 'especial', title: 'Teams de Microsoft 365: comunicación y colaboración', detail: 'Chat, llamadas, estados, equipos, canales, conversaciones, archivos, menciones y reuniones por videoconferencia.', src: ['programa'], qs: [
    Q('¿Qué estructura organiza la colaboración en Teams?', ['Equipos y canales', 'Libros y hojas', 'Carpetas y reglas de correo'], 0, 'Teams organiza el trabajo mediante equipos y canales.'),
    Q('¿Qué función permite dirigirse directamente a una persona en un canal?', ['@mención', 'Filtro avanzado', 'Combinar correspondencia'], 0, 'Las @menciones notifican a las personas a las que se menciona.')
  ]},
  { n: 34, b: 'especial', title: 'Navegadores web y navegación segura', detail: 'Pestañas, marcadores, historial, privacidad, seguridad, extensiones y detección de phishing y malware.', src: ['programa'], qs: [
    Q('¿Qué práctica ayuda a detectar una amenaza de suplantación en la web?', ['Identificar señales de phishing', 'Aceptar todos los permisos sin revisar', 'Compartir contraseñas por correo'], 0, 'El programa incluye la identificación de phishing y malware para una navegación segura.'),
    Q('¿Qué elementos del navegador se incluyen en el tema?', ['Pestañas, marcadores e historial', 'Créditos, auditorías y presupuestos', 'Órganos, competencias y delegaciones'], 0, 'El temario recoge la navegación por pestañas, los marcadores y el historial.')
  ]},
  { n: 35, b: 'especial', title: 'Herramientas de inteligencia artificial: uso y riesgos', detail: 'Uso, fiabilidad y riesgos de herramientas de IA en el puesto de trabajo; prompting básico.', src: ['programa'], qs: [
    Q('¿Qué aspecto de las herramientas de IA debe valorarse en el puesto de trabajo?', ['Fiabilidad y riesgos', 'Solo su diseño visual', 'Su capacidad para sustituir todas las decisiones'], 0, 'El programa incluye nociones sobre el uso, la fiabilidad y los riesgos.'),
    Q('¿Qué debe hacerse con un borrador creado con una herramienta de IA?', ['Revisarlo y validarlo', 'Publicarlo automáticamente', 'Considerarlo correcto sin comprobarlo'], 0, 'El uso responsable requiere revisar y validar el resultado generado.')
  ]}
];
window.oppositionConfig = {
  progressKey: 'opogva-progress-admin-gva-v1',
  exams: true,
  audios: false,
  readerLabel: 'ADMINISTRATIVO · GVA',
  examYears: ['2019', '2022', '2023', '2025'],
  examDirectory: 'OPOSICIONES/ADMIN GVA/EXAMENES',
  examQuestionDirectory: 'OPOSICIONES/ADMIN GVA/EXAMENES/JSON',
  examPrefix: 'EXAMEN_ADMGVA_',
  localTopicQuestions: true
};
