export const SITE = {
  name: "SHIPSAFE",
  // Dominio canónico: el apex redirige 307 al www, y hay cosas que NO siguen
  // redirecciones (los crons y los webhooks). Siempre www.
  url: "https://www.shipsafe.lat",
  appUrl: "https://app.shipsafe.lat",
  // SEO: SST primero (vocabulario global) sin soltar las búsquedas locales.
  // "Seguridad e higiene" y "HyS" siguen en título, descripción y keywords
  // porque así se busca en Argentina; "Argentina" queda en keywords y en el
  // schema (areaServed), no en el título.
  tagline: "Software de gestión SST (seguridad e higiene)",
  description:
    "Software de gestión SST (seguridad e higiene, HyS) para empresas y consultores: inspecciones con QR, desvíos, EPP y capacitaciones, con informes listos para auditorías.",
  title: "SHIPSAFE | Software de gestión SST y seguridad e higiene",
};

export const CTAS = {
  primary: {
    // "Contactanos" no dice qué pasa después. "Pedí una demo" nombra la acción
    // concreta y es el mismo lenguaje que usa la landing /demo.
    label: "Pedí una demo",
    href: "#contacto",
  },
  secondary: {
    label: "Hablemos por WhatsApp",
    href: "https://wa.me/5493413067158?text=Hola%2C%20quiero%20consultar%20sobre%20SHIPSAFE",
  },
  whatsapp: {
    number: "5493413067158",
    message: "Hola, quiero consultar sobre SHIPSAFE",
    get url() {
      return `https://wa.me/${this.number}?text=${encodeURIComponent(this.message)}`;
    },
  },
};

