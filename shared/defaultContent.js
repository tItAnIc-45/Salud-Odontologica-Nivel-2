// Contenido por defecto del sitio y definición de qué se puede editar en el panel.
// Lo usan el servidor (para validar y guardar) y el panel (para armar los formularios).
// Para agregar un campo editable nuevo, solo añádelo aquí.

const UNSPLASH = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

// type: text | textarea | image | url | bool
export const SECTIONS = [
  {
    key: "general",
    label: "Datos de la clínica",
    help: "Nombre, contacto, horario y redes. Se muestran en toda la página.",
    fields: [
      { key: "name", label: "Nombre de la clínica", type: "text", default: "Tu Plus Odontología" },
      { key: "logo", label: "Logo", type: "image", default: "/img/logo-tuplus.png" },
      { key: "city", label: "Ciudad", type: "text", default: "Lima, Perú" },
      { key: "address", label: "Dirección exacta", type: "text", default: "" },
      { key: "phone", label: "Teléfono", type: "text", default: "" },
      { key: "whatsapp", label: "WhatsApp (solo números con código de país, ej. 51999999999)", type: "text", default: "" },
      { key: "hoursText", label: "Horario de atención (texto)", type: "text", default: "Lun a Vie 9:00–13:00 y 15:00–19:00 · Sáb 9:00–13:00" },
      { key: "topbarText", label: "Texto de la barra superior", type: "text", default: "Atención con cita previa" },
      { key: "instagram", label: "Instagram (enlace completo)", type: "url", default: "" },
      { key: "facebook", label: "Facebook (enlace completo)", type: "url", default: "" },
      { key: "mapQuery", label: "Búsqueda del mapa (si no hay dirección)", type: "text", default: "clinica odontologica Lima Peru" },
      { key: "footerText", label: "Frase del pie de página", type: "text", default: "Una sonrisa sana cambia todo." }
    ]
  },
  {
    key: "promo",
    label: "Ventana de promoción",
    help: "La ventana que aparece al entrar a la página.",
    fields: [
      { key: "visible", label: "Mostrar la ventana", type: "bool", default: true },
      { key: "label", label: "Etiqueta", type: "text", default: "PROMOCIÓN ESPECIAL" },
      { key: "title", label: "Título", type: "text", default: "¡Tu sonrisa merece" },
      { key: "titleEm", label: "Palabra destacada del título", type: "text", default: "brillar!" },
      { key: "text", label: "Texto", type: "textarea", default: "Agenda tu evaluación odontológica y descubre nuestros tratamientos para una sonrisa saludable." },
      { key: "buttonText", label: "Texto del botón", type: "text", default: "Agenda tu cita" },
      { key: "note", label: "Frase final", type: "text", default: "Tu sonrisa, nuestra prioridad." },
      { key: "image", label: "Imagen de la paciente", type: "image", default: "/img/promo-chica.jpg" },
      { key: "bird", label: "Colibrí animado", type: "image", default: "/img/colibri-aleteando.gif" }
    ]
  },
  {
    key: "hero",
    label: "Portada (inicio)",
    help: "Lo primero que ve la persona al abrir la página.",
    fields: [
      { key: "eyebrow", label: "Frase pequeña superior", type: "text", default: "CUIDAMOS DE TU SONRISA" },
      { key: "title", label: "Título", type: "text", default: "Una sonrisa sana" },
      { key: "titleEm", label: "Parte destacada del título", type: "text", default: "cambia todo." },
      { key: "text", label: "Texto", type: "textarea", default: "En Tu Plus Odontología combinamos atención cercana, tecnología y cuidado profesional para acompañarte en cada sonrisa." },
      { key: "buttonText", label: "Texto del botón", type: "text", default: "Agenda tu cita" },
      { key: "linkText", label: "Texto del enlace", type: "text", default: "Conoce nuestros tratamientos" },
      { key: "image", label: "Imagen principal", type: "image", default: UNSPLASH("photo-1606811971618-4486d14f3f99", 1500) },
      { key: "noteTitle", label: "Tarjeta flotante: título", type: "text", default: "Cuidado integral" },
      { key: "noteText", label: "Tarjeta flotante: texto", type: "text", default: "Para cada etapa de tu vida" },
      { key: "proofTitle", label: "Sello: título", type: "text", default: "Tu sonrisa, nuestra prioridad" },
      { key: "proofText", label: "Sello: texto", type: "text", default: "Atención humana y profesional" },
      { key: "bandLeft", label: "Franja inferior: izquierda", type: "text", default: "SONRISAS QUE INSPIRAN CONFIANZA" },
      { key: "bandRight", label: "Franja inferior: derecha", type: "text", default: "BIENVENIDOS A TU PLUS" }
    ]
  },
  {
    key: "intro",
    label: "Nosotros",
    help: "Sección de presentación de la clínica.",
    fields: [
      { key: "visible", label: "Mostrar esta sección", type: "bool", default: true },
      { key: "eyebrow", label: "Frase pequeña superior", type: "text", default: "MÁS QUE UNA SONRISA" },
      { key: "title", label: "Título", type: "text", default: "Tu bienestar comienza con una buena experiencia." },
      { key: "lead", label: "Frase destacada", type: "text", default: "Creemos que ir al dentista debe sentirse sencillo, seguro y cercano." },
      { key: "text", label: "Texto", type: "textarea", default: "Por eso cuidamos cada detalle: desde la primera consulta hasta el seguimiento de tu tratamiento. Nuestro objetivo es que te sientas acompañado y tengas la información necesaria para cuidar tu salud bucal." },
      { key: "linkText", label: "Texto del enlace", type: "text", default: "Conoce nuestro enfoque" },
      { key: "image", label: "Imagen", type: "image", default: UNSPLASH("photo-1629909613654-28e377c37b09", 1200) },
      { key: "caption", label: "Texto sobre la imagen", type: "text", default: "Un espacio pensado para ti" },
      { key: "v1Title", label: "Valor 1: título", type: "text", default: "Confianza" },
      { key: "v1Text", label: "Valor 1: texto", type: "text", default: "Información clara" },
      { key: "v2Title", label: "Valor 2: título", type: "text", default: "Cuidado" },
      { key: "v2Text", label: "Valor 2: texto", type: "text", default: "Atención cercana" },
      { key: "v3Title", label: "Valor 3: título", type: "text", default: "Calidad" },
      { key: "v3Text", label: "Valor 3: texto", type: "text", default: "En cada detalle" }
    ]
  },
  {
    key: "servicesHead",
    label: "Tratamientos (encabezado)",
    help: "El título de la sección. Las tarjetas de tratamientos se editan en “Tratamientos”.",
    fields: [
      { key: "visible", label: "Mostrar esta sección", type: "bool", default: true },
      { key: "eyebrow", label: "Frase pequeña superior", type: "text", default: "NUESTROS TRATAMIENTOS" },
      { key: "title", label: "Título", type: "text", default: "Todo lo que tu sonrisa necesita." },
      { key: "text", label: "Texto", type: "textarea", default: "Soluciones odontológicas para cuidar tu salud, prevenir y recuperar la confianza al sonreír." }
    ]
  },
  {
    key: "feature",
    label: "Banda destacada",
    help: "La franja oscura con foto en el centro de la página.",
    fields: [
      { key: "visible", label: "Mostrar esta sección", type: "bool", default: true },
      { key: "eyebrow", label: "Frase pequeña superior", type: "text", default: "TU TRANQUILIDAD ES PRIMERO" },
      { key: "title", label: "Título", type: "text", default: "Un equipo que te escucha. Un cuidado que se nota." },
      { key: "text", label: "Texto", type: "textarea", default: "Te explicamos cada paso y te ayudamos a elegir el tratamiento adecuado según tu evaluación profesional." },
      { key: "buttonText", label: "Texto del botón", type: "text", default: "Quiero una evaluación" },
      { key: "image", label: "Imagen", type: "image", default: UNSPLASH("photo-1606811841689-23dfddce3e95", 900) }
    ]
  },
  {
    key: "team",
    label: "Especialistas",
    help: "Sección del equipo profesional.",
    fields: [
      { key: "visible", label: "Mostrar esta sección", type: "bool", default: true },
      { key: "eyebrow", label: "Frase pequeña superior", type: "text", default: "ATENCIÓN PROFESIONAL" },
      { key: "title", label: "Título", type: "text", default: "Personas que cuidan de personas." },
      { key: "text", label: "Texto", type: "textarea", default: "Queremos que cada visita sea una experiencia positiva. Nuestro enfoque combina escucha, orientación y atención odontológica responsable." },
      { key: "check1", label: "Punto 1", type: "text", default: "Evaluación según tus necesidades" },
      { key: "check2", label: "Punto 2", type: "text", default: "Explicación clara de cada procedimiento" },
      { key: "check3", label: "Punto 3", type: "text", default: "Acompañamiento durante tu tratamiento" },
      { key: "linkText", label: "Texto del enlace", type: "text", default: "Conversemos sobre tu sonrisa" },
      { key: "image", label: "Imagen", type: "image", default: UNSPLASH("photo-1588776814546-1ffcf47267a5", 1000) }
    ]
  },
  {
    key: "appointment",
    label: "Reservar cita",
    help: "Sección que invita a crear la cuenta y reservar.",
    fields: [
      { key: "visible", label: "Mostrar esta sección", type: "bool", default: true },
      { key: "eyebrow", label: "Frase pequeña superior", type: "text", default: "DA EL PRIMER PASO" },
      { key: "title", label: "Título", type: "text", default: "Tu próxima sonrisa comienza aquí." },
      { key: "text", label: "Texto", type: "textarea", default: "Crea tu cuenta una sola vez. Después podrás elegir día y hora, ver tus citas y consultar tu historial de tratamientos." },
      { key: "s1Title", label: "Paso 1: título", type: "text", default: "Crea tu cuenta" },
      { key: "s1Text", label: "Paso 1: texto", type: "text", default: "Con tu nombre, teléfono y correo." },
      { key: "s2Title", label: "Paso 2: título", type: "text", default: "Elige día y hora" },
      { key: "s2Text", label: "Paso 2: texto", type: "text", default: "Verás en tiempo real qué horarios están libres." },
      { key: "s3Title", label: "Paso 3: título", type: "text", default: "Tu cita queda confirmada" },
      { key: "s3Text", label: "Paso 3: texto", type: "text", default: "Podrás verla o cancelarla desde tu portal." }
    ]
  },
  {
    key: "contact",
    label: "Contacto y mapa",
    help: "La dirección, teléfono y horario salen de “Datos de la clínica”.",
    fields: [
      { key: "visible", label: "Mostrar esta sección", type: "bool", default: true },
      { key: "eyebrow", label: "Frase pequeña superior", type: "text", default: "ENCUÉNTRANOS" },
      { key: "title", label: "Título", type: "text", default: "Estamos cerca de ti." },
      { key: "text", label: "Texto", type: "textarea", default: "Visítanos o contáctanos para coordinar tu próxima evaluación." }
    ]
  },
  {
    key: "pages",
    label: "Encabezados de las páginas",
    help: "Título y texto que aparecen arriba de cada página interna.",
    fields: [
      { key: "nosotrosEyebrow", label: "Nosotros: frase superior", type: "text", default: "CONÓCENOS" },
      { key: "nosotrosTitle", label: "Nosotros: título", type: "text", default: "Cuidado cercano, explicado con claridad." },
      { key: "nosotrosText", label: "Nosotros: texto", type: "text", default: "Así trabajamos desde la primera consulta hasta el último control." },
      { key: "tratamientosEyebrow", label: "Tratamientos: frase superior", type: "text", default: "TRATAMIENTOS" },
      { key: "tratamientosTitle", label: "Tratamientos: título", type: "text", default: "Todo lo que tu sonrisa necesita." },
      { key: "tratamientosText", label: "Tratamientos: texto", type: "text", default: "Cada tratamiento empieza con una evaluación." },
      { key: "equipoEyebrow", label: "Equipo: frase superior", type: "text", default: "NUESTRO EQUIPO" },
      { key: "equipoTitle", label: "Equipo: título", type: "text", default: "Personas que cuidan de personas." },
      { key: "equipoText", label: "Equipo: texto", type: "text", default: "Conoce cómo trabajamos y qué áreas atendemos." },
      { key: "blogEyebrow", label: "Blog: frase superior", type: "text", default: "BLOG" },
      { key: "blogTitle", label: "Blog: título", type: "text", default: "Consejos para cuidar tu sonrisa." },
      { key: "blogText", label: "Blog: texto", type: "text", default: "Artículos cortos escritos por nuestro equipo." },
      { key: "preguntasEyebrow", label: "Preguntas frecuentes: frase superior", type: "text", default: "PREGUNTAS FRECUENTES" },
      { key: "preguntasTitle", label: "Preguntas frecuentes: título", type: "text", default: "Lo que más nos preguntan." },
      { key: "preguntasText", label: "Preguntas frecuentes: texto", type: "text", default: "Si no encuentras tu duda, escríbenos." },
      { key: "contactoEyebrow", label: "Contacto: frase superior", type: "text", default: "CONTACTO" },
      { key: "contactoTitle", label: "Contacto: título", type: "text", default: "Estamos cerca de ti." },
      { key: "contactoText", label: "Contacto: texto", type: "text", default: "Escríbenos o visítanos para coordinar tu evaluación." },
      { key: "citaEyebrow", label: "Reservar: frase superior", type: "text", default: "RESERVAR" },
      { key: "citaTitle", label: "Reservar: título", type: "text", default: "Pide tu cita." },
      { key: "citaText", label: "Reservar: texto", type: "text", default: "Crea tu cuenta y elige el día y la hora que prefieras." }
    ]
  },
  {
    key: "process",
    label: "Recorrido del paciente",
    help: "Los cuatro pasos de la página Nosotros.",
    fields: [
      { key: "eyebrow", label: "Frase pequeña superior", type: "text", default: "TU RECORRIDO" },
      { key: "title", label: "Título", type: "text", default: "Cómo es tu primera visita." },
      { key: "intro", label: "Texto lateral", type: "text", default: "Cuatro pasos, sin sorpresas." },
      { key: "s1Title", label: "Paso 1: título", type: "text", default: "Reserva" },
      { key: "s1Text", label: "Paso 1: texto", type: "textarea", default: "Elige tu tratamiento y un día. Confirmamos tu horario." },
      { key: "s2Title", label: "Paso 2: título", type: "text", default: "Evaluación" },
      { key: "s2Text", label: "Paso 2: texto", type: "textarea", default: "Revisamos tu caso y te explicamos con claridad qué necesitas." },
      { key: "s3Title", label: "Paso 3: título", type: "text", default: "Plan de tratamiento" },
      { key: "s3Text", label: "Paso 3: texto", type: "textarea", default: "Conoces los pasos, los tiempos y los costos antes de empezar." },
      { key: "s4Title", label: "Paso 4: título", type: "text", default: "Seguimiento" },
      { key: "s4Text", label: "Paso 4: texto", type: "textarea", default: "Te acompañamos con controles hasta terminar tu tratamiento." }
    ]
  },
  {
    key: "faq",
    label: "Preguntas frecuentes",
    help: "Se muestran en la página Preguntas frecuentes.",
    fields: [
      { key: "visible", label: "Mostrar esta sección", type: "bool", default: true },
      { key: "q1", label: "Pregunta 1", type: "text", default: "¿Necesito cita previa?" },
      { key: "a1", label: "Respuesta 1", type: "textarea", default: "Sí. Atendemos con cita para dedicarte el tiempo que tu caso necesita." },
      { key: "q2", label: "Pregunta 2", type: "text", default: "¿Qué pasa en la primera consulta?" },
      { key: "a2", label: "Respuesta 2", type: "textarea", default: "Conversamos, revisamos tu boca y te explicamos las opciones. No empezamos nada sin que lo entiendas." },
      { key: "q3", label: "Pregunta 3", type: "text", default: "¿Atienden niños?" },
      { key: "a3", label: "Respuesta 3", type: "textarea", default: "Sí, tenemos odontopediatría con un trato amable para los más pequeños." },
      { key: "q4", label: "Pregunta 4", type: "text", default: "¿Cómo reservo?" },
      { key: "a4", label: "Respuesta 4", type: "textarea", default: "Creas tu cuenta, eliges el tratamiento, el día y la hora, y recibes tu cita confirmada en el portal." },
      { key: "q5", label: "Pregunta 5", type: "text", default: "¿Puedo cancelar mi cita?" },
      { key: "a5", label: "Respuesta 5", type: "textarea", default: "Sí, desde tu portal en cualquier momento. El horario queda libre para otra persona." },
      { key: "q6", label: "Pregunta 6", type: "text", default: "¿Cómo sé qué tratamiento necesito?" },
      { key: "a6", label: "Respuesta 6", type: "textarea", default: "Empieza con una evaluación general. En esa visita te orientamos." }
    ]
  },
  {
    key: "cta",
    label: "Banda de reserva",
    help: "La franja amarilla que cierra las páginas.",
    fields: [
      { key: "title", label: "Título", type: "text", default: "Tu próxima sonrisa comienza aquí." },
      { key: "text", label: "Texto", type: "text", default: "Reserva tu evaluación y confirma tu horario en minutos." },
      { key: "buttonText", label: "Texto del botón", type: "text", default: "Reservar cita" }
    ]
  }
];

