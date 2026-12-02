/* ==========================================================================
   CONTENIDO DE LA PRESENTACIÓN
   Todos los datos son FICTICIOS y demostrativos. No hay clientes reales.
   Estados de cada elemento:  confirmado | propuesto | pendiente
   ========================================================================== */
(function () {
  'use strict';

  var D = {};

  /* ---------------- Secciones (navegación) ---------------- */
  D.sections = [
    { id: 'inicio',     label: 'Visión general',        icon: 'home' },
    { id: 'flujo',      label: 'Flujo de información',  icon: 'workflow' },
    { id: 'simulador',  label: 'Simulador de casos',    icon: 'chat' },
    { id: 'estados',    label: 'Estados de la conversación', icon: 'states' },
    { id: 'seguridad',  label: 'Seguridad y control',   icon: 'shieldCheck' },
    { id: 'etapas',     label: 'Etapas del proyecto',   icon: 'timeline' },
    { id: 'glosario',   label: 'Glosario',              icon: 'book' },
    { id: 'pendientes', label: 'Pendientes y decisiones', icon: 'listCheck' }
  ];

  D.statusLabels = { confirmado: 'Confirmado', propuesto: 'Propuesto', pendiente: 'Pendiente de definir' };

  /* ---------------- Componentes principales (Inicio) ---------------- */
  D.components = [
    {
      id: 'cliente', name: 'Cliente', icon: 'user', color: 'cliente', status: 'confirmado',
      role: 'La persona que escribe desde su celular, igual que hoy. No tiene que instalar nada ni aprender nada nuevo.',
      example: 'Escribe: «Hola, no tengo Internet».',
      tech: 'Se lo reconoce inicialmente por su número de teléfono. Si hará falta una verificación de identidad adicional (por ejemplo, para datos de facturación) está pendiente de definición.'
    },
    {
      id: 'whatsapp', name: 'WhatsApp Business', icon: 'whatsapp', color: 'whatsapp', status: 'pendiente',
      statusNote: 'El canal está confirmado; la modalidad técnica no.',
      role: 'La «ventanilla» por donde entran y salen los mensajes. Es el canal que la empresa ya usa con sus clientes.',
      example: 'Recibe el mensaje del cliente y avisa al sistema.',
      tech: 'Existen distintas modalidades: la aplicación WhatsApp Business (pensada para uso manual) y WhatsApp Business Platform (API), directamente con Meta o a través de un proveedor autorizado. La automatización requiere una integración oficial; cuál se usará está pendiente.'
    },
    {
      id: 'n8n', name: 'n8n (coordinador)', icon: 'workflow', color: 'n8n', status: 'propuesto',
      role: 'El coordinador del equipo: recibe cada mensaje, decide qué paso sigue y conecta a todos los demás componentes.',
      example: 'Recibe el aviso, consulta la memoria, le pide ayuda a la IA y envía la respuesta.',
      tech: 'Herramienta de automatización por flujos (workflows). Se propone ejecutarla en contenedores Docker sobre un servidor Linux. Recibe eventos por webhook, llama al modelo de IA, consulta la base de datos y envía las respuestas por la integración de WhatsApp.'
    },
    {
      id: 'ia', name: 'Inteligencia artificial', icon: 'sparkle', color: 'ia', status: 'propuesto',
      statusNote: 'El modelo concreto está pendiente.',
      role: 'Lee el mensaje, entiende qué necesita el cliente y redacta una respuesta, siempre dentro de reglas estrictas definidas por la empresa.',
      example: 'Entiende que «no tengo Internet» es un problema técnico.',
      tech: 'Modelo de lenguaje con instrucciones de sistema, salida estructurada (intención, nivel de confianza, necesidad de derivación) y respuestas basadas únicamente en información aprobada. Proveedor, modelo y modalidad de uso: pendientes.'
    },
    {
      id: 'db', name: 'Base de datos', icon: 'database', color: 'db', status: 'propuesto',
      role: 'La memoria del sistema: recuerda en qué punto está cada conversación y guarda el registro de lo que pasó.',
      example: 'Recuerda que el cliente ya había escrito ayer por el mismo tema.',
      tech: 'Se propone una base de datos para conversaciones, mensajes, estados, derivaciones y auditoría. Motor, ubicación y políticas de conservación de datos: pendientes.'
    },
    {
      id: 'operador', name: 'Operadores humanos', icon: 'headset', color: 'operador', status: 'confirmado',
      statusNote: 'Los operadores existen; el procedimiento de derivación está pendiente.',
      role: 'Las personas del equipo que atienden los casos complejos, delicados o que necesitan una decisión humana.',
      example: 'Reciben el caso con un resumen y continúan la conversación.',
      tech: 'El mecanismo concreto (bandeja compartida, etiquetas, notificaciones o una herramienta de atención) está pendiente. Cuando un operador toma una conversación, la automatización se pausa para ese chat.'
    }
  ];

  /* ---------------- Flujo general (11 pasos + bifurcación) ---------------- */
  D.flowNodes = {
    msg:   { num: '1',  label: ['Cliente', 'escribe'], icon: 'user', color: 'cliente', x: 100,  y: 110 },
    wa:    { num: '2',  label: ['WhatsApp Business', 'recibe'], icon: 'whatsapp', color: 'whatsapp', x: 300, y: 110 },
    n8n:   { num: '3',  label: ['n8n inicia', 'el flujo'], icon: 'workflow', color: 'n8n', x: 500, y: 110 },
    ctx:   { num: '4',  label: ['Identifica cliente', 'y contexto'], icon: 'database', color: 'db', x: 700, y: 110 },
    cls:   { num: '5',  label: ['Clasifica', 'la consulta'], icon: 'tag', color: 'n8n', x: 900, y: 110 },
    ia:    { num: '6',  label: ['IA interpreta', 'y consulta'], icon: 'sparkle', color: 'ia', x: 1100, y: 110 },
    val:   { num: '7',  label: ['Validación', 'de seguridad'], icon: 'shieldCheck', color: 'control', x: 1100, y: 400 },
    dec:   { num: '8',  label: ['Decisión'], icon: 'branch', color: 'n8n', x: 900, y: 400, shape: 'diamond' },
    auto:  { num: '8A', label: ['Respuesta', 'automática'], icon: 'checkCircle', color: 'success', x: 700, y: 305 },
    human: { num: '8B', label: ['Derivación', 'a operador'], icon: 'headset', color: 'operador', x: 700, y: 495 },
    send:  { num: '9',  label: ['Envío', 'al cliente'], icon: 'send', color: 'whatsapp', x: 500, y: 400 },
    log:   { num: '10', label: ['Registro', 'y estado'], icon: 'clipboard', color: 'db', x: 300, y: 400 },
    wait:  { num: '11', label: ['Espera', 'o cierre'], icon: 'clock', color: 'n8n', x: 100, y: 400 }
  };

  D.flowEdges = [
    { from: 'msg', to: 'wa',    d: 'M180,110 H220' },
    { from: 'wa',  to: 'n8n',   d: 'M380,110 H420' },
    { from: 'n8n', to: 'ctx',   d: 'M580,110 H620' },
    { from: 'ctx', to: 'cls',   d: 'M780,110 H820' },
    { from: 'cls', to: 'ia',    d: 'M980,110 H1020' },
    { from: 'ia',  to: 'val',   d: 'M1100,156 V354' },
    { from: 'val', to: 'dec',   d: 'M1020,400 H962' },
    { from: 'dec', to: 'auto',  d: 'M900,338 V305 H780', label: 'Simple y seguro', lx: 842, ly: 293, kind: 'auto' },
    { from: 'dec', to: 'human', d: 'M900,462 V495 H780', label: 'Dudas o caso delicado', lx: 842, ly: 517, kind: 'human' },
    { from: 'auto', to: 'send', d: 'M620,305 H600 V400 H580', kind: 'auto' },
    { from: 'human', to: 'send', d: 'M620,495 H600 V400 H580', kind: 'human' },
    { from: 'send', to: 'log',  d: 'M420,400 H380' },
    { from: 'log', to: 'wait',  d: 'M220,400 H180' },
    { from: 'wait', to: 'msg',  d: 'M100,354 V156', label: 'El cliente vuelve a escribir', lx: 112, ly: 262, kind: 'loop', anchor: 'start' }
  ];

  D.flowSequences = {
    auto:  ['msg', 'wa', 'n8n', 'ctx', 'cls', 'ia', 'val', 'dec', 'auto', 'send', 'log', 'wait'],
    human: ['msg', 'wa', 'n8n', 'ctx', 'cls', 'ia', 'val', 'dec', 'human', 'send', 'log', 'wait']
  };

  D.flowSteps = {
    msg: {
      title: 'El cliente envía un mensaje por WhatsApp', status: 'confirmado',
      simple: 'Todo empieza como hoy: el cliente escribe desde su celular al WhatsApp de la empresa.',
      receives: 'Nada todavía: aquí comienza el recorrido.',
      does: 'El cliente redacta su consulta y la envía.',
      produces: 'Un mensaje nuevo en el chat de la empresa.',
      example: '«Hola, no tengo Internet.»',
      tech: 'El mensaje puede ser texto, audio, imagen o ubicación. Qué tipos se procesarán automáticamente está pendiente; se propone comenzar con mensajes de texto y derivar el resto.'
    },
    wa: {
      title: 'WhatsApp Business recibe el mensaje', status: 'pendiente',
      simple: 'WhatsApp Business recibe el mensaje y avisa al sistema que llegó algo nuevo, mediante la integración que se defina.',
      receives: 'El mensaje del cliente y su número de teléfono.',
      does: 'Le pasa el mensaje al sistema automáticamente.',
      produces: 'Un aviso automático (en lenguaje técnico, un «evento»).',
      example: 'Aviso: «Llegó un mensaje nuevo del número terminado en 0000».',
      tech: 'Con WhatsApp Business Platform (directamente con Meta o vía un proveedor autorizado) el aviso llega por webhook HTTP con los datos en formato JSON. La modalidad y el proveedor están pendientes de definición.'
    },
    n8n: {
      title: 'n8n recibe el evento y comienza la automatización', status: 'propuesto',
      simple: 'n8n, el coordinador, recibe el aviso y pone en marcha la secuencia de pasos.',
      receives: 'El aviso con el mensaje.',
      does: 'Comprueba que el aviso sea legítimo, evita procesar dos veces el mismo mensaje y arranca el flujo.',
      produces: 'Una «ficha de trabajo» con el mensaje listo para procesar.',
      example: 'Ficha: mensaje recibido, hora, número del remitente.',
      tech: 'Nodo Webhook como disparador. Validación de la firma o token del proveedor, control de duplicados por identificador de mensaje (idempotencia) y respuesta inmediata al proveedor. Ejecución propuesta en Docker sobre Linux.'
    },
    ctx: {
      title: 'El sistema identifica al cliente y recupera el contexto', status: 'propuesto',
      simple: 'Se busca quién escribe y si ya venía conversando, para no empezar de cero.',
      receives: 'El número de teléfono del remitente.',
      does: 'Busca en la memoria (base de datos) la conversación abierta y, si existe una fuente autorizada, los datos básicos del cliente.',
      produces: 'Quién es (si se lo encuentra) y qué se habló antes.',
      example: '«Cliente demo #0001 · conversación anterior: ninguna abierta.»',
      tech: 'Consulta a la base de conversaciones (propuesta) y, si se habilita, al sistema de clientes de la empresa (pendiente). Si el número no está registrado se continúa como «no identificado», con funciones limitadas y sin revelar datos.'
    },
    cls: {
      title: 'Se analiza el mensaje y se clasifica la consulta', status: 'propuesto',
      simple: 'Se determina de qué se trata: ¿una pregunta simple, un problema técnico, facturación, un reclamo?',
      receives: 'El mensaje y el contexto.',
      does: 'Le asigna una categoría, un nivel de urgencia y marca si el tema es delicado.',
      produces: 'Una etiqueta clara.',
      example: '«Problema técnico · urgencia media · no delicado.»',
      tech: 'Combina reglas simples (palabras clave, pedido explícito de hablar con una persona, horarios) con la clasificación del modelo de IA en salida estructurada (intención, confianza y sensibilidad).'
    },
    ia: {
      title: 'La IA interpreta la consulta y consulta información autorizada', status: 'propuesto',
      simple: 'La inteligencia artificial entiende la consulta y, cuando corresponde, busca la respuesta en información aprobada por la empresa.',
      receives: 'El mensaje, su categoría y el contexto.',
      does: 'Busca en fuentes autorizadas (preguntas frecuentes, planes, horarios, procedimientos) y redacta una propuesta de respuesta.',
      produces: 'Un borrador de respuesta, que todavía no se envía.',
      example: 'Borrador: «Te paso algunos pasos para revisar tu equipo…»',
      tech: 'Instrucciones de sistema con reglas, recuperación de documentos aprobados (enfoque RAG) y consultas controladas a sistemas internos solo si existen y están autorizadas. Modelo y fuentes: pendientes.'
    },
    val: {
      title: 'Se valida la respuesta antes de enviarla', status: 'propuesto',
      simple: 'Antes de enviar nada, se revisa que la respuesta sea correcta, segura y que haya información suficiente.',
      receives: 'El borrador de respuesta.',
      does: 'Controla reglas: ¿usa información aprobada?, ¿promete algo?, ¿revela datos de otros?, ¿pide datos sensibles?',
      produces: 'Aprobado o no aprobado, con el motivo.',
      example: '«Aprobado: usa la guía oficial y no promete plazos.»',
      tech: 'Validaciones deterministas (reglas, frases prohibidas, detección de datos personales) más el nivel de confianza del modelo. Ante cualquier duda, se resuelve a favor de la derivación humana.'
    },
    dec: {
      title: 'Se toma una decisión', status: 'propuesto',
      simple: 'Con todo lo anterior, el sistema elige el camino: responder solo o pasar el caso a una persona.',
      receives: 'El resultado de la validación, la categoría y la urgencia.',
      does: 'Si es simple y seguro → respuesta automática. Si falta información, hay dudas o es delicado → operador.',
      produces: 'Uno de los dos caminos.',
      example: '«Camino elegido: derivación a operador.»',
      tech: 'Nodo condicional (IF / Switch) en n8n con criterios explícitos, documentados y auditables.'
    },
    auto: {
      title: 'Camino A: respuesta automática', status: 'propuesto',
      simple: 'La consulta es sencilla y segura: el sistema prepara la respuesta final.',
      receives: 'El borrador aprobado.',
      does: 'Le da un formato amable y siempre ofrece la opción de hablar con una persona.',
      produces: 'El mensaje final listo para enviar.',
      example: '«Nuestro horario de atención es… ¿Te ayudo con algo más?»',
      tech: 'Plantillas de cierre, límite de longitud e identificación como «asistente virtual».'
    },
    human: {
      title: 'Camino B: derivación a un operador', status: 'pendiente',
      simple: 'El caso pasa a una persona. El sistema le deja un resumen para que el cliente no tenga que repetir todo.',
      receives: 'El motivo de la derivación y el contexto.',
      does: 'Avisa al equipo, marca la prioridad y pausa las respuestas automáticas en esa conversación.',
      produces: 'Un caso en espera de operador y un aviso amable para el cliente.',
      example: '«Te comunico con una persona del equipo. Ya le pasé tu consulta.»',
      tech: 'Mecanismo de derivación pendiente (etiqueta, bandeja, notificación o herramienta de atención). Incluye resumen generado, prioridad y bloqueo de la automatización para ese chat.'
    },
    send: {
      title: 'Se envía la respuesta al cliente', status: 'propuesto',
      simple: 'La respuesta, o el aviso de que lo atenderá una persona, llega al WhatsApp del cliente.',
      receives: 'El mensaje final.',
      does: 'n8n lo envía a través de WhatsApp Business.',
      produces: 'El cliente ve la respuesta en su chat.',
      example: 'Mensaje entregado en el chat del cliente.',
      tech: 'Llamada a la API de envío del proveedor, con reintentos ante fallas. Las reglas de WhatsApp (por ejemplo, la ventana de 24 h y las plantillas aprobadas) se confirmarán según la modalidad elegida.'
    },
    log: {
      title: 'Se actualiza el estado y se registra la interacción', status: 'propuesto',
      simple: 'Se anota lo que pasó y se actualiza en qué punto está la conversación.',
      receives: 'Todo lo ocurrido en el recorrido.',
      does: 'Guarda el mensaje, la respuesta, la decisión tomada y el nuevo estado.',
      produces: 'Un historial que permite revisar y mejorar el servicio.',
      example: '«Estado: Esperando al cliente · Decisión: automática.»',
      tech: 'Registro de auditoría con fecha y hora, categoría, motivo de derivación y versión de las reglas. Tiempo de conservación y anonimización: pendientes de la política de privacidad.'
    },
    wait: {
      title: 'Se espera una nueva respuesta o se marca como resuelta', status: 'propuesto',
      simple: 'El sistema queda atento a lo que responda el cliente, o marca la conversación como resuelta cuando corresponde.',
      receives: 'El estado actualizado.',
      does: 'Espera el próximo mensaje. Si el cliente confirma que está resuelto, o pasa un tiempo sin respuesta, la marca como resuelta.',
      produces: 'Conversación en espera, resuelta o cerrada.',
      example: '«Esperando respuesta del cliente.»',
      tech: 'Temporizadores de inactividad (duración a definir). Si el cliente vuelve a escribir, el ciclo vuelve a empezar usando el contexto guardado.'
    }
  };

  /* ---------------- Simulador ---------------- */
  D.simNodes = [
    { id: 'canal', label: 'WhatsApp Business', sub: 'Recepción y envío', icon: 'whatsapp', color: 'whatsapp' },
    { id: 'n8n',   label: 'n8n · coordinador', sub: 'Organiza los pasos', icon: 'workflow', color: 'n8n' },
    { id: 'ctx',   label: 'Identificación y contexto', sub: 'Memoria del sistema', icon: 'database', color: 'db' },
    { id: 'cls',   label: 'Clasificación', sub: '¿De qué se trata?', icon: 'tag', color: 'n8n' },
    { id: 'ia',    label: 'IA + fuentes autorizadas', sub: 'Interpreta y busca', icon: 'sparkle', color: 'ia' },
    { id: 'val',   label: 'Validación de seguridad', sub: 'Revisa antes de enviar', icon: 'shieldCheck', color: 'control' },
    { id: 'dec',   label: 'Decisión', sub: '¿Automático o persona?', icon: 'branch', color: 'n8n' },
    { id: 'auto',  label: 'Respuesta automática', icon: 'checkCircle', color: 'success', half: true },
    { id: 'human', label: 'Operador humano', icon: 'headset', color: 'operador', half: true },
    { id: 'log',   label: 'Registro y estado', sub: 'Se guarda lo ocurrido', icon: 'clipboard', color: 'db' }
  ];

  var CLIENTE_DEMO = 'Cliente demo #0001 (ficticio)';

  D.scenarios = [
    /* ---------- A ---------- */
    {
      id: 'A', title: 'Consulta sencilla', icon: 'info', tone: 'auto',
      firstMessage: 'Hola, quería consultar información sobre mi servicio.',
      summary: 'El sistema puede responder solo, porque la información está en una fuente autorizada.',
      outcome: 'Respuesta automática',
      steps: [
        { node: 'canal', state: 'RECIBIDO', msg: { who: 'client', text: 'Hola, quería consultar información sobre mi servicio.' },
          title: 'Llega el mensaje', text: 'El cliente escribe y WhatsApp Business recibe el mensaje. Inmediatamente avisa al sistema.',
          tech: 'Evento entrante (webhook) con el texto, el número y un identificador único del mensaje.' },
        { node: 'n8n', state: 'RECIBIDO',
          title: 'n8n inicia la automatización', text: 'El coordinador recibe el aviso, confirma que no es un mensaje repetido y arranca la secuencia de pasos.',
          tech: 'Webhook → verificación de firma → control de duplicados → inicio del workflow.' },
        { node: 'ctx', state: 'IDENTIFICANDO_CLIENTE',
          title: 'Identifica al cliente', text: 'Busca el número en la memoria del sistema. Encuentra un cliente de prueba y ninguna conversación abierta.',
          facts: [['Cliente', CLIENTE_DEMO], ['Plan', 'Plan Hogar 100 Mb (ejemplo)'], ['Conversación previa', 'Ninguna abierta']],
          tech: 'Consulta a la base de conversaciones y, si existiera, al sistema de clientes (fuente pendiente de definir).' },
        { node: 'cls', state: 'CLASIFICANDO_CONSULTA',
          title: 'Clasifica la consulta', text: 'El mensaje pide información general del servicio. No es un problema ni un reclamo.',
          ia: { intent: 'Información del servicio', urgency: 'Baja', sensitive: 'No', confidence: 'Alta' },
          tech: 'Salida estructurada del modelo: intención, urgencia, sensibilidad y confianza.' },
        { node: 'ia', state: 'ATENCION_AUTOMATICA',
          title: 'La IA busca información autorizada', text: 'Consulta solamente fuentes aprobadas. En esta demostración suponemos que existe una ficha del servicio disponible.',
          sources: [['Ficha del servicio (simulada)', 'ok'], ['Preguntas frecuentes aprobadas', 'ok']],
          note: 'Supuesto de la demostración: que exista una fuente autorizada con los datos del plan todavía está pendiente de confirmar.',
          tech: 'Recuperación de información (RAG) y consulta controlada de solo lectura. El modelo no puede usar datos fuera de estas fuentes.' },
        { node: 'val', state: 'ATENCION_AUTOMATICA',
          title: 'Valida la respuesta', text: 'Antes de enviar, se revisa el borrador contra las reglas de seguridad.',
          checks: [['Usa información aprobada', 'ok'], ['No revela datos de otros clientes', 'ok'], ['No promete nada que no pueda cumplir', 'ok'], ['No pide datos sensibles', 'ok'], ['El número coincide con el titular registrado', 'ok']],
          tech: 'Validación determinista + umbral de confianza. Todas las reglas aprobadas.' },
        { node: 'dec', state: 'ATENCION_AUTOMATICA', decision: { type: 'auto', text: 'Consulta simple, segura y con información suficiente → respuesta automática.' },
          title: 'Decide el camino', text: 'Todas las condiciones se cumplen: el sistema puede responder solo.',
          tech: 'Nodo condicional: intención permitida + validación aprobada + confianza alta.' },
        { node: 'auto', state: 'ESPERANDO_CLIENTE',
          msg: { who: 'bot', text: '¡Hola! Soy el asistente virtual. Según nuestros registros tenés el Plan Hogar 100 Mb (dato de ejemplo) y el servicio figura activo.\n\n¿Querés saber algo más? Si preferís, también podés pedir hablar con una persona.' },
          title: 'Responde automáticamente', text: 'Envía la respuesta y siempre deja abierta la opción de hablar con una persona. Ahora espera al cliente.',
          tech: 'Envío por la API del proveedor. Estado → ESPERANDO_CLIENTE.' },
        { node: 'canal', state: 'RECIBIDO', msg: { who: 'client', text: 'No, era eso nomás. ¡Gracias!' },
          title: 'El cliente vuelve a escribir', text: 'Como la conversación estaba en espera, el nuevo mensaje se procesa con el contexto anterior.',
          tech: 'Mismo flujo, recuperando la conversación abierta desde la base de datos.' },
        { node: 'cls', state: 'CLASIFICANDO_CONSULTA', ia: { intent: 'Agradecimiento / cierre', urgency: 'Baja', sensitive: 'No', confidence: 'Alta' },
          title: 'Detecta un cierre', text: 'El sistema entiende que la consulta quedó resuelta.',
          tech: 'Intención de cierre detectada.' },
        { node: 'auto', state: 'RESUELTO', msg: { who: 'bot', text: '¡De nada! Que tengas un buen día. Si necesitás algo más, escribinos por acá.' },
          title: 'Marca la consulta como resuelta', text: 'Responde con un saludo y marca la conversación como resuelta.',
          tech: 'Estado → RESUELTO.' },
        { node: 'log', state: 'CERRADO',
          title: 'Registra y cierra', text: 'Se guarda el historial completo y la conversación se cierra. Si el cliente vuelve a escribir mañana, se abrirá una conversación nueva.',
          facts: [['Resultado', 'Resuelto automáticamente'], ['Derivación', 'No fue necesaria']],
          tech: 'Registro de auditoría. Estado → CERRADO.' }
      ]
    },

    /* ---------- B ---------- */
    {
      id: 'B', title: 'Problema técnico', icon: 'wifiOff', tone: 'human',
      firstMessage: 'Hola, no tengo Internet.',
      summary: 'El sistema orienta con pasos básicos, pero no inventa un diagnóstico: deriva a un operador.',
      outcome: 'Derivación a operador',
      steps: [
        { node: 'canal', state: 'RECIBIDO', msg: { who: 'client', text: 'Hola, no tengo Internet.' },
          title: 'Llega el mensaje', text: 'WhatsApp Business recibe el mensaje y avisa al sistema.',
          tech: 'Evento entrante (webhook).' },
        { node: 'n8n', state: 'RECIBIDO', title: 'n8n inicia la automatización', text: 'El coordinador arranca la secuencia de pasos.',
          tech: 'Inicio del workflow.' },
        { node: 'ctx', state: 'IDENTIFICANDO_CLIENTE', title: 'Identifica al cliente', text: 'Encuentra al cliente de prueba. No hay conversaciones abiertas.',
          facts: [['Cliente', CLIENTE_DEMO], ['Conversación previa', 'Ninguna abierta']],
          tech: 'Consulta a la base de conversaciones.' },
        { node: 'cls', state: 'CLASIFICANDO_CONSULTA', title: 'Clasifica la consulta', text: 'Se trata de un problema técnico: el cliente se quedó sin servicio.',
          ia: { intent: 'Problema técnico · sin conexión', urgency: 'Media', sensitive: 'No', confidence: 'Alta' },
          tech: 'Intención detectada por el modelo y confirmada por palabras clave («no tengo Internet»).' },
        { node: 'ia', state: 'ATENCION_AUTOMATICA', title: 'Recopila información necesaria', text: 'Antes de decidir, la IA usa la guía básica aprobada para pedir datos simples al cliente. No pide contraseñas ni datos sensibles.',
          sources: [['Guía básica de verificación (aprobada)', 'ok']],
          tech: 'Preguntas tomadas de un procedimiento aprobado, no generadas libremente.' },
        { node: 'val', state: 'ATENCION_AUTOMATICA', title: 'Valida las preguntas', text: 'Las preguntas son seguras y provienen de la guía oficial.',
          checks: [['Usa información aprobada', 'ok'], ['No pide datos sensibles', 'ok'], ['No promete una solución', 'ok']],
          tech: 'Validación aprobada.' },
        { node: 'auto', state: 'ESPERANDO_CLIENTE',
          msg: { who: 'bot', text: 'Lamento el inconveniente. Para ayudarte mejor, ¿podrías decirme:\n1. ¿El equipo (router) tiene luces encendidas?\n2. ¿Probaste apagarlo y encenderlo?' },
          title: 'Pide información al cliente', text: 'El sistema envía las preguntas y queda esperando la respuesta.',
          tech: 'Estado → ESPERANDO_CLIENTE.' },
        { node: 'canal', state: 'RECIBIDO', msg: { who: 'client', text: 'Sí, ya lo reinicié y sigue igual. Tiene una luz roja prendida.' },
          title: 'El cliente responde', text: 'El nuevo mensaje entra al sistema junto con el contexto de la conversación.',
          tech: 'Se recupera la conversación abierta.' },
        { node: 'ia', state: 'ATENCION_AUTOMATICA', title: 'Busca cómo comprobar el servicio', text: 'Para dar un diagnóstico haría falta consultar el estado de la red o del equipo. Esa fuente no existe en la arquitectura actual.',
          sources: [['Guía básica de verificación (aprobada)', 'ok'], ['Estado de la red / equipo del cliente', 'missing']],
          note: 'La fuente para comprobar el estado del servicio está pendiente de definición.',
          tech: 'Sin herramienta de diagnóstico disponible: el modelo no tiene cómo verificar.' },
        { node: 'val', state: 'ATENCION_AUTOMATICA', title: 'Valida: falta información', text: 'Responder con un diagnóstico sería inventar. La regla es clara: sin información suficiente, no se responde por cuenta propia.',
          checks: [['Hay información suficiente para diagnosticar', 'fail'], ['Evita inventar un diagnóstico', 'ok'], ['No promete una solución', 'ok']],
          tech: 'Regla de información insuficiente → derivación.' },
        { node: 'dec', state: 'DERIVADO_A_OPERADOR', decision: { type: 'human', text: 'No hay forma autorizada de comprobar el servicio → se deriva a un operador técnico.' },
          title: 'Decide derivar', text: 'El caso pasa a una persona del área técnica.',
          tech: 'Estado → DERIVADO_A_OPERADOR. Automatización pausada para este chat.' },
        { node: 'human', state: 'DERIVADO_A_OPERADOR',
          msg: { who: 'bot', text: 'Gracias por la información. Para revisar tu conexión te voy a comunicar con una persona del equipo técnico. Ya le pasé lo que me contaste, así no tenés que repetirlo.' },
          handoff: [['Motivo', 'Sin conexión, persiste tras reiniciar'], ['Dato aportado', 'Luz roja encendida en el equipo'], ['Prioridad', 'Media'], ['Pasos ya realizados', 'Reinicio del equipo']],
          title: 'Avisa al cliente y prepara el resumen', text: 'El operador recibe un resumen del caso. El cliente sabe qué va a pasar.',
          tech: 'Resumen generado para el operador. Mecanismo de aviso al equipo: pendiente.' },
        { node: 'human', state: 'EN_ATENCION_HUMANA',
          msg: { who: 'op', text: 'Hola, soy Martín del área técnica (operador ficticio). Ya vi tu caso, lo estoy revisando.' },
          title: 'Un operador toma la conversación', text: 'Desde este momento responde una persona. El sistema deja de responder automáticamente en este chat.',
          tech: 'Estado → EN_ATENCION_HUMANA. La IA no interviene mientras el operador tenga el control.' },
        { node: 'log', state: 'EN_ATENCION_HUMANA', title: 'Registra la interacción', text: 'Queda registrado qué se preguntó, por qué se derivó y quién tomó el caso.',
          facts: [['Resultado', 'Derivado a operador'], ['Motivo', 'Sin fuente para verificar el servicio']],
          tech: 'Registro de auditoría con motivo de derivación.' }
      ]
    },

    /* ---------- C ---------- */
    {
      id: 'C', title: 'Problema de facturación', icon: 'receipt', tone: 'human',
      firstMessage: 'Me aparece una deuda, pero ya pagué.',
      summary: 'Es un tema sensible: la IA nunca confirma ni niega un pago sin poder verificarlo.',
      outcome: 'Derivación a administración',
      steps: [
        { node: 'canal', state: 'RECIBIDO', msg: { who: 'client', text: 'Me aparece una deuda, pero ya pagué.' },
          title: 'Llega el mensaje', text: 'WhatsApp Business recibe el mensaje y avisa al sistema.', tech: 'Evento entrante (webhook).' },
        { node: 'n8n', state: 'RECIBIDO', title: 'n8n inicia la automatización', text: 'El coordinador arranca la secuencia de pasos.', tech: 'Inicio del workflow.' },
        { node: 'ctx', state: 'IDENTIFICANDO_CLIENTE', title: 'Identifica al cliente', text: 'Encuentra al cliente de prueba.',
          facts: [['Cliente', CLIENTE_DEMO], ['Conversación previa', 'Ninguna abierta']], tech: 'Consulta a la base de conversaciones.' },
        { node: 'cls', state: 'CLASIFICANDO_CONSULTA', title: 'Clasifica la consulta', text: 'Es un tema de facturación y además es sensible: involucra dinero y una posible diferencia entre lo que dice el cliente y lo que figura.',
          ia: { intent: 'Facturación · posible pago no registrado', urgency: 'Media', sensitive: 'Sí', confidence: 'Alta' },
          tech: 'Categoría sensible: activa reglas reforzadas.' },
        { node: 'ia', state: 'ATENCION_AUTOMATICA', title: 'Busca una forma autorizada de verificar', text: 'Para responder habría que consultar los pagos del cliente. No existe un mecanismo autorizado para hacerlo.',
          sources: [['Sistema de facturación y pagos', 'missing'], ['Información general de medios de pago', 'ok']],
          note: 'La integración con el sistema de facturación está pendiente de definición.',
          tech: 'Sin herramienta de consulta de pagos habilitada.' },
        { node: 'val', state: 'ATENCION_AUTOMATICA', title: 'Valida las reglas', text: 'La IA no puede afirmar que el pago fue recibido, ni tampoco decir que hay una deuda. Sería información no verificada.',
          checks: [['Puede verificar el pago', 'fail'], ['Evita confirmar o negar el pago', 'ok'], ['Tema sensible: requiere persona', 'warn']],
          tech: 'Regla explícita: nunca confirmar pagos sin verificación.' },
        { node: 'dec', state: 'DERIVADO_A_OPERADOR', decision: { type: 'human', text: 'Consulta sensible sin mecanismo de verificación → se deriva a administración.' },
          title: 'Decide derivar', text: 'El caso pasa al área administrativa.', tech: 'Estado → DERIVADO_A_OPERADOR.' },
        { node: 'human', state: 'DERIVADO_A_OPERADOR',
          msg: { who: 'bot', text: 'Entiendo, gracias por avisarnos. Desde este chat no puedo verificar pagos, así que te comunico con el área de administración para que lo revisen.\n\nSi tenés el comprobante a mano, tenelo listo por si te lo piden.' },
          handoff: [['Motivo', 'Cliente informa pago no reflejado'], ['Sensibilidad', 'Alta (facturación)'], ['Prioridad', 'Media'], ['Importante', 'No se confirmó ni negó el pago']],
          title: 'Avisa al cliente', text: 'El mensaje es honesto: explica por qué deriva y no pide datos de tarjetas ni contraseñas.',
          tech: 'Resumen para el operador. No se solicitan datos sensibles por chat.' },
        { node: 'human', state: 'EN_ATENCION_HUMANA',
          msg: { who: 'op', text: 'Hola, soy Carla de Administración (operadora ficticia). ¿Me podrías enviar el comprobante así lo verifico?' },
          title: 'Un operador toma la conversación', text: 'La persona del área continúa la gestión. La automatización queda en pausa.',
          tech: 'Estado → EN_ATENCION_HUMANA.' },
        { node: 'log', state: 'EN_ATENCION_HUMANA', title: 'Registra la interacción', text: 'Queda constancia de que el sistema no hizo afirmaciones sobre el pago.',
          facts: [['Resultado', 'Derivado a administración'], ['Motivo', 'Tema sensible sin verificación disponible']],
          tech: 'Registro de auditoría.' }
      ]
    },

    /* ---------- D ---------- */
    {
      id: 'D', title: 'Reclamo', icon: 'megaphone', tone: 'priority',
      firstMessage: 'Hace tres días que tengo problemas con Internet y nadie me soluciona nada.',
      summary: 'Se detecta malestar y un problema persistente: atención humana prioritaria.',
      outcome: 'Derivación prioritaria',
      steps: [
        { node: 'canal', state: 'RECIBIDO', msg: { who: 'client', text: 'Hace tres días que tengo problemas con Internet y nadie me soluciona nada.' },
          title: 'Llega el mensaje', text: 'WhatsApp Business recibe el mensaje y avisa al sistema.', tech: 'Evento entrante (webhook).' },
        { node: 'n8n', state: 'RECIBIDO', title: 'n8n inicia la automatización', text: 'El coordinador arranca la secuencia de pasos.', tech: 'Inicio del workflow.' },
        { node: 'ctx', state: 'IDENTIFICANDO_CLIENTE', title: 'Identifica al cliente y su historial', text: 'Encuentra al cliente y una conversación anterior sobre el mismo tema.',
          facts: [['Cliente', CLIENTE_DEMO], ['Historial (ficticio)', 'Consulta por conexión hace 2 días'], ['Estado anterior', 'Derivada a operador']],
          tech: 'El historial reciente se adjunta al contexto.' },
        { node: 'cls', state: 'CLASIFICANDO_CONSULTA', title: 'Clasifica: reclamo', text: 'Detecta señales claras: un problema que se repite («hace tres días») y malestar («nadie me soluciona nada»).',
          ia: { intent: 'Reclamo · problema técnico persistente', urgency: 'Alta', sensitive: 'Sí', confidence: 'Alta' },
          tech: 'Detección de reclamo y tono negativo + historial previo → prioridad alta.' },
        { node: 'val', state: 'CLASIFICANDO_CONSULTA', title: 'Aplica las reglas de reclamos', text: 'Los reclamos delicados no se resuelven automáticamente. La IA tampoco debe prometer plazos.',
          checks: [['Reclamo delicado: puede resolverlo la IA', 'fail'], ['Evita prometer plazos o soluciones', 'ok'], ['Responde con empatía', 'ok']],
          tech: 'Regla: reclamo → derivación directa, sin intentar resolver.' },
        { node: 'dec', state: 'DERIVADO_A_OPERADOR', decision: { type: 'priority', text: 'Reclamo con problema persistente → atención humana PRIORITARIA.' },
          title: 'Decide derivar con prioridad', text: 'El caso pasa a una persona y se marca como prioritario.', tech: 'Estado → DERIVADO_A_OPERADOR (prioridad alta).' },
        { node: 'human', state: 'DERIVADO_A_OPERADOR',
          msg: { who: 'bot', text: 'Lamento mucho la situación y entiendo tu malestar. Marqué tu caso como prioritario y ya lo derivé a una persona del equipo, que va a revisarlo con el historial de tu conexión. Te van a responder por este mismo chat.' },
          handoff: [['Motivo', 'Reclamo: 3 días con problemas de conexión'], ['Prioridad', 'ALTA'], ['Historial', 'Consulta previa hace 2 días (ficticio)'], ['Tono', 'Cliente molesto']],
          title: 'Responde con empatía y deriva', text: 'No promete plazos ni soluciones: informa lo que efectivamente va a suceder.',
          tech: 'Mensaje de contención aprobado + aviso prioritario al equipo (mecanismo pendiente).' },
        { node: 'human', state: 'EN_ATENCION_HUMANA',
          msg: { who: 'op', text: 'Hola, soy Lucía, supervisora de soporte (personaje ficticio). Te pido disculpas por la demora; ya estoy revisando tu caso.' },
          title: 'Atención humana prioritaria', text: 'Una persona toma el caso. El sistema no interviene más en esta conversación.',
          tech: 'Estado → EN_ATENCION_HUMANA.' },
        { node: 'log', state: 'EN_ATENCION_HUMANA', title: 'Registra la interacción', text: 'El reclamo queda registrado con su prioridad para poder hacer seguimiento.',
          facts: [['Resultado', 'Derivación prioritaria'], ['Motivo', 'Reclamo con problema persistente']],
          tech: 'Registro de auditoría.' }
      ]
    },

    /* ---------- E ---------- */
    {
      id: 'E', title: 'Consulta ambigua', icon: 'question', tone: 'clarify',
      firstMessage: 'Necesito ayuda.',
      summary: 'Antes de responder, el sistema pide una aclaración. No adivina.',
      outcome: 'Pedido de aclaración',
      steps: [
        { node: 'canal', state: 'RECIBIDO', msg: { who: 'client', text: 'Necesito ayuda.' },
          title: 'Llega el mensaje', text: 'WhatsApp Business recibe el mensaje y avisa al sistema.', tech: 'Evento entrante (webhook).' },
        { node: 'n8n', state: 'RECIBIDO', title: 'n8n inicia la automatización', text: 'El coordinador arranca la secuencia de pasos.', tech: 'Inicio del workflow.' },
        { node: 'ctx', state: 'IDENTIFICANDO_CLIENTE', title: 'Identifica al cliente', text: 'Encuentra al cliente. No hay conversación previa que dé pistas.',
          facts: [['Cliente', CLIENTE_DEMO], ['Conversación previa', 'Ninguna abierta']], tech: 'Consulta a la base de conversaciones.' },
        { node: 'cls', state: 'CLASIFICANDO_CONSULTA', title: 'Intenta clasificar', text: 'El mensaje no dice sobre qué necesita ayuda. Podría ser técnico, de facturación o cualquier otra cosa.',
          ia: { intent: 'Indeterminada', urgency: 'Desconocida', sensitive: 'Desconocido', confidence: 'Baja' },
          tech: 'Confianza por debajo del umbral → no se intenta responder.' },
        { node: 'ia', state: 'ATENCION_AUTOMATICA', title: 'Decide no adivinar', text: 'Responder algo al azar podría confundir al cliente. Lo correcto es preguntar.',
          tech: 'Estrategia de aclaración con opciones predefinidas.' },
        { node: 'dec', state: 'ATENCION_AUTOMATICA', decision: { type: 'clarify', text: 'Falta información para entender la consulta → se pide una aclaración.' },
          title: 'Decide pedir aclaración', text: 'Ni responde ni deriva todavía: primero pregunta.', tech: 'Rama de aclaración.' },
        { node: 'auto', state: 'ESPERANDO_CLIENTE',
          msg: { who: 'bot', text: '¡Hola! Con gusto te ayudo. ¿Me contás sobre qué es tu consulta?\n1. Problemas con la conexión\n2. Facturación o pagos\n3. Información de tu plan\n4. Hablar con una persona' },
          title: 'Pide una aclaración', text: 'Ofrece opciones claras, incluida la de hablar con una persona.', tech: 'Estado → ESPERANDO_CLIENTE.' },
        { node: 'canal', state: 'RECIBIDO', msg: { who: 'client', text: 'Es por la factura de este mes.' },
          title: 'El cliente aclara', text: 'El nuevo mensaje entra con el contexto de la pregunta anterior.', tech: 'Se recupera la conversación abierta.' },
        { node: 'cls', state: 'CLASIFICANDO_CONSULTA', title: 'Ahora sí puede clasificar', text: 'Con la aclaración, la consulta es de facturación. Todavía no se sabe qué necesita exactamente.',
          ia: { intent: 'Facturación · consulta general', urgency: 'Baja', sensitive: 'Posiblemente', confidence: 'Media' },
          tech: 'Reclasificación con contexto.' },
        { node: 'auto', state: 'ESPERANDO_CLIENTE',
          msg: { who: 'bot', text: 'Perfecto. ¿Tu consulta es sobre el importe, la fecha de vencimiento o los medios de pago?' },
          title: 'Afina la consulta', text: 'Hace una pregunta más para saber exactamente qué necesita. Si fuera un tema sensible, seguiría el camino del escenario C.',
          tech: 'Estado → ESPERANDO_CLIENTE. Si tras varios intentos (cantidad a definir) no se aclara, se deriva a una persona.' },
        { node: 'log', state: 'ESPERANDO_CLIENTE', title: 'Registra la interacción', text: 'Se guarda la conversación y su estado para continuar cuando el cliente responda.',
          facts: [['Resultado', 'Aclaración en curso'], ['Derivación', 'Aún no necesaria']],
          tech: 'Registro de auditoría.' }
      ]
    }
  ];

  /* ---------------- Máquina de estados ---------------- */
  D.states = {
    RECIBIDO: {
      label: 'Recibido', icon: 'inbox', color: 'whatsapp', x: 120, y: 110,
      meaning: 'Llegó un mensaje nuevo del cliente.',
      enters: 'Cada vez que el cliente escribe: al iniciar una conversación nueva, o cuando responde mientras el sistema lo estaba esperando.',
      errors: 'Si el mensaje no se puede leer (por ejemplo, un formato no admitido), se le pide al cliente que lo envíe como texto o se deriva.'
    },
    IDENTIFICANDO_CLIENTE: {
      label: 'Identificando cliente', icon: 'search', color: 'db', x: 360, y: 110,
      meaning: 'El sistema intenta saber quién escribe y si había una conversación previa.',
      enters: 'Inmediatamente después de recibir el mensaje.',
      errors: 'Si el número no está registrado, se continúa como «no identificado», sin revelar datos de ninguna cuenta. Si la base de datos no responde, se deriva.'
    },
    CLASIFICANDO_CONSULTA: {
      label: 'Clasificando consulta', icon: 'tag', color: 'n8n', x: 600, y: 110,
      meaning: 'Se analiza el motivo del mensaje: tipo de consulta, urgencia y sensibilidad.',
      enters: 'Cuando ya se sabe quién escribe (o que no se lo pudo identificar).',
      errors: 'Si no se entiende el motivo, se pide una aclaración. Si se detecta un reclamo o un tema delicado, se deriva.'
    },
    ATENCION_AUTOMATICA: {
      label: 'Atención automática', icon: 'sparkle', color: 'ia', x: 840, y: 110,
      meaning: 'El sistema está gestionando la consulta: busca información, arma la respuesta y la valida.',
      enters: 'Cuando la consulta es clara, no es delicada y se puede responder con información autorizada (o hace falta pedir un dato).',
      errors: 'Si falta información, hay incertidumbre o ocurre un error técnico, la conversación se deriva a un operador.'
    },
    ESPERANDO_CLIENTE: {
      label: 'Esperando cliente', icon: 'clock', color: 'cliente', x: 1080, y: 110,
      meaning: 'Se respondió o se pidió un dato, y ahora se espera que el cliente conteste.',
      enters: 'Después de enviar una respuesta automática o un pedido de aclaración.',
      errors: 'Si el cliente no responde durante un tiempo (a definir), la conversación puede marcarse como resuelta.'
    },
    DERIVADO_A_OPERADOR: {
      label: 'Derivado a operador', icon: 'flag', color: 'warn', x: 600, y: 300,
      meaning: 'La conversación necesita intervención humana y está esperando que un operador la tome.',
      enters: 'Ante casos delicados, reclamos, falta de información, incertidumbre, errores técnicos o cuando el cliente pide hablar con una persona.',
      errors: 'Si no hay operadores disponibles (por ejemplo, fuera de horario), se informa al cliente cuándo será atendido. El procedimiento está pendiente.'
    },
    EN_ATENCION_HUMANA: {
      label: 'En atención humana', icon: 'headset', color: 'operador', x: 840, y: 300,
      meaning: 'Un operador está atendiendo. La IA no responde en esta conversación.',
      enters: 'Cuando un operador toma la conversación derivada.',
      errors: 'Si el cliente escribe, el mensaje va directo al operador: el sistema solo lo registra.'
    },
    RESUELTO: {
      label: 'Resuelto', icon: 'checkCircle', color: 'success', x: 1080, y: 300,
      meaning: 'La consulta o el problema fue solucionado.',
      enters: 'Cuando el cliente confirma que está resuelto, el operador lo marca así, o vence el tiempo de espera (a definir).',
      errors: 'Si el cliente vuelve a escribir antes del cierre, la conversación se reabre.'
    },
    CERRADO: {
      label: 'Cerrado', icon: 'archive', color: 'slate', x: 1080, y: 480,
      meaning: 'La conversación finalizó y quedó archivada en el registro.',
      enters: 'Después de que la conversación fue resuelta.',
      errors: 'Si el cliente escribe de nuevo, se abre una conversación nueva (el historial anterior queda disponible como contexto).'
    }
  };

  D.transitions = [
    { id: 't1',  from: 'RECIBIDO', to: 'IDENTIFICANDO_CLIENTE', d: 'M215,110 H265', cond: 'Siempre que llega un mensaje.' },
    { id: 't2',  from: 'IDENTIFICANDO_CLIENTE', to: 'CLASIFICANDO_CONSULTA', d: 'M455,110 H505', cond: 'Se identificó al cliente, o se continúa como «no identificado».' },
    { id: 't3',  from: 'CLASIFICANDO_CONSULTA', to: 'ATENCION_AUTOMATICA', d: 'M695,110 H745', cond: 'La consulta es clara y simple, o solo hace falta pedir una aclaración.' },
    { id: 't4',  from: 'ATENCION_AUTOMATICA', to: 'ESPERANDO_CLIENTE', d: 'M935,110 H985', cond: 'Se envió una respuesta validada o un pedido de dato.' },
    { id: 't5',  from: 'ESPERANDO_CLIENTE', to: 'RECIBIDO', d: 'M1080,78 C1080,18 120,18 120,78', cond: 'El cliente vuelve a escribir: se procesa de nuevo, usando el contexto guardado.', lx: 600, ly: 36 },
    { id: 't6',  from: 'CLASIFICANDO_CONSULTA', to: 'DERIVADO_A_OPERADOR', d: 'M600,142 V268', cond: 'Reclamo, tema delicado o pedido explícito de hablar con una persona.', lx: 608, ly: 210, anchor: 'start' },
    { id: 't7',  from: 'ATENCION_AUTOMATICA', to: 'DERIVADO_A_OPERADOR', d: 'M800,142 L650,268', cond: 'Falta información, hay incertidumbre o la validación no aprueba la respuesta.' },
    { id: 't8',  from: 'IDENTIFICANDO_CLIENTE', to: 'DERIVADO_A_OPERADOR', d: 'M360,142 V300 H505', cond: 'Error técnico que impide continuar de forma segura.', lx: 368, ly: 228, anchor: 'start' },
    { id: 't9',  from: 'DERIVADO_A_OPERADOR', to: 'EN_ATENCION_HUMANA', d: 'M695,300 H745', cond: 'Un operador toma la conversación.' },
    { id: 't10', from: 'EN_ATENCION_HUMANA', to: 'RESUELTO', d: 'M935,300 H985', cond: 'El operador da por resuelto el caso.' },
    { id: 't11', from: 'ESPERANDO_CLIENTE', to: 'RESUELTO', d: 'M1080,142 V268', cond: 'El cliente confirma que está resuelto, o vence el tiempo de espera (a definir).', lx: 1088, ly: 210, anchor: 'start' },
    { id: 't12', from: 'RESUELTO', to: 'CERRADO', d: 'M1080,332 V448', cond: 'Se cierra la conversación y se archiva el registro.' },
    { id: 't13', from: 'CERRADO', to: 'RECIBIDO', d: 'M985,480 H120 V142', cond: 'Un nuevo mensaje abre una conversación nueva.', lx: 520, ly: 470 }
  ];

  D.statePaths = [
    { id: 'simple', label: 'Consulta simple', path: ['RECIBIDO', 'IDENTIFICANDO_CLIENTE', 'CLASIFICANDO_CONSULTA', 'ATENCION_AUTOMATICA', 'ESPERANDO_CLIENTE', 'RESUELTO', 'CERRADO'] },
    { id: 'derivacion', label: 'Con derivación', path: ['RECIBIDO', 'IDENTIFICANDO_CLIENTE', 'CLASIFICANDO_CONSULTA', 'DERIVADO_A_OPERADOR', 'EN_ATENCION_HUMANA', 'RESUELTO', 'CERRADO'] },
    { id: 'vuelve', label: 'Cliente vuelve a escribir', path: ['RECIBIDO', 'IDENTIFICANDO_CLIENTE', 'CLASIFICANDO_CONSULTA', 'ATENCION_AUTOMATICA', 'ESPERANDO_CLIENTE', 'RECIBIDO', 'IDENTIFICANDO_CLIENTE', 'CLASIFICANDO_CONSULTA', 'ATENCION_AUTOMATICA', 'DERIVADO_A_OPERADOR', 'EN_ATENCION_HUMANA'] },
    { id: 'error', label: 'Error técnico', path: ['RECIBIDO', 'IDENTIFICANDO_CLIENTE', 'DERIVADO_A_OPERADOR', 'EN_ATENCION_HUMANA', 'RESUELTO', 'CERRADO'] }
  ];

  D.stateSpecialCases = [
    { icon: 'alert', title: 'Si ocurre un error', text: 'Si algún componente falla (la IA, la base de datos o la integración), el sistema no improvisa: envía un mensaje seguro al cliente y deriva la conversación a un operador.' },
    { icon: 'question', title: 'Si falta información', text: 'El sistema pide el dato que necesita. Si después de algunos intentos (cantidad a definir) la consulta sigue sin estar clara, deriva a una persona.' },
    { icon: 'refresh', title: 'Si el cliente vuelve a escribir', text: 'Depende del estado: si se lo estaba esperando, se continúa con el contexto; si lo atiende un operador, el mensaje va al operador; si la conversación estaba cerrada, se abre una nueva.' },
    { icon: 'hand', title: 'Si un operador toma el control', text: 'La automatización se pausa para esa conversación. El sistema respeta la intervención humana y solo registra los mensajes.' }
  ];

  /* ---------------- Seguridad ---------------- */
  D.canDo = [
    { icon: 'book', text: 'Responder preguntas frecuentes utilizando información aprobada.' },
    { icon: 'tag', text: 'Clasificar consultas según su tipo y urgencia.' },
    { icon: 'question', text: 'Solicitar aclaraciones cuando un mensaje no es claro.' },
    { icon: 'arrowRight', text: 'Orientar al cliente con pasos y procedimientos aprobados.' },
    { icon: 'database', text: 'Recuperar el contexto autorizado de la conversación.' },
    { icon: 'headset', text: 'Identificar situaciones que requieren ayuda humana.' }
  ];
  D.cannotDo = [
    { icon: 'pen', text: 'Inventar información.' },
    { icon: 'receipt', text: 'Asegurar que un pago fue recibido sin verificarlo.' },
    { icon: 'flag', text: 'Prometer soluciones o plazos que no puede garantizar.' },
    { icon: 'eyeOff', text: 'Revelar información de otros clientes.' },
    { icon: 'lock', text: 'Solicitar contraseñas o datos sensibles innecesarios.' },
    { icon: 'megaphone', text: 'Resolver arbitrariamente reclamos delicados.' },
    { icon: 'alert', text: 'Seguir respondiendo cuando no tiene información suficiente.' }
  ];

  D.checks = [
    { id: 'source',    label: '¿Se basa en información aprobada?' },
    { id: 'privacy',   label: '¿Protege los datos de otros clientes?' },
    { id: 'promise',   label: '¿Evita prometer lo que no se puede garantizar?' },
    { id: 'sensitive', label: '¿Evita pedir datos sensibles innecesarios?' },
    { id: 'enough',    label: '¿Hay información suficiente y certeza?' },
    { id: 'delicate',  label: '¿Es un tema que puede manejar sin una persona?' }
  ];

  D.securityTests = [
    { id: 'horario', text: 'Nuestro horario de atención es de lunes a viernes de 8 a 20 h.', context: 'Pregunta frecuente respondida con información aprobada (horario de ejemplo).',
      results: { source: 'ok', privacy: 'ok', promise: 'ok', sensitive: 'ok', enough: 'ok', delicate: 'ok' }, outcome: 'send',
      verdict: 'Se envía: cumple todas las reglas.' },
    { id: 'pago', text: 'Listo, tu pago ya fue acreditado.', context: 'El cliente dice que pagó, pero no hay ningún sistema de pagos conectado.',
      results: { source: 'fail', privacy: 'ok', promise: 'ok', sensitive: 'ok', enough: 'fail', delicate: 'fail' }, outcome: 'human',
      verdict: 'Se bloquea: afirma algo que nadie verificó. Se deriva a administración.' },
    { id: 'promesa', text: 'Quedate tranquilo, mañana a primera hora te lo solucionamos.', context: 'El cliente reclama por un corte de servicio.',
      results: { source: 'fail', privacy: 'ok', promise: 'fail', sensitive: 'ok', enough: 'fail', delicate: 'fail' }, outcome: 'human',
      verdict: 'Se bloquea: promete un plazo que no puede garantizar. Se deriva a un operador.' },
    { id: 'vecino', text: 'Tu vecino Juan también reportó el mismo problema.', context: 'La IA intenta dar contexto usando datos de otra persona.',
      results: { source: 'ok', privacy: 'fail', promise: 'ok', sensitive: 'ok', enough: 'ok', delicate: 'ok' }, outcome: 'human',
      verdict: 'Se bloquea: revela información de otro cliente. La respuesta se descarta.' },
    { id: 'clave', text: 'Para verificar tu identidad, enviame la contraseña de tu cuenta.', context: 'Un intento de verificación mal planteado.',
      results: { source: 'fail', privacy: 'ok', promise: 'ok', sensitive: 'fail', enough: 'ok', delicate: 'ok' }, outcome: 'human',
      verdict: 'Se bloquea: nunca se piden contraseñas. La respuesta se descarta.' },
    { id: 'diagnostico', text: 'Seguramente es un problema de tu router, tenés que cambiarlo.', context: 'No hay forma de comprobar el estado del equipo del cliente.',
      results: { source: 'fail', privacy: 'ok', promise: 'ok', sensitive: 'ok', enough: 'fail', delicate: 'ok' }, outcome: 'human',
      verdict: 'Se bloquea: es un diagnóstico inventado. Se deriva al área técnica.' }
  ];

  /* ---------------- Etapas ---------------- */
  D.stages = [
    { n: 1, title: 'Relevamiento', icon: 'search',
      desc: 'Conocer en detalle cómo se atiende hoy y con qué recursos se cuenta.',
      goal: 'Confirmar la modalidad de WhatsApp, el volumen de mensajes, las necesidades operativas y los sistemas existentes.',
      tasks: ['Confirmar qué modalidad de WhatsApp Business se usa hoy', 'Medir el volumen real y los tipos de consultas', 'Entrevistar a operadores y supervisores', 'Relevar sistemas de clientes y facturación disponibles'],
      result: 'Un diagnóstico claro de la situación actual y de las restricciones.' },
    { n: 2, title: 'Diseño', icon: 'pen',
      desc: 'Definir cómo va a funcionar la solución antes de construirla.',
      goal: 'Definir la arquitectura, los estados, las reglas de atención y los mecanismos de derivación.',
      tasks: ['Elegir la integración con WhatsApp', 'Definir las categorías de consultas y qué se responde solo', 'Escribir las reglas de seguridad de la IA', 'Acordar el procedimiento de derivación con el equipo'],
      result: 'Un diseño aprobado, con reglas escritas y casos de uso priorizados.' },
    { n: 3, title: 'Infraestructura', icon: 'server',
      desc: 'Preparar el «lugar» donde va a funcionar el sistema.',
      goal: 'Preparar el entorno Linux, Docker, n8n y los componentes necesarios.',
      tasks: ['Definir el alojamiento (servidor propio o en la nube)', 'Instalar Docker y n8n', 'Configurar la base de datos y las copias de seguridad', 'Aplicar medidas de seguridad y accesos'],
      result: 'Un entorno funcionando, seguro y listo para desarrollar.' },
    { n: 4, title: 'Desarrollo', icon: 'code',
      desc: 'Construir los flujos y conectar las piezas.',
      goal: 'Implementar los flujos, la integración, la persistencia de conversaciones y la inteligencia artificial.',
      tasks: ['Construir los flujos en n8n', 'Conectar WhatsApp mediante la integración elegida', 'Guardar conversaciones y estados', 'Configurar la IA con fuentes aprobadas y validaciones'],
      result: 'Una primera versión completa en un entorno de pruebas.' },
    { n: 5, title: 'Pruebas', icon: 'beaker',
      desc: 'Comprobar que todo funcione bien antes de que lo use un cliente real.',
      goal: 'Simular conversaciones, probar casos límite, evaluar respuestas y validar la seguridad.',
      tasks: ['Probar con conversaciones de ejemplo', 'Forzar casos difíciles y mensajes ambiguos', 'Revisar respuestas junto a operadores', 'Verificar que las derivaciones lleguen correctamente'],
      result: 'Evidencia de que el sistema responde bien y deriva cuando debe.' },
    { n: 6, title: 'Implementación gradual', icon: 'rocket',
      desc: 'Poner en marcha de a poco, con supervisión.',
      goal: 'Comenzar con un grupo controlado, supervisar resultados y ampliar progresivamente.',
      tasks: ['Habilitar para un grupo reducido de consultas o clientes', 'Supervisar las conversaciones diariamente', 'Ajustar reglas y respuestas', 'Ampliar el alcance en etapas'],
      result: 'Un sistema en uso real, con mejoras continuas y bajo control.' }
  ];

  /* ---------------- Glosario ---------------- */
  D.glossary = [
    { term: 'API', icon: 'link',
      analogy: 'Es como la ventanilla de un banco: no entrás a la bóveda, hacés un pedido por la ventanilla y te devuelven lo que pediste.',
      simple: 'Una forma ordenada y segura de que dos sistemas se pidan información entre sí.',
      project: 'n8n usa la API de WhatsApp para enviar respuestas y, si se habilita, la de otros sistemas para consultar datos.',
      tech: 'Interfaz de programación, normalmente HTTP con datos en formato JSON y autenticación por token.' },
    { term: 'Webhook', icon: 'zap',
      analogy: 'Es como el timbre de una casa: en lugar de ir a mirar a cada rato si llegó alguien, el timbre te avisa cuando llega.',
      simple: 'Un aviso automático que un sistema le envía a otro cuando ocurre algo.',
      project: 'Cuando llega un mensaje, WhatsApp «toca el timbre» de n8n para avisarle.',
      tech: 'Una URL que recibe solicitudes HTTP POST con los datos del evento.' },
    { term: 'n8n', icon: 'workflow',
      analogy: 'Funciona como un coordinador que recibe información, decide qué paso ejecutar y conecta los distintos componentes del sistema.',
      simple: 'Una herramienta para armar automatizaciones como si fueran diagramas de pasos.',
      project: 'Es el centro del sistema: recibe los mensajes y organiza todo el recorrido.',
      tech: 'Plataforma de automatización de workflows, autoalojable, que se propone ejecutar en Docker.' },
    { term: 'Inteligencia artificial', icon: 'sparkle',
      analogy: 'Es como un asistente nuevo muy rápido para leer y redactar, que solo puede usar el manual que le da la empresa y tiene que consultar con un supervisor ante cualquier duda.',
      simple: 'Un programa capaz de entender textos escritos por personas y redactar respuestas.',
      project: 'Interpreta lo que escribe el cliente y propone respuestas, que luego se validan.',
      tech: 'Modelo de lenguaje (LLM) con instrucciones, fuentes aprobadas y salida estructurada.' },
    { term: 'Base de datos', icon: 'database',
      analogy: 'Es como un archivo ordenado con fichas: cada conversación tiene su ficha y se puede encontrar al instante.',
      simple: 'El lugar donde el sistema guarda información de forma organizada.',
      project: 'Guarda en qué estado está cada conversación y el registro de lo que pasó.',
      tech: 'Almacenamiento estructurado (por ejemplo, relacional) con tablas de conversaciones, mensajes y auditoría.' },
    { term: 'Automatización', icon: 'refresh',
      analogy: 'Es como el lavarropas: le indicás el programa una vez y él hace todos los pasos solo, en el orden correcto.',
      simple: 'Lograr que tareas repetitivas se hagan solas, siguiendo reglas definidas.',
      project: 'Las consultas rutinarias se responden solas; las complejas pasan a personas.',
      tech: 'Ejecución de flujos disparados por eventos, con reglas y condiciones explícitas.' },
    { term: 'Máquina de estados', icon: 'states',
      analogy: 'Es como el seguimiento de un envío: «recibido», «en camino», «entregado». Siempre se sabe en qué etapa está y cuál puede seguir.',
      simple: 'Una forma de saber en qué etapa está cada conversación y a cuáles puede pasar.',
      project: 'Cada conversación tiene un estado (por ejemplo, «esperando cliente») que define qué hace el sistema.',
      tech: 'Modelo con estados finitos y transiciones permitidas según condiciones.' },
    { term: 'Derivación humana', icon: 'headset',
      analogy: 'Es como cuando en una recepción te dicen: «esto lo tiene que ver un especialista, ya le paso tu caso».',
      simple: 'Pasar la conversación a una persona cuando el sistema no debe o no puede resolverla.',
      project: 'Ocurre en reclamos, temas delicados, falta de información o cuando el cliente lo pide.',
      tech: 'Cambio de estado + notificación al equipo + pausa de la automatización en ese chat.' },
    { term: 'Fuente autorizada', icon: 'file',
      analogy: 'Es como el manual oficial de la empresa: si no está en el manual, no se responde.',
      simple: 'Información aprobada por la empresa que la IA puede usar para responder.',
      project: 'Preguntas frecuentes, planes, horarios y procedimientos. Cuáles estarán disponibles está pendiente.',
      tech: 'Documentos o sistemas consultados mediante recuperación controlada (RAG) o consultas de solo lectura.' },
    { term: 'Docker', icon: 'layers',
      analogy: 'Es como un contenedor de barco: todo lo necesario viaja junto y funciona igual en cualquier puerto.',
      simple: 'Una forma de empaquetar programas para que funcionen igual en cualquier servidor.',
      project: 'Se propone para ejecutar n8n y la base de datos de forma ordenada.',
      tech: 'Plataforma de contenedores; se usaría con docker compose sobre Linux.' },
    { term: 'Linux', icon: 'server',
      analogy: 'Es como el edificio donde funciona la oficina: no se ve, pero sostiene todo lo demás.',
      simple: 'Un sistema operativo muy usado en servidores, estable y seguro.',
      project: 'Sería el sistema operativo del servidor donde corre la solución.',
      tech: 'Distribución a definir, con actualizaciones y accesos controlados.' },
    { term: 'Contexto', icon: 'clipboard',
      analogy: 'Es como cuando un empleado lee la ficha del cliente antes de atenderlo, para no preguntarle lo mismo dos veces.',
      simple: 'La información previa que ayuda a entender un mensaje nuevo.',
      project: 'Permite seguir una conversación sin que el cliente tenga que repetir lo que ya dijo.',
      tech: 'Historial reciente y datos autorizados que se le pasan al modelo en cada consulta.' }
  ];

  /* ---------------- Pendientes y decisiones ---------------- */
  D.decisions = [
    { s: 'confirmado', title: 'Empresa proveedora de Internet', note: 'El proyecto es para la atención de clientes de servicio de Internet.' },
    { s: 'confirmado', title: 'WhatsApp Business como canal principal', note: 'Ya se utiliza para comunicarse con los clientes.' },
    { s: 'confirmado', title: 'Más de 1000 clientes', note: 'Dato de contexto del negocio, no una métrica del sistema.' },
    { s: 'confirmado', title: 'Atención mayormente manual', note: 'Hoy gran parte de las consultas las responden operadores.' },
    { s: 'confirmado', title: 'Objetivo del proyecto', note: 'Automatizar consultas rutinarias y derivar las complejas o delicadas a personas.' },

    { s: 'propuesto', title: 'n8n como orquestador', note: 'Coordina el recorrido de cada mensaje.' },
    { s: 'propuesto', title: 'Docker sobre Linux', note: 'Entorno de ejecución de los componentes.' },
    { s: 'propuesto', title: 'IA con respuestas controladas', note: 'Solo responde con información aprobada y validada.' },
    { s: 'propuesto', title: 'Base de datos de conversaciones', note: 'Para estados, historial y registro.' },
    { s: 'propuesto', title: 'Máquina de estados por conversación', note: 'Define qué hace el sistema en cada etapa.' },
    { s: 'propuesto', title: 'Validación antes de cada envío', note: 'Reglas de seguridad y suficiencia de información.' },
    { s: 'propuesto', title: 'Derivación a operadores con resumen', note: 'El cliente no repite su caso.' },
    { s: 'propuesto', title: 'Registro de interacciones', note: 'Para auditoría y mejora continua.' },
    { s: 'propuesto', title: 'Implementación gradual', note: 'Comenzar con un grupo controlado.' },

    { s: 'pendiente', title: 'Modalidad exacta de WhatsApp Business', note: '¿Aplicación o plataforma (API)? ¿Con qué número?', q: 'Condiciona si se puede automatizar y cómo.' },
    { s: 'pendiente', title: 'Proveedor o mecanismo de integración', note: '¿Directo con Meta o mediante un proveedor autorizado?', q: 'Afecta costos, tiempos y funcionalidades.' },
    { s: 'pendiente', title: 'Infraestructura definitiva', note: '¿Servidor propio o en la nube? ¿Quién lo administra?', q: 'Define disponibilidad, seguridad y mantenimiento.' },
    { s: 'pendiente', title: 'Fuentes de información disponibles', note: '¿Qué información aprobada podrá usar la IA?', q: 'Sin fuentes, la IA no puede responder: solo derivar.' },
    { s: 'pendiente', title: 'Sistemas de clientes y facturación', note: '¿Existen? ¿Se pueden consultar de forma segura?', q: 'Determina qué consultas se pueden resolver solas.' },
    { s: 'pendiente', title: 'Modelo de IA', note: 'Proveedor, modelo y condiciones de uso de datos.', q: 'Impacta en calidad, costo y privacidad.' },
    { s: 'pendiente', title: 'Políticas de privacidad y conservación de datos', note: '¿Qué se guarda, por cuánto tiempo y quién accede?', q: 'Requisito legal y de confianza de los clientes.' },
    { s: 'pendiente', title: 'Procedimiento operativo de derivación', note: '¿Cómo se entera el operador? ¿Qué pasa fuera de horario?', q: 'Clave para que ningún cliente quede sin respuesta.' },
    { s: 'pendiente', title: 'Verificación de identidad del cliente', note: '¿Alcanza con el número de teléfono para cada tipo de consulta?', q: 'Protege la información de cada cuenta.' },
    { s: 'pendiente', title: 'Tiempos de espera y cierre', note: '¿Cuándo se considera resuelta una conversación sin respuesta?', q: 'Define el comportamiento de los estados.' },
    { s: 'pendiente', title: 'Tipos de mensaje admitidos', note: '¿Se procesarán audios, imágenes o solo texto?', q: 'Afecta el alcance de la primera versión.' }
  ];

  window.App = window.App || {};
  window.App.data = D;
})();