export const NAV_LINKS = [
  { label: "Funcionalidades", href: "/#funcionalidades" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Beneficios", href: "/#beneficios" },
  { label: "Precios", href: "/#precios" },
  { label: "Consultores", href: "/consultores" },
  { label: "FAQ", href: "/#faq" },
];

/**
 * VSL corto de la home.
 *
 * Es el video de "presentación": el visitante orgánico llega en modo
 * comparación, así que acá va la versión CORTA (60-90s). El VSL largo, que
 * hace la educación completa y reemplaza la llamada de descubrimiento, vive en
 * la landing de campaña /demo (ver VSL en src/app/demo/_data.ts).
 *
 * Hoy apunta al mismo video que /demo porque es el único grabado. Cuando esté
 * el corto de José, cambiá `youtubeId` (y el `title` si hace falta): nada más.
 * Si querés ocultar la sección mientras tanto, poné `available: false`.
 */
export const HOME_VIDEO = {
  available: true,
  youtubeId: "ehirzx0T8cg",
  title: "Mirá cómo funciona SHIPSAFE",
  subtitle:
    "Te muestro cómo se usa por dentro: cómo se carga una inspección desde el celular, cómo se sigue un desvío hasta que se cierra y qué termina viendo la gerencia.",
};

// Ordenados según el manifiesto: primero el costo de registrar, después la
// ceguera, y recién al final los síntomas. No arrancan por la auditoría a
// propósito (ver manifiesto-shipsafe.md, §2).
export const PAIN_POINTS = [
  "Mandaste la planilla al frente y no vuelve. No es que no quieran: llenarla y hacerla llegar cuesta más que la tarea que estás controlando.",
  "Tenés gente trabajando a 200 kilómetros y te enterás de lo que pasó cuando ya pasó.",
  "Hubo un accidente y te preguntan qué se había hecho. Se hizo, pero el registro está en una planilla adentro de una camioneta.",
  "El desvío que anotaste el martes sigue anotado: sin responsable, sin plazo y sin nadie que sepa si se cerró.",
  "No sabés qué EPP vas a tener que reponer dentro de tres meses, así que comprás tarde o comprás de más.",
  "Te enterás de que un matafuego venció porque lo viste de casualidad en la recorrida.",
];

export const FEATURES = [
  {
    icon: "QrCode",
    title: "Inspecciones con QR",
    description:
      "Escaneá el código QR del equipo y completá la inspección desde el celular. Sin papel, sin demoras.",
  },
  {
    icon: "AlertTriangle",
    title: "Gestión de desvíos",
    description:
      "Reportá desvíos con foto y ubicación. Asigná responsables y hacé seguimiento hasta el cierre.",
  },
  {
    icon: "BarChart3",
    title: "Tableros en tiempo real",
    description:
      "Dashboards con indicadores clave: tasa de desvíos, inspecciones pendientes, vencimientos.",
  },
  {
    icon: "Gauge",
    title: "Mediciones ambientales",
    description:
      "Registrá mediciones de ruido, iluminación, temperatura y compará contra límites legales.",
  },
  {
    icon: "GraduationCap",
    title: "Capacitaciones",
    description:
      "Cargá cursos, asigná asistentes, registrá firmas digitales y generá certificados.",
  },
  {
    icon: "HeartPulse",
    title: "Exámenes médicos",
    description:
      "Controlá vencimientos de exámenes preocupacionales, periódicos y de egreso.",
  },
  {
    icon: "Smartphone",
    title: "100% mobile",
    description:
      "Toda la información disponible desde el celular. Ideal para recorridas e inspecciones en campo.",
  },
  {
    icon: "Building2",
    title: "Multi-establecimiento",
    description:
      "Gestioná múltiples establecimientos o sucursales desde una sola cuenta. Datos consolidados al instante.",
  },
  {
    icon: "Download",
    title: "Exportación y reportes",
    description:
      "Exportá informes en PDF listos para presentar a la ART o en auditorías.",
  },
  {
    icon: "Shield",
    title: "Normativa argentina",
    description:
      "Checklists y registros basados en la Ley 19.587, el Dec. 351/79 y resoluciones SRT.",
  },
  {
    icon: "BellRing",
    title: "Seguimiento de incidentes",
    description:
      "Recibí notificaciones por email y mensajes en el celular ante cada incidente. Seguí el estado hasta su resolución sin perder nada de vista.",
  },
  {
    icon: "ClipboardCheck",
    title: "RGRL y checklists",
    description:
      "Incluye el RGRL completo (161 ítems) y todos los cuestionarios requeridos por la ley argentina. Personalizá los existentes o creá checklists nuevos para cada caso.",
  },
];

export const STEPS = [
  {
    number: "01",
    title: "Cargá tu empresa",
    description:
      "Configurá establecimientos, sectores, puestos y equipos en minutos. Importá datos desde Excel si ya los tenés.",
  },
  {
    number: "02",
    title: "Tu equipo escanea y registra",
    description:
      "Cada operario escanea el QR del equipo o sector y completa inspecciones, reporta desvíos o firma capacitaciones.",
  },
  {
    number: "03",
    title: "Vos ves todo en tiempo real",
    description:
      "Dashboards actualizados al instante. Alertas automáticas. Reportes listos para la ART con un clic.",
  },
];

export const BENEFITS = [
  {
    title: "Operación diaria",
    subtitle: "Para quienes están en el día a día de la operación",
    icon: "HardHat",
    benefits: [
      "Inspecciones desde el celular en segundos",
      "Reportá desvíos con foto y ubicación al instante",
      "Alertas automáticas de vencimientos",
      "Firma digital de capacitaciones y entregas de EPP",
      "Menos tiempo en Excel, más tiempo en la operación",
    ],
  },
  {
    title: "Gestión y visibilidad",
    subtitle: "Para quienes necesitan ver el panorama completo",
    icon: "BarChart3",
    benefits: [
      "Dashboards en tiempo real con indicadores clave",
      "Visión consolidada de todos tus establecimientos",
      "Reportes listos para la ART con un clic",
      "Trazabilidad completa de cada acción",
      "Datos para tomar decisiones informadas",
    ],
  },
  {
    title: "Documentación y auditoría",
    subtitle: "Para cuando llega la ART o la auditoría interna",
    icon: "ShieldCheck",
    benefits: [
      "Documentación completa y organizada",
      "Historial de inspecciones con evidencia",
      "Registros de capacitaciones con firmas",
      "Mediciones ambientales contra límites legales",
      "Exportación en PDF lista para presentar",
    ],
  },
];

export const COMPLIANCE_ITEMS = [
  {
    title: "Ley 19.587",
    description: "Ley de Higiene y Seguridad en el Trabajo. Marco legal general.",
    icon: "Scale",
  },
  {
    title: "Decreto 351/79",
    description: "Reglamentación de la Ley 19.587. Requisitos técnicos específicos.",
    icon: "FileText",
  },
  {
    title: "Res. SRT 299/11",
    description: "Provisión de elementos de protección personal. Registro obligatorio.",
    icon: "HardHat",
  },
  {
    title: "Res. SRT 463/09",
    description:
      "Relevamiento General de Riesgos Laborales. Formulario obligatorio ante la ART.",
    icon: "Activity",
  },
  {
    title: "Cobertura ART",
    description:
      "Documentación completa para presentar ante tu aseguradora de riesgos del trabajo.",
    icon: "ShieldCheck",
  },
];

export const CASE_STUDIES = [
  {
    // TODO(founder): confirmar con el cliente si se puede publicar el nombre
    // de la empresa. Mientras tanto se muestra de forma anónima.
    company: "Empresa industrial de Neuquén",
    industry: "Industria",
    employees: "60 empleados",
    summary:
      "Reemplazó las planillas de Excel y los reportes por WhatsApp con SHIPSAFE: inspecciones desde el celular, desvíos con seguimiento hasta el cierre y tableros en tiempo real para todo el equipo.",
    // TODO(founder): pedir un quote real al cliente. Mientras esté vacío,
    // la card muestra solo los hechos del caso, sin testimonio.
    quote: "",
    quoteRole: "Responsable de Seguridad e Higiene",
  },
];

// Precios públicos: solo los pisos "desde" de cada línea (pre-calificación).
// La matriz completa de planes vive en la guía interna de pricing — no
// publicarla. Enterprise nunca con tarifa de lista. Ajustar semestralmente
// por inflación (política interna: IPC con tope).
/**
 * ARS por USD para mostrar el equivalente al lado del precio.
 *
 * El precio de lista sigue siendo en pesos: hoy el 100% del tráfico pago y
 * prácticamente todo el pipeline es argentino, y a un comprador de acá el
 * dólar le agrega una cuenta mental en vez de sacársela. El equivalente en
 * USD está para el visitante de México, Chile o Colombia, que mirando pesos
 * argentinos no puede evaluar nada.
 *
 * Deliberadamente NO se detecta el país por IP: obligaría a renderizar el
 * sitio dinámico o a cambiar el precio en el cliente (con el parpadeo del
 * número equivocado), le daría a Google dos precios para una sola URL, y las
 * IP fallan con VPN y datos móviles. Mostrar las dos monedas a todo el mundo
 * cuesta una línea y no rompe nada.
 *
 * Se actualiza acá y en DASHBOARD_ARS_POR_USD (lib/dashboard/metas.ts).
 *
 * El fallback es el que termina viviendo en producción, porque la variable no
 * está seteada en ningún entorno: si solo se cambia el .env local, el sitio
 * publicado sigue convirtiendo con el número viejo. Por eso el valor vigente
 * va acá, y la variable queda para corregirlo sin redeployar.
 * 1570 ARS/USD — confirmado por José el 16/09/2026.
 */
export const ARS_POR_USD = Number(process.env.NEXT_PUBLIC_ARS_POR_USD ?? 1570);

/** "Desde $90.000" → "≈ USD 60". `null` si el precio no es una cifra. */
export function equivalenteUsd(precio: string): string | null {
  const digitos = precio.replace(/[^\d.]/g, "").replace(/\./g, "");
  if (!digitos) return null;
  const ars = Number(digitos);
  if (!Number.isFinite(ars) || ars <= 0) return null;
  const usd = Math.round(ars / ARS_POR_USD);
  return `≈ USD ${new Intl.NumberFormat("es-AR").format(usd)}`;
}

export const PRICING = {
  // Copy del bloque de precios de la HOME. A propósito sin cifras: la home es
  // tráfico frío de orgánico que todavía está entendiendo la categoría, y una
  // tabla de 3 planes ahí anclaba el precio antes de que se entienda el valor
  // (además de duplicar /precios, que es la página que rankea para eso).
  // Las cifras viven en /precios; acá solo pre-calificamos y derivamos.
  teaser: {
    title: "¿Cuánto sale?",
    body:
      "Depende de dos cosas: cuántas sucursales tenés y cuántos supervisores o técnicos de HSE lo van a usar. Los operarios no se cobran. Contanos eso en la demo y te pasamos el número el mismo día, sin vueltas.",
    note:
      "Es mensual y te podés dar de baja cuando quieras. Si pagás por año, tenés entre 15% y 20% de descuento.",
  },
  disclaimer:
    "Precios orientativos en pesos argentinos, según cantidad de sucursales y de usuarios de HSE (supervisores y técnicos). Los operarios no se cobran. El equivalente en dólares es de referencia, al tipo de cambio del día. Pagando anual obtenés entre 15% y 20% de descuento. Te pasamos la propuesta concreta el mismo día de la demo.",
  tiers: [
    {
      id: "profesional",
      name: "Profesional",
      target:
        "Para técnicos y consultores de seguridad e higiene que atienden sus propios clientes, o PyMEs muy chicas",
      price: "Desde $90.000",
      priceDetail: "por mes, incluye hasta 3 empresas-cliente",
      features: [
        "Hasta 3 empresas-cliente con datos separados",
        "Checklists con QR, capacitaciones y gestión de desvíos",
        "RGRL completo (161 ítems)",
        "Reporte mensual incluido",
        "Onboarding con video y soporte por email",
      ],
      cta: { label: "Conocé el programa", href: "/consultores" },
      highlighted: false,
      badge: null as string | null,
    },
    {
      id: "empresa",
      name: "Empresa",
      target:
        "Para empresas de industria, energía, logística y servicios",
      price: "Desde $400.000",
      priceDetail: "por mes, según sucursales y usuarios de HSE + setup inicial único",
      features: [
        "Acceso de gerencia y resumen mensual automático por mail",
        "5 sucursales y 3 usuarios de HSE (supervisores o técnicos)",
        "Operarios sin límite: entran con su documento, sin usuario ni mail",
        "Desvíos con fotos y línea de tiempo hasta el cierre",
        "Reporte mensual con el progreso de tu gestión",
        "Onboarding asistido y soporte por WhatsApp",
      ],
      cta: { label: "Hablemos de tu operación", href: "/#contacto" },
      highlighted: true,
      badge: "Más elegido" as string | null,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      target:
        "Para empresas grandes y holdings: muchas sucursales, equipos de HSE más grandes, requisitos corporativos",
      price: "A medida",
      priceDetail: "propuesta tras una reunión de descubrimiento",
      features: [
        "Todo lo de la línea Empresa, sin límites",
        "SSO corporativo e integraciones (SAP, Active Directory)",
        "White-label con tu marca",
        "SLA 24/7 y account manager dedicado",
        "Implementación white-glove multi-establecimiento",
      ],
      cta: { label: "Coordiná una reunión", href: CTAS.whatsapp.url },
      highlighted: false,
      badge: null as string | null,
    },
  ],
};

export const PRICING_FAQS = [
  {
    question: "¿Se cobra por operario?",
    answer:
      "No. Los operarios no se cuentan ni se cobran, sean 20 o 500: escanean el QR o firman con su documento, sin usuario ni mail. Se cobra por sucursal y por usuario de HSE.",
  },
  {
    question: "¿Qué define el precio final?",
    answer:
      "Dos variables: la cantidad de sucursales (plantas, bases, obras o establecimientos) y la cantidad de usuarios de HSE, que son los supervisores y técnicos de seguridad e higiene. En Enterprise se suman los requisitos corporativos, como integraciones o white-label. Con esos datos te pasamos una propuesta concreta el mismo día de la demo.",
  },
  {
    question: "¿Puedo probarlo antes de contratar?",
    answer:
      "Sí. Después de la demo te ofrecemos una prueba guiada de 7 días con onboarding incluido: cargás tus equipos reales, lo usás en tu operación y ahí decidís.",
  },
  {
    question: "¿La implementación está incluida?",
    answer:
      "En la línea Empresa la puesta en marcha se cubre con un setup inicial único que incluye onboarding, carga inicial de equipos y configuración de checklists. En la línea Profesional el onboarding es con video guiado o asistido según el plan.",
  },
  {
    question: "¿Hay permanencia mínima?",
    answer:
      "No. La suscripción es mensual y podés darte de baja cuando quieras. Si pagás anual por adelantado, obtenés entre 15% y 20% de descuento según la línea.",
  },
  {
    question: "¿Tienen un plan para consultores de seguridad e higiene?",
    answer:
      "Sí. La línea Profesional arranca en $90.000 por mes e incluye hasta 3 empresas-cliente con datos separados; el plan superior llega a 5. Conocé los detalles en la página del Programa de Consultores.",
  },
];

export const PROVINCIAS = [
  "Buenos Aires",
  "CABA",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego",
  "Tucumán",
];

export const CONSULTORES = {
  hero: {
    badge: "Programa de consultores",
    title: "Gestioná todos tus clientes desde una sola cuenta",
    description:
      "Sumá SHIPSAFE a tu consultora de SST: cada empresa-cliente con sus datos separados, sus inspecciones y sus reportes. Vos cobrás tu servicio profesional; nosotros te damos la herramienta para hacerlo en una fracción del tiempo.",
    cta: "Aplicar al programa",
  },
  pains: [
    "Tenés un Excel distinto por cada cliente y armás cada informe a mano, todos los meses.",
    "Cuando la ART le pide documentación a un cliente, salís a perseguir planillas, fotos y firmas por WhatsApp.",
    "Podrías atender más clientes, pero el tiempo administrativo te pone el techo.",
  ],
  steps: [
    {
      number: "01",
      title: "Aplicás al programa",
      description:
        "Completás el formulario con tu matrícula y cuántas empresas gestionás hoy. Te contactamos en menos de 24 horas.",
    },
    {
      number: "02",
      title: "Te damos de alta y migramos tus clientes",
      description:
        "Configuramos tu cuenta de consultor y te acompañamos a cargar cada empresa-cliente con sus sucursales, equipos y checklists.",
    },
    {
      number: "03",
      title: "Elegís el plan según tu cartera",
      description:
        "Una sola suscripción mensual que incluye hasta 3 empresas-cliente; si gestionás más, el plan superior llega a 5.",
    },
  ],
  pricing: {
    price: "Desde $90.000",
    priceDetail: "por mes, incluye hasta 3 empresas-cliente",
    note: "¿Gestionás más clientes? El plan Advanced Pro incluye hasta 5 empresas por $170.000/mes. Pagando anual, 15% de descuento.",
  },
  programNote:
    "El programa tiene cupos limitados: estamos sumando a los primeros consultores y acompañamos personalmente la puesta en marcha de cada uno.",
};

export const FAQS = [
  {
    question: "¿Necesito instalar algo en los celulares de los operarios?",
    answer:
      "No. SHIPSAFE funciona desde el navegador del celular. No necesitás descargar ninguna app. El operario escanea un código QR y accede directamente.",
  },
  {
    question: "¿Puedo importar mis datos actuales desde Excel?",
    answer:
      "Sí. Tenemos herramientas de importación masiva para equipos, operarios, sectores y datos históricos. Te acompañamos en el proceso de migración.",
  },
  {
    question: "¿Me sirve para trabajar con la normativa SRT?",
    answer:
      "SHIPSAFE incluye los checklists y cuestionarios que se usan en Argentina (RGRL, entregas de EPP, mediciones, capacitaciones) y genera reportes en PDF listos para presentar. Es una herramienta para ordenar, centralizar y documentar tu gestión: el cumplimiento normativo sigue siendo responsabilidad de cada empresa y de su responsable de seguridad e higiene.",
  },
  {
    question: "¿Funciona sin conexión a internet?",
    answer:
      "SHIPSAFE requiere conexión para sincronizar datos. Sin embargo, estamos trabajando en modo offline para inspecciones en zonas sin cobertura.",
  },
  {
    question: "¿Cuánto tiempo lleva implementarlo?",
    answer:
      "La configuración básica lleva menos de un día. Podés cargar tu empresa, establecimientos y sectores en minutos. La importación de datos históricos puede llevar unos días dependiendo del volumen.",
  },
  {
    question: "¿Mis datos están seguros?",
    answer:
      "Sí. Usamos encriptación en tránsito y en reposo. Los datos se almacenan en servidores seguros con backups automáticos diarios. Cumplimos con las mejores prácticas de seguridad de la información.",
  },
  {
    question: "¿Puedo gestionar múltiples empresas como consultor?",
    answer:
      "Sí. La línea Profesional permite gestionar hasta 5 empresas-cliente desde una sola cuenta, con datos y accesos independientes por cliente y reportes mensuales incluidos para presentar a cada uno.",
  },
  {
    question: "¿Cómo puedo ver SHIPSAFE en acción?",
    answer:
      "Agendá una demo con nuestro equipo y te mostramos la plataforma funcionando con datos reales. También podés escribirnos por WhatsApp para resolver cualquier duda.",
  },
  {
    question:
      "¿Qué software usan los profesionales de seguridad e higiene en Argentina?",
    answer:
      "Los profesionales de seguridad e higiene laboral en Argentina están migrando de planillas Excel a software especializado como SHIPSAFE. Un sistema de gestión de seguridad e higiene permite digitalizar inspecciones, gestionar desvíos, controlar vencimientos y generar reportes para la ART de forma automática.",
  },
  {
    question: "¿SHIPSAFE reemplaza a una app de seguridad industrial?",
    answer:
      "SHIPSAFE funciona como una app de seguridad industrial completa, accesible desde el navegador del celular sin necesidad de descarga. Cubre inspecciones con QR, gestión de desvíos, capacitaciones, mediciones ambientales y todo lo que necesitás para la gestión de seguridad e higiene laboral en planta.",
  },
];

/**
 * Imagen para compartir por defecto. Va en el openGraph de cada página: el
 * openGraph de una página reemplaza entero al del layout, así que si no se
 * repite acá, LinkedIn y WhatsApp muestran el link sin foto.
 */
export const OG_IMAGE = {
  url: "/og-shipsafe.png",
  width: 1200,
  height: 630,
  alt: "SHIPSAFE, software de gestión SST (seguridad e higiene laboral)",
};

export const ARTICLES = [
  {
    slug: "software-seguridad-higiene-vs-excel",
    title: "Software de Seguridad e Higiene vs Excel: Comparativa Completa",
    description:
      "Descubrí por qué las plantas industriales en Argentina están dejando Excel para gestionar seguridad e higiene. Comparativa real de funcionalidades, riesgos y costos.",
    datePublished: "2026-04-13",
    dateModified: "2026-04-13",
    relatedSlugs: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
  },
  {
    slug: "ley-19587-guia-completa",
    title: "Ley 19.587 de Higiene y Seguridad en el Trabajo: qué dice, artículo por artículo",
    seoTitle: "Ley 19.587 de Higiene y Seguridad: resumen por artículo y decretos",
    description:
      "Qué dice la Ley 19.587 de Higiene y Seguridad en el Trabajo: ámbito, objetivos, obligaciones del empleador (arts. 8 y 9) y del trabajador (art. 10), los decretos que la reglamentan y las resoluciones de la SRT que se usan todos los días.",
    datePublished: "2026-04-13",
    dateModified: "2026-12-22",
    relatedSlugs: ["rgrl-relevamiento-general-de-riesgos-laborales", "software-seguridad-e-higiene-argentina"],
  },
  {
    slug: "que-es-srt-argentina",
    title: "¿Qué es la SRT? Guía de Cumplimiento para Empresas en Argentina",
    // Búsquedas reales (Search Console, ago-nov 2026): "que es srt", "srt argentina",
    // "superintendencia de riesgos del trabajo", "que significa srt".
    seoTitle: "Qué es la SRT (Superintendencia de Riesgos del Trabajo)",
    description:
      "Qué es la Superintendencia de Riesgos del Trabajo (SRT), qué controla, qué les exige a las empresas en Argentina y cómo cumplir con sus resoluciones.",
    datePublished: "2026-04-13",
    dateModified: "2026-04-13",
    relatedSlugs: ["ley-19587-guia-completa", "software-seguridad-higiene-vs-excel"],
  },
  {
    slug: "gestion-desvios-seguridad-industrial",
    title: "Gestión de desvíos de seguridad: los 6 estados, quién cierra y planilla",
    seoTitle: "Gestión de desvíos de seguridad: 6 estados y planilla Excel",
    description:
      "Cómo seguir un desvío de seguridad desde que se detecta hasta que se cierra: los seis estados, por qué el que lo arregla no lo cierra, qué medir y una planilla de registro de desvíos en Excel.",
    datePublished: "2026-04-13",
    dateModified: "2026-11-17",
    relatedSlugs: ["app-inspecciones-seguridad-qr", "software-seguridad-higiene-vs-excel"],
  },
  {
    slug: "mejores-software-seguridad-higiene-argentina",
    title: "Mejores Software de Seguridad e Higiene en Argentina (2026)",
    description:
      "Comparativa de software de seguridad e higiene en Argentina (SHIPSAFE, Previnnova, SE Higiene, Gestión SySO, SystemIdea, Genesis y más): para quién sirve cada uno, precios y qué mirar antes de elegir.",
    datePublished: "2026-06-10",
    dateModified: "2026-12-22",
    relatedSlugs: ["software-seguridad-higiene-vs-excel", "software-sg-sst"],
  },
  {
    slug: "software-sg-sst",
    // 13/11/2026: pasó a ser la página de Colombia (antes hablaba de Argentina con un término colombiano).
    title: "Software SG-SST para empresas en Colombia",
    seoTitle: "Software SG-SST en Colombia: Decreto 1072 y Resolución 0312",
    description:
      "Qué tiene que resolver un software SG-SST según el Decreto 1072 de 2015 y la Resolución 0312 de 2019, y cómo se lleva la gestión desde el celular en operaciones con varias sedes.",
    datePublished: "2026-06-10",
    dateModified: "2026-11-13",
    relatedSlugs: ["mejores-software-sg-sst-colombia", "software-seguridad-industrial-mexico", "app-inspecciones-seguridad-qr"],
  },
  {
    slug: "app-inspecciones-seguridad-qr",
    title: "App de Inspecciones de Seguridad con QR para Planta Industrial",
    // Búsquedas reales: "app inspectores seguridad e higiene", "software inspectores seguridad e higiene".
    seoTitle: "App de inspecciones de seguridad e higiene con QR",
    description:
      "Cómo se inspeccionan equipos, vehículos y sectores con QR desde el celular: se escanea, se completa el checklist y lo que está mal queda como desvío con responsable.",
    datePublished: "2026-06-10",
    dateModified: "2026-11-13",
    relatedSlugs: ["gestion-desvios-seguridad-industrial", "software-seguridad-higiene-paraguay"],
  },
  {
    slug: "software-seguridad-higiene-industria-alimenticia",
    title: "Software de Seguridad e Higiene para la Industria Alimenticia",
    description:
      "Gestión de seguridad e higiene laboral en plantas de alimentos: riesgos específicos, normativa, BPM y cómo digitalizar inspecciones y desvíos sin papel.",
    datePublished: "2026-06-10",
    dateModified: "2026-06-10",
    relatedSlugs: ["app-inspecciones-seguridad-qr", "software-seguridad-higiene-vs-excel"],
  },
  {
    slug: "software-seguridad-higiene-metalurgica",
    title: "Software de Seguridad e Higiene para la Industria Metalúrgica",
    description:
      "Riesgos de la industria metalúrgica y cómo un software de seguridad e higiene ayuda a gestionar EPP, mediciones de ruido, trabajos en caliente y cumplimiento SRT.",
    datePublished: "2026-06-10",
    dateModified: "2026-06-10",
    relatedSlugs: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
  },
  {
    slug: "software-seguridad-e-higiene-argentina",
    title: "Software de seguridad e higiene para empresas en Argentina",
    seoTitle: "Software de seguridad e higiene en Argentina: inspecciones, EPP y RGRL",
    description:
      "Qué tiene que registrar un software de seguridad e higiene en Argentina: inspecciones, desvíos, constancia de EPP de la Res. SRT 299/11, permisos y la evidencia para el RGRL, en todas las sedes.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    relatedSlugs: ["rgrl-relevamiento-general-de-riesgos-laborales", "mejores-software-seguridad-higiene-argentina", "software-seguridad-industrial-varias-plantas"],
  },
  {
    slug: "rgrl-relevamiento-general-de-riesgos-laborales",
    title: "RGRL: qué es el Relevamiento General de Riesgos Laborales y cuándo se presenta",
    seoTitle: "RGRL: qué es, cuándo se presenta y plantilla Excel de 161 ítems",
    description:
      "Relevamiento General de Riesgos Laborales (RGRL): qué dicen las Res. SRT 463/09, 529/09 y 25/2018, cuándo se presenta ante la ART y plantilla en Excel con los 161 ítems del Dec. 351/79 por sección.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    relatedSlugs: ["software-seguridad-e-higiene-argentina", "registro-entrega-epp", "formato-inspeccion-de-extintores"],
  },
  {
    slug: "matriz-de-riesgos-argentina",
    title: "Matriz de riesgos en Argentina: qué pide la Res. SRT 905/15 y plantilla en Excel",
    seoTitle: "Matriz de riesgos de higiene y seguridad en Argentina (Res. SRT 905/15)",
    description:
      "La matriz de riesgos en Argentina: el análisis por puesto del Mapa de Riesgos que pide la Res. SRT 905/2015, cómo se arma, cómo se conecta con el RGRL y la capacitación, y plantilla en Excel.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    relatedSlugs: ["rgrl-relevamiento-general-de-riesgos-laborales", "arbol-de-causas-investigacion-de-accidentes", "software-seguridad-e-higiene-argentina"],
  },
  {
    slug: "programa-de-seguridad-res-51-97",
    title: "Programa de seguridad de obra (Res. SRT 51/97): qué lleva y plantilla en Excel",
    seoTitle: "Programa de seguridad Res. SRT 51/97: contenido, 35/98, 319/99 y plantilla",
    description:
      "Cuándo hace falta el programa de seguridad de la Res. SRT 51/97, qué lleva según el Anexo I, quién lo firma, el programa único de la 35/98 y las obras cortas de la 319/99. Con plantilla en Excel.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    relatedSlugs: ["software-seguridad-higiene-construccion", "rgrl-relevamiento-general-de-riesgos-laborales", "software-seguridad-e-higiene-argentina"],
  },
  {
    slug: "protocolo-medicion-ruido",
    title: "Protocolo de medición de ruido (Res. SRT 85/12): plantilla en Excel",
    seoTitle: "Protocolo de ruido Res. SRT 85/12: qué lleva y plantilla Excel",
    description:
      "Qué pide el protocolo de medición de ruido de la Res. SRT 85/2012, qué datos lleva cada punto de medición y una plantilla en Excel con los campos del instructivo y el vencimiento a 12 meses.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    relatedSlugs: ["protocolo-medicion-iluminacion", "rgrl-relevamiento-general-de-riesgos-laborales", "software-seguridad-e-higiene-argentina"],
  },
  {
    slug: "protocolo-medicion-iluminacion",
    title: "Protocolo de medición de iluminación (Res. SRT 84/12): plantilla en Excel",
    seoTitle: "Protocolo de iluminación Res. SRT 84/12: qué lleva y plantilla Excel",
    description:
      "Qué pide el protocolo de medición de iluminación de la Res. SRT 84/2012, cómo se verifica la uniformidad y una plantilla en Excel con los campos del instructivo y el cumplimiento de cada punto.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    relatedSlugs: ["protocolo-medicion-ruido", "rgrl-relevamiento-general-de-riesgos-laborales", "software-seguridad-e-higiene-argentina"],
  },
  {
    slug: "calculadora-carga-de-fuego",
    title: "Calculadora de carga de fuego (Decreto 351/79)",
    seoTitle: "Calculadora de carga de fuego online (Decreto 351/79)",
    description:
      "Calculá la carga de fuego en kg/m² de madera equivalente y el potencial extintor mínimo de los matafuegos, con el método y las tablas del Anexo VII del Decreto 351/79.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    relatedSlugs: ["formato-inspeccion-de-extintores", "rgrl-relevamiento-general-de-riesgos-laborales", "software-seguridad-e-higiene-argentina"],
  },
  {
    slug: "software-seguridad-industrial-varias-plantas",
    title: "Software de seguridad industrial para empresas con varias plantas o sucursales",
    seoTitle: "Software de seguridad industrial para varias plantas o sucursales",
    description:
      "Qué tiene que resolver un software de seguridad industrial cuando hay varias plantas, sucursales u obras: la misma inspección en todas las sedes, registro desde el celular, desvíos con seguimiento y vista consolidada.",
    datePublished: "2026-12-14",
    dateModified: "2026-12-14",
    relatedSlugs: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial", "software-seguridad-higiene-vs-excel"],
  },
  {
    slug: "software-seguridad-higiene-construccion",
    title: "Software de seguridad para construcción y contratistas",
    seoTitle: "Software de seguridad para construcción: obras y contratistas",
    description:
      "Qué pide la normativa de construcción en Argentina, México, Perú, Colombia y Chile, y cómo se llevan ATS, permisos de alto riesgo, inspecciones y desvíos en varias obras desde el celular.",
    datePublished: "2026-06-10",
    dateModified: "2026-12-02",
    relatedSlugs: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial", "plantillas-seguridad-e-higiene-excel"],
  },
  {
    slug: "software-seguridad-industrial-mexico",
    title: "Software de seguridad industrial para empresas en México",
    seoTitle: "Software de seguridad industrial en México (NOM-030 y NOM-019)",
    description:
      "Qué piden la NOM-030-STPS-2009 y la NOM-019-STPS-2011, qué registros tiene que sostener un software de seguridad industrial y cómo se resuelve en operaciones con varios centros de trabajo.",
    datePublished: "2026-11-13",
    dateModified: "2026-11-13",
    relatedSlugs: ["mejores-software-seguridad-industrial-mexico", "software-sg-sst", "app-inspecciones-seguridad-qr"],
  },
  {
    slug: "software-seguridad-ocupacional-guatemala",
    title: "Software de seguridad industrial y ocupacional para empresas en Guatemala",
    seoTitle: "Software de seguridad industrial y ocupacional en Guatemala",
    description:
      "Qué pide el Reglamento de Salud y Seguridad Ocupacional (Acuerdo Gubernativo 229-2014) en registros, revisiones y equipo de protección, y cómo se lleva la seguridad industrial desde el celular.",
    datePublished: "2026-11-13",
    dateModified: "2026-11-17",
    relatedSlugs: ["software-seguridad-higiene-paraguay", "gestion-desvios-seguridad-industrial"],
  },
  {
    slug: "software-seguridad-higiene-paraguay",
    title: "Software de seguridad industrial y salud ocupacional para empresas en Paraguay",
    seoTitle: "Software de seguridad industrial en Paraguay, en español",
    description:
      "Qué pide la Ley 5.804 a las empresas paraguayas y cómo se ordenan las inspecciones de seguridad industrial, las entregas de EPP y los desvíos en operaciones con sucursales, flota o acopios.",
    datePublished: "2026-11-13",
    dateModified: "2026-11-17",
    relatedSlugs: ["software-seguridad-ocupacional-guatemala", "app-inspecciones-seguridad-qr"],
  },
  {
    slug: "software-prevencion-de-riesgos-chile",
    title: "Software de prevención de riesgos para empresas en Chile",
    seoTitle: "Software de prevención de riesgos en Chile (DS 44)",
    description:
      "Qué pide el DS 44 sobre matriz de peligros, información antes de empezar a trabajar y derecho a interrumpir, y cómo se llevan la prevención de riesgos y la higiene y seguridad desde el celular en operaciones con varias faenas.",
    datePublished: "2026-11-16",
    dateModified: "2026-11-17",
    relatedSlugs: ["mejores-software-prevencion-de-riesgos-chile", "software-sst-peru", "app-inspecciones-seguridad-qr"],
  },
  {
    slug: "software-sst-peru",
    title: "Software de seguridad y salud en el trabajo para empresas en Perú",
    seoTitle: "Software SST en Perú: IPERC, ATS y Ley 29783",
    description:
      "Qué piden el reglamento de la Ley 29783 y los reglamentos de minería y construcción sobre IPERC y ATS, y cómo se registran en campo desde el celular.",
    datePublished: "2026-11-16",
    dateModified: "2026-11-16",
    relatedSlugs: ["mejores-software-sst-peru", "software-prevencion-de-riesgos-chile", "gestion-desvios-seguridad-industrial"],
  },
  {
    slug: "software-seguridad-salud-ocupacional-ecuador",
    title: "Software de seguridad y salud ocupacional para empresas en Ecuador",
    seoTitle: "Software de seguridad industrial y salud ocupacional en Ecuador",
    description:
      "Qué pide el Acuerdo Ministerial MDT-2024-196 sobre accidentes, EPP, archivo y registros, y cómo se lleva la seguridad industrial y la salud ocupacional desde el celular.",
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    relatedSlugs: ["gestion-desvios-seguridad-industrial", "software-sst-peru", "app-inspecciones-seguridad-qr"],
  },
  {
    slug: "calculadora-indices-accidentabilidad",
    title: "Calculadora de índices de accidentabilidad (Argentina, Colombia y Perú)",
    seoTitle: "Calculadora de índices de accidentabilidad y frecuencia",
    description:
      "Calcula el índice de frecuencia, gravedad, incidencia y accidentabilidad con la fórmula oficial de Argentina (SRT), Colombia (Res. 0312) y Perú (RM 050-2013-TR).",
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    relatedSlugs: ["indicadores-de-sst-excel", "arbol-de-causas-investigacion-de-accidentes", "gestion-desvios-seguridad-industrial", "software-sg-sst", "software-sst-peru"],
  },
  {
    slug: "arbol-de-causas-investigacion-de-accidentes",
    title: "Árbol de causas: cómo investigar un accidente, con generador y plantilla",
    seoTitle: "Árbol de causas: método, ejemplo y plantilla en Excel",
    description:
      "Cómo investigar un accidente con el árbol de causas: lista de hechos, cadena, conjunción y disyunción, ejemplo, generador para dibujar el árbol y plantilla en Excel.",
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    relatedSlugs: ["reporte-de-incidentes-y-accidentes", "calculadora-indices-accidentabilidad", "gestion-desvios-seguridad-industrial", "plantillas-seguridad-e-higiene-excel"],
  },
  {
    slug: "reporte-de-incidentes-y-accidentes",
    title: "Reporte de incidentes y accidentes de trabajo: formato y qué pide cada país",
    seoTitle: "Reporte de incidentes y accidentes de trabajo: formato en Excel",
    description:
      "Formato de reporte de incidentes y accidentes en Excel, qué datos lleva, plazos de notificación en México, Colombia, Perú, Chile y Argentina, y cómo seguir las medidas hasta el cierre.",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    relatedSlugs: ["arbol-de-causas-investigacion-de-accidentes", "indicadores-de-sst-excel", "gestion-desvios-seguridad-industrial"],
  },
  {
    slug: "indicadores-de-sst-excel",
    title: "Indicadores de SST: plantilla en Excel con las fórmulas de cada país",
    seoTitle: "Indicadores de SST en Excel: frecuencia, gravedad y gestión",
    description:
      "Plantilla de indicadores de seguridad y salud en el trabajo con las fórmulas oficiales de Argentina, Colombia y Perú, más indicadores de gestión: inspecciones, desvíos y capacitaciones.",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    relatedSlugs: ["calculadora-indices-accidentabilidad", "reporte-de-incidentes-y-accidentes", "gestion-desvios-seguridad-industrial"],
  },
  {
    slug: "registro-entrega-epp",
    title: "Registro de entrega de EPP: formato en Excel y qué pide cada país",
    seoTitle: "Registro de entrega de EPP: formato en Excel por país",
    description:
      "Formato para registrar cada entrega de EPP con la firma del trabajador y la fecha de reposición, con lo que piden México, Perú, Colombia, Chile y Argentina.",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    relatedSlugs: ["plantillas-seguridad-e-higiene-excel", "app-inspecciones-seguridad-qr", "formato-inspeccion-de-extintores"],
  },
  {
    slug: "formato-inspeccion-de-extintores",
    title: "Formato de inspección de extintores: checklist mensual e inventario",
    seoTitle: "Formato de inspección de extintores en Excel: checklist mensual",
    description:
      "Checklist mensual de extintores e inventario con vencimientos de mantenimiento y prueba hidráulica, con lo que piden la NOM-002-STPS-2010 y la norma argentina.",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    relatedSlugs: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial", "registro-entrega-epp"],
  },
  {
    slug: "reporte-actos-y-condiciones-inseguras",
    title: "Reporte de actos y condiciones inseguras: tarjeta y seguimiento en Excel",
    seoTitle: "Formato de reporte de actos y condiciones inseguras en Excel",
    description:
      "Tarjeta para reportar actos y condiciones inseguras y una hoja para seguir cada reporte hasta el cierre verificado, con lo que piden Perú y Colombia.",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    relatedSlugs: ["gestion-desvios-seguridad-industrial", "reporte-de-incidentes-y-accidentes", "indicadores-de-sst-excel"],
  },
  {
    slug: "permiso-de-trabajo-en-caliente",
    title: "Permiso de trabajo en caliente: formato y qué pide cada país",
    seoTitle: "Permiso de trabajo en caliente: formato en Excel",
    description:
      "Formato de permiso de trabajo en caliente para soldadura, corte y amolado: verificaciones, vigía, cierre y firmas, con lo que piden la NOM-027-STPS-2008 y el DS 024-2016-EM.",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    relatedSlugs: ["plantillas-seguridad-e-higiene-excel", "app-inspecciones-seguridad-qr", "reporte-actos-y-condiciones-inseguras"],
  },
  {
    slug: "plantillas-seguridad-e-higiene-excel",
    title: "Plantillas de seguridad e higiene y SST en Excel para descargar",
    seoTitle: "Plantillas de seguridad e higiene y SST en Excel",
    description:
      "Matriz de riesgos IPERC, ATS, permiso de trabajo, matriz de EPP, constancia de entrega de EPP, plan de emergencia, LOTO y checklists en Excel, con la norma de cada país.",
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    relatedSlugs: ["checklist-preuso", "calculadora-indices-accidentabilidad", "app-inspecciones-seguridad-qr"],
  },
  {
    slug: "checklist-preuso",
    title: "Checklist de preuso: vehículos, montacargas y herramientas",
    seoTitle: "Checklist de preuso: vehículos, montacargas y herramientas",
    description:
      "Qué controlar en el preuso de vehículos, montacargas, herramientas eléctricas y equipos, qué hacer con cada No OK y plantilla de checklist de preuso en Excel.",
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    relatedSlugs: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
  },
  {
    slug: "mejores-software-seguridad-industrial-mexico",
    title: "Mejores software de seguridad industrial en México (2026)",
    seoTitle: "Mejores software de seguridad industrial en México (2026)",
    description:
      "Comparativa de software de seguridad industrial y seguridad e higiene en México: para quién sirve cada uno, precios públicos y qué mirar antes de elegir.",
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    relatedSlugs: ["software-seguridad-industrial-mexico", "gestion-desvios-seguridad-industrial"],
  },
  {
    slug: "mejores-software-sg-sst-colombia",
    title: "Mejores software SG-SST en Colombia (2026)",
    seoTitle: "Mejores software SG-SST en Colombia (2026): comparativa",
    description:
      "Comparativa de software para el SG-SST en Colombia: para quién sirve cada uno, precios públicos y qué mirar antes de elegir según la Resolución 0312.",
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    relatedSlugs: ["software-sg-sst", "gestion-desvios-seguridad-industrial"],
  },
  {
    slug: "mejores-software-prevencion-de-riesgos-chile",
    title: "Mejores software de prevención de riesgos laborales en Chile (2026)",
    seoTitle: "Software de prevención de riesgos laborales en Chile (2026)",
    description:
      "Comparativa de software de prevención de riesgos laborales e higiene y seguridad en Chile: para quién sirve cada uno, precios públicos y qué mirar con el DS 44.",
    datePublished: "2026-11-17",
    dateModified: "2026-11-25",
    relatedSlugs: ["software-prevencion-de-riesgos-chile", "gestion-desvios-seguridad-industrial"],
  },
  {
    slug: "mejores-software-sst-peru",
    title: "Mejores software SST en Perú (2026)",
    seoTitle: "Mejores software SST en Perú (2026): comparativa",
    description:
      "Comparativa de software de seguridad y salud en el trabajo en Perú: para quién sirve cada uno, precios públicos y qué mirar para IPERC, ATS y Ley 29783.",
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    relatedSlugs: ["software-sst-peru", "gestion-desvios-seguridad-industrial"],
  },
];

export const FOOTER_LINKS = {
  producto: [
    { label: "Funcionalidades", href: "/#funcionalidades" },
    { label: "Beneficios", href: "/#beneficios" },
    { label: "Precios", href: "/precios" },
    { label: "Programa de Consultores", href: "/consultores" },
    { label: "FAQ", href: "/#faq" },
  ],
  recursos: [
    { label: "Software de seguridad e higiene (Argentina)", href: "/software-seguridad-e-higiene-argentina" },
    { label: "RGRL", href: "/rgrl-relevamiento-general-de-riesgos-laborales" },
    { label: "Calculadora de carga de fuego", href: "/calculadora-carga-de-fuego" },
    { label: "Mejores software de seguridad e higiene", href: "/mejores-software-seguridad-higiene-argentina" },
    { label: "Software SG-SST (Colombia)", href: "/software-sg-sst" },
    { label: "App de inspecciones con QR", href: "/app-inspecciones-seguridad-qr" },
    { label: "Software vs Excel", href: "/software-seguridad-higiene-vs-excel" },
    { label: "Guía Ley 19.587", href: "/ley-19587-guia-completa" },
    { label: "¿Qué es la SRT?", href: "/que-es-srt-argentina" },
    { label: "Gestión de desvíos", href: "/gestion-desvios-seguridad-industrial" },
  ],
  sectores: [
    { label: "Industria alimenticia", href: "/software-seguridad-higiene-industria-alimenticia" },
    { label: "Industria metalúrgica", href: "/software-seguridad-higiene-metalurgica" },
    { label: "Construcción", href: "/software-seguridad-higiene-construccion" },
    { label: "Varias plantas o sucursales", href: "/software-seguridad-industrial-varias-plantas" },
  ],
  legal: [
    { label: "Términos y condiciones", href: "/terminos" },
    { label: "Política de privacidad", href: "/politica-privacidad" },
    { label: "Anexo de tratamiento de datos", href: "/tratamiento-de-datos" },
    { label: "Botón de arrepentimiento", href: "/arrepentimiento" },
  ],
  contacto: [
    { label: "shipsoftwareteam@gmail.com", href: "mailto:shipsoftwareteam@gmail.com" },
    { label: "WhatsApp", href: CTAS.whatsapp.url },
  ],
};

/**
 * Identificación del proveedor. La Disposición 954/2025 y la Ley 24.240 piden
 * que el consumidor sepa con quién está contratando, sin tener que preguntarlo.
 *
 * NO hay sociedad: ShipSafe opera a nombre de una persona humana, y "ShipSafe"
 * es nombre de fantasía. Por eso el campo es `titular` y no `razonSocial`:
 * poner "Razón social" delante del nombre de una persona sería declarar una
 * sociedad que no existe. El CUIT de una persona humana empieza con 20, 23, 24
 * o 27, no con 30 o 33.
 *
 * Los valores arrancan VACÍOS a propósito. Un CUIT o un domicilio inventado en
 * una página legal es peor que no tener el dato: convierte una omisión en una
 * declaración falsa. El bloque del pie sólo se dibuja cuando `titular` y `cuit`
 * tienen contenido, así que hasta que se carguen los reales no se publica nada.
 */
export const PROVEEDOR = {
  /** Nombre y apellido como figuran en AFIP. */
  titular: "Jose Leon Caceres Musso",
  cuit: "20-44235751-0",
  /**
   * Domicilio comercial. Si es el domicilio particular, pensarlo dos veces:
   * publicarlo en el pie de un sitio indexado lo expone para siempre.
   */
  domicilio: "Rosario, Provincia de Santa Fe",
  email: "shipsoftwareteam@gmail.com",
  /**
   * Casilla que citan los tres documentos legales como canal de contacto y de
   * revocación. El art. 34 de la Ley 24.240 y la Disposición 954/2025 suponen
   * un canal que efectivamente recibe, así que esta dirección tiene que estar
   * viva: si deja de andar, la vía de revocación queda rota.
   *
   * Está acá y no escrita a mano en cada página para que cambiarla sea una
   * sola línea en los tres documentos y en /arrepentimiento.
   */
  emailLegal: "hello@shipsafe.lat",
};

/** True sólo cuando hay datos reales que mostrar. */
export const PROVEEDOR_IDENTIFICADO = Boolean(PROVEEDOR.titular && PROVEEDOR.cuit);

// TODO(founder): mantener estos stats siempre defendibles ante un comprador
// B2B que haga due diligence. Alternativas para el tercero cuando crezcan los
// números: "X operaciones digitalizadas" (real), "X registros de seguridad
// gestionados" (sacar del sistema).
export const STATS = [
  { icon: "Code2", value: 10, suffix: "+", label: "años en desarrollo de software" },
  { icon: "HardHat", value: 8, suffix: "+", label: "años en seguridad e higiene" },
  { icon: "Factory", value: 100, suffix: "%", label: "de clientes activos renovando" },
];

export const GA_MEASUREMENT_ID = "G-N285LPRVM1";

// Pixels de TikTok. Se cargan SOLO en la landing de campaña /prueba-gratis
// (destino de tráfico pago de TikTok Ads), no en todo el sitio. Al cargar
// varios, ttq.page() y ttq.track() disparan a todos automáticamente.
export const TIKTOK_PIXEL_IDS = [
  "D8UN64RC77U4L9S4U7EG",
  "D8V7G7JC77U6CH9FIGO0",
];

export const WEB3FORMS_KEY = "1870ccde-d48a-40e8-88ce-345015fb7572";

/**
 * Pixel de Meta. Se lee de env para no versionar el ID y poder tener uno
 * distinto en staging. Si está vacío, MetaPixel no renderiza nada.
 */
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