export const DEFAULT_SERVICES = [
  { icon: "Sparkles", title: "Estética dental", text: "Tratamientos pensados para realzar tu sonrisa con naturalidad." },
  { icon: "ShieldCheck", title: "Odontología general", text: "Prevención, diagnóstico y cuidado para mantener tu salud bucal." },
  { icon: "Smile", title: "Ortodoncia", text: "Opciones para mejorar la alineación y función de tu sonrisa." },
  { icon: "Gem", title: "Rehabilitación oral", text: "Recupera comodidad, función y confianza al sonreír." },
  { icon: "HeartPulse", title: "Endodoncia", text: "Atención especializada para conservar tus piezas dentales." },
  { icon: "Stethoscope", title: "Odontopediatría", text: "Cuidado amable y cercano para las sonrisas más pequeñas." }
];

export const SERVICE_ICONS = ["Sparkles", "ShieldCheck", "Smile", "Gem", "HeartPulse", "Stethoscope", "Star", "Crown", "Syringe", "Baby", "Activity", "BadgeCheck"];

// Horario semanal: 0 = domingo ... 6 = sábado. Cada hora es el inicio de una cita de 1 hora.
const MORNING = ["09:00", "10:00", "11:00", "12:00"];
const AFTERNOON = ["15:00", "16:00", "17:00", "18:00"];
export const DEFAULT_SCHEDULE = {
  0: [],
  1: [...MORNING, ...AFTERNOON],
  2: [...MORNING, ...AFTERNOON],
  3: [...MORNING, ...AFTERNOON],
  4: [...MORNING, ...AFTERNOON],
  5: [...MORNING, ...AFTERNOON],
  6: MORNING
};
export const DEFAULT_WEEKS_AHEAD = 6;

export const EXTRA_SERVICE_OPTIONS = ["Evaluación general", "Limpieza dental"];

export const defaultsFor = (sectionKey) => {
  const s = SECTIONS.find((x) => x.key === sectionKey);
  return s ? Object.fromEntries(s.fields.map((f) => [f.key, f.default])) : {};
};
export const allDefaults = () => Object.fromEntries(SECTIONS.map((s) => [s.key, defaultsFor(s.key)]));


// Artículos de ejemplo del blog. Se crean la primera vez; después se administran desde el panel (Blog).
export const DEFAULT_POSTS = [
  {
    title: "Cómo cuidar tus dientes cada día",
    category: "Prevención",
    excerpt: "Tres hábitos simples que protegen tu sonrisa entre una visita y otra.",
    image: "/img/art/shieldcheck.svg",
    body: "Cepillarte después de cada comida es el hábito que más protege tus dientes. Dedícale unos dos minutos y no olvides la lengua.\n\nEl hilo dental limpia los espacios donde el cepillo no llega. Usarlo una vez al día ayuda a prevenir caries y problemas en las encías.\n\nLas visitas de control permiten detectar a tiempo lo que aún no duele. Consulta con tu odontólogo cada cuánto te conviene volver."
  },
  {
    title: "Qué esperar de tu primera consulta",
    category: "Tu visita",
    excerpt: "Así es la primera visita, paso a paso, para que llegues con tranquilidad.",
    image: "/img/art/smile.svg",
    body: "Empezamos conversando. Queremos saber qué te preocupa y qué esperas de tu tratamiento.\n\nLuego revisamos tu boca y te explicamos lo que vemos, con palabras sencillas.\n\nAl final conoces las opciones, los tiempos y los costos. Tú decides cómo seguir."
  },
  {
    title: "Cuándo conviene una limpieza dental",
    category: "Prevención",
    excerpt: "La limpieza profesional quita lo que el cepillo no puede. Te contamos cuándo hacerla.",
    image: "/img/art/sparkles.svg",
    body: "La placa que se endurece se convierte en sarro, y el sarro solo se retira con una limpieza profesional.\n\nLa frecuencia depende de cada persona. Tu odontólogo te dirá cada cuánto necesitas volver según el estado de tus encías y tus dientes.\n\nSi notas sangrado al cepillarte o mal aliento que no se va, es buena señal para reservar una evaluación."
  }
];
