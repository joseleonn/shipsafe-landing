/**
 * Copy y datos de la HOME (v3, 4/9/2026).
 *
 * Fuente: manifiesto-shipsafe.md (§2 el problema, §4 la tabla, §7 el próximo
 * paso) + el encuadre de PLATAFORMA INTEGRAL: no somos una app de inspecciones
 * para un técnico, somos el lugar donde trabaja toda la operación de SST.
 *
 * Reglas de copy (manifiesto §8): nombrar el problema antes que el producto,
 * frases cortas, sin adjetivos de folleto, nada que no hayamos hecho. Las
 * capturas son del producto real; si algo no existe, no se muestra.
 */
import { GESTION_OPCIONES } from "./calificacion";
import { RECORRIDOS, type PasoDef } from "./recorridos";
import { CAPTURAS_V4, RELLENOS } from "./capturas-v4";

export const CALENDLY_URL = "https://calendly.com/shipsoftwareteam/30min";
export const WHATSAPP_NUMBER = "5493413067158";
export const APP_URL = "https://app.shipsafe.lat";
/** El VSL del hero: https://youtu.be/Mec-tqEWNHo */
export const YOUTUBE_ID = "Mec-tqEWNHo";
/** Adonde apunta el QR de "Probalo por tu cuenta" hasta que exista un checklist público de prueba. */
export const PROBALO_URL = "/demo?utm_source=landing&utm_medium=qr&utm_campaign=probalo";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Menú del sitio. Cada ítem responde una pregunta distinta del que compra:
 * qué es, cómo funciona, a quién le funcionó, cuánto sale, soy consultor.
 *
 * Dos criterios que se aprendieron probando (07/09/2026):
 *  - El orden del menú sigue el orden real de la página. Antes "Plataforma"
 *    estaba primero y llevaba MÁS ABAJO que "Roles", que estaba segundo.
 *  - "Precios" apunta a la PÁGINA /precios, no al resumen de la home. La
 *    propia sección de la home dice "detalle de cada línea en la página de
 *    precios": mandar al resumen es hacerle dar dos pasos al que ya decidió
 *    que quiere ver el precio.
 *
 * "Roles" salió del menú: es un título de sección, no algo que alguien busque
 * en una barra. La sección sigue en la página, entre Plataforma y el flujo.
 */
export const NAV = [
  { label: "Plataforma", href: "#plataforma" },
  { label: "Clientes", href: "#caso" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Precios", href: "/precios" },
  { label: "Blog", href: "/blog" },
  { label: "Consultores", href: "/consultores", quiet: true },
] as const;

export const HERO = {
  /**
   * La categoría que viaja (SST) va en el H1; el término local, que es lo que
   * busca el argentino, va en el eyebrow. HSE y SST por mercado se explican
   * en la FAQ, no acá.
   */
  eyebrow: "Software de seguridad e higiene",
  h1: "Seguridad y salud en el trabajo bajo control,",
  h1Accent: "incluso cuando tu operación está dispersa.",
  lede:
    "SHIPSAFE conecta lo que pasa en campo con lo que necesita saber la gestión: inspecciones, desvíos, EPP, capacitaciones, permisos y vencimientos en una sola plataforma. Con evidencia, seguimiento y trazabilidad, lista para demostrar cuando alguien la pide.",
  secondary: "Haz una inspección de prueba",
  /** Duración del VSL que se reproduce en el marco del hero. */
  videoDuration: "1:30",
  /** Escenarios en los que se reconoce el que llega: primero su operación, después el producto. */
  proof: [
    "Flota y vehículos",
    "Varias sucursales",
    "Frentes de trabajo",
    "Operaciones industriales",
  ],
  /** Los "eventos" que rotan sobre el escenario del hero: resumen de lo que el producto hace, no pantallas inventadas. */
  events: [
    { tone: "ok", title: "Inspección registrada", meta: "Camión IVECO · Frente Norte · con foto y firma" },
    { tone: "warn", title: "Desvío #503 para Mantenimiento", meta: "Prioridad alta · vence en 72 h" },
    { tone: "ok", title: "Permiso de trabajo aprobado", meta: "Trabajo en caliente · firmado a distancia" },
  ] as const,
};

export type Shot =
  | { kind: "browser"; src: string; url: string; alt: string; width: number; height: number }
  | { kind: "phone"; src: string; alt: string; width: number; height: number };

type BrowserShot = Extract<Shot, { kind: "browser" }>;
type PhoneShot = Extract<Shot, { kind: "phone" }>;
const B = (file: string, url: string, alt: string, width = 2000, height = 1047): BrowserShot => ({
  kind: "browser",
  src: `/screenshots/v3/${file}`,
  url,
  alt,
  width,
  height,
});
// Todas las capturas de celular son 390x844 a 2x (720x1560), con barra de estado.
const P = (file: string, alt: string): PhoneShot => ({
  kind: "phone",
  src: `/screenshots/v3/${file}`,
  alt,
  width: 720,
  height: 1560,
});

export const SHOTS = {
  // Capturas v5 (25/10/2026): interfaz actual de la app, cuenta demo.
  dashboard: { kind: "browser", src: "/screenshots/v5/dashboard.jpg", url: "app.shipsafe.lat/dashboard", alt: "Dashboard: desvíos activos, vencidos, checklists pendientes, equipos a revisar y permisos", width: 2400, height: 1248 } as BrowserShot,
  dashboardCharts: { kind: "browser", src: "/screenshots/v5/analytics.jpg", url: "app.shipsafe.lat/analytics", alt: "Análisis: conformidad de inspecciones, desvíos abiertos, incidentes y riesgo por sector", width: 2400, height: 1247 } as BrowserShot,
  desvios: B("desvios.jpg", "app.shipsafe.lat/desvios", "Listado de desvíos con equipo, sucursal, origen y checklist"),
  desvioDetalle: B("desvio-detalle.jpg", "app.shipsafe.lat/desvios/501", "Detalle de un desvío resuelto con historial de cambios"),
  permisos: B("permisos.jpg", "app.shipsafe.lat/permisos-trabajo", "Permisos de trabajo por tipo y estado"),
  permisoFirmas: B("permiso-firmas.jpg", "app.shipsafe.lat/permisos-trabajo/PTS-2026-0009", "Firmas e historial de un permiso de trabajo aprobado"),
  epp: B("epp.jpg", "app.shipsafe.lat/epp", "Entregas de EPP con estado de firma y constancia"),
  checklists: B("checklists.jpg", "app.shipsafe.lat/checklists", "Plantillas de checklists activas"),
  capacitaciones: B("capacitaciones.jpg", "app.shipsafe.lat/capacitaciones", "Capacitaciones con límite, duración y examen"),
  accidentes: B("accidentes-2col.jpg", "app.shipsafe.lat/accidentes", "Registro de accidentes con gravedad, estado y alerta de denuncia", 1420, 1047),
  mediciones: B("mediciones.jpg", "app.shipsafe.lat/mediciones", "Mediciones reglamentarias con norma, unidad y límite"),
  equipamiento: B("equipamiento.jpg", "app.shipsafe.lat/equipamiento", "Inventario de equipos con código, estado y vencimiento"),
  mapa: B("mapa.jpg", "app.shipsafe.lat/mapa", "Mapa de la organización: filtros y plan de control de riesgos", 1568, 1401),
  pChecklist: P("p-checklist.jpg", "Ejecución de un checklist de extintores desde el celular"),
  mDesvioDetalle: P("m-desvio-detalle.jpg", "Detalle de un desvío en el celular: problema, resolución e historial"),
  mEpp: P("m-epp.jpg", "Entregas de EPP en el celular"),
  mPermisos: P("m-permisos.jpg", "Permisos de trabajo en el celular"),
  mDesvios: P("m-desvios.jpg", "Desvíos en el celular"),
  mEquipamiento: P("m-equipamiento.jpg", "Equipamiento en el celular"),
};

export const ROLES = [
  {
    id: "operario",
    label: "Operario",
    icon: "hat",
    title: "Escanea el QR y registra en el lugar, en dos minutos",
    text: "El checklist de la empresa, no uno genérico. Sin app que instalar ni cuenta que crear en cada teléfono.",
    bullets: [
      "Preuso y postuso de vehículos, matafuegos, tableros, máquinas",
      "Si algo está NO OK, el desvío nace solo, con prioridad y plazo",
      "Firma la entrega de su EPP en el pañol, con conformidad",
    ],
    shot: SHOTS.pChecklist,
  },
  {
    id: "mantenimiento",
    label: "Mantenimiento",
    icon: "wrench",
    title: "Recibe el desvío con dueño y fecha. Lo cierra con la foto.",
    text: "Nadie lo persigue por WhatsApp: el desvío llega asignado, con prioridad y fecha límite.",
    bullets: [
      "Desvíos asignados, con historial de cambios y comentarios",
      "Permisos de trabajo de alto riesgo: se piden y se firman a distancia",
      "Equipos a revisar con vencimiento, sin salir a buscarlos",
    ],
    shot: SHOTS.mDesvioDetalle,
  },
  {
    id: "supervisor",
    label: "Supervisor de SST",
    icon: "shield",
    title: "Ve qué se hizo y qué no, en todos los frentes",
    text: "Desvíos, EPP por reponer, mediciones contra límites legales, capacitaciones vencidas, permisos pendientes. Todo con dueño, fecha y evidencia.",
    bullets: [
      "Vencimientos que avisan antes, no después",
      "Mapa de la organización: lo que las matrices exigen, cruzado con lo hecho",
      "Reportes en PDF listos para presentar",
    ],
    shot: SHOTS.desvios,
  },
  {
    id: "gerencia",
    label: "Gerencia",
    icon: "chart",
    title: "Un tablero honesto, sin armar nada a mano",
    text: "Desvíos, equipos, mapa de lesiones, top por sector. Y un resumen mensual que llega solo por mail.",
    bullets: [
      "KPIs de inspecciones, desvíos y mediciones sin Excel",
      "Varias sucursales o establecimientos, una sola vista",
      "Qué se había hecho, con fecha y firma, cuando alguien pregunta",
    ],
    shot: SHOTS.dashboardCharts,
  },
] as const;

/**
 * Un paso del recorrido de un módulo: una captura y la frase que la explica.
 * `label` es el nombre corto que va en el riel de pasos; queda vacío cuando el
 * módulo es una sola pantalla (los de configuración) y ahí no hay riel.
 */
export interface ModuleStep {
  label: string;
  text: string;
  shot: Shot;
}
export interface ModuleItem {
  id: string;
  title: string;
  /** Uno o varios pasos. Con uno solo el módulo se ve como antes. */
  steps: ModuleStep[];
}
export interface ModuleGroup {
  name: string;
  items: ModuleItem[];
}

/**
 * La base: cada módulo con su captura vieja (v3) como paso único. Es lo que
 * se ve mientras no estén todas las capturas nuevas de ese módulo.
 */
const MODULE_GROUPS_BASE: ModuleGroup[] = [
  {
    name: "Operación",
    items: [
      { id: "insp", title: "Inspecciones y checklists con QR", steps: [
        { label: "", text: "Los checklists los armas tú, desde cero o partiendo de plantillas listas (extintores, vehículos, andamios, tableros, EPP…). Preuso y postuso, asignados a cada equipo con su código QR.", shot: SHOTS.checklists },
      ] },
      { id: "exec", title: "Ejecución desde el celular", steps: [
        { label: "", text: "El operario escanea el QR, responde OK / NO OK / N/A, adjunta la foto y firma. Desde el navegador: sin app y sin cuenta que crear.", shot: SHOTS.pChecklist },
      ] },
      { id: "desv", title: "Desvíos con dueño y fecha", steps: [
        { label: "El listado", text: "Cada NO OK genera un desvío con equipo, sucursal, origen, prioridad y plazo.", shot: SHOTS.desvios },
        { label: "Adentro", text: "El problema, la resolución y el historial de quién tocó qué y cuándo.", shot: SHOTS.desvioDetalle },
        { label: "En el celular", text: "Lo mismo en el teléfono de mantenimiento, sin abrir la computadora.", shot: SHOTS.mDesvios },
      ] },
      { id: "desvm", title: "Seguimiento hasta el cierre", steps: [
        { label: "", text: "Del problema y de la resolución, con historial de cambios: quién lo abrió, quién lo resolvió, cuándo, y el link a la ejecución que lo originó.", shot: SHOTS.desvioDetalle },
      ] },
      { id: "perm", title: "Permisos de trabajo", steps: [
        { label: "", text: "Trabajo en caliente, en altura, espacio confinado. Borrador, pendiente, aprobado y en ejecución, con solicitante, ejecutante y autorizante.", shot: SHOTS.permisos },
      ] },
      { id: "firm", title: "Firmas y aprobaciones a distancia", steps: [
        { label: "", text: "Checklist de condiciones, firma del solicitante y del ejecutante, historial de estados. Se revisa y se aprueba desde otra sucursal, sin frenar la tarea.", shot: SHOTS.permisoFirmas },
      ] },
    ],
  },
  {
    name: "Personas y recursos",
    items: [
      { id: "epp", title: "Entregas de EPP con firma", steps: [
        { label: "", text: "Entregas individuales o masivas, pendientes de firma y firmadas, constancia en PDF. Catálogo, convenios y stock en la misma pantalla.", shot: SHOTS.epp },
      ] },
      { id: "eppm", title: "El pañol en el celular", steps: [
        { label: "", text: "El pañolero entrega, el operario firma en el momento con conformidad, y queda la constancia. Nada de planillas que se pierden.", shot: SHOTS.mEpp },
      ] },
      { id: "cap", title: "Capacitaciones", steps: [
        { label: "", text: "Programa anual, límite por capacitación, duración, asistencia y examen. Las legales, marcadas; las vencidas, a la vista.", shot: SHOTS.capacitaciones },
      ] },
      { id: "equ", title: "Equipamiento con QR y vencimientos", steps: [
        { label: "", text: "Inventario con código, tipo, sucursal, sector, estado y vencimiento. Exporta los QR, pégalos en cada equipo, y el checklist se abre desde ahí.", shot: SHOTS.equipamiento },
      ] },
    ],
  },
  {
    name: "Cumplimiento",
    items: [
      { id: "med", title: "Mediciones reglamentarias", steps: [
        { label: "", text: "Puesta a tierra, ruido, iluminación, carga térmica, agua, contaminantes, vibraciones, ergonomía: cada una con su resolución, su unidad y su límite.", shot: SHOTS.mediciones },
      ] },
      { id: "acc", title: "Accidentes e investigación", steps: [
        { label: "", text: "Registro con gravedad, tipo y estado de la investigación, con aviso de los plazos de denuncia. Con imágenes y análisis de causa raíz.", shot: SHOTS.accidentes },
      ] },
      { id: "mapa", title: "Matrices y mapa de la organización", steps: [
        { label: "", text: "Lo que las matrices de riesgo exigen, cruzado con lo que la empresa hizo: sin cumplir, vencidas, vencen en 30 días, por sector y por responsable.", shot: SHOTS.mapa },
      ] },
    ],
  },
  {
    name: "Gestión",
    items: [
      { id: "dash", title: "Lo que requiere atención, hoy", steps: [
        { label: "", text: "Desvíos activos y vencidos, checklists pendientes, equipos a revisar y permisos esperando autorización, con el botón para completar desde ahí.", shot: SHOTS.dashboard },
      ] },
      { id: "kpi", title: "Tableros para la gerencia", steps: [
        { label: "", text: "Desvíos por estado y prioridad, equipos por estado, mapa de lesiones, top de desvíos por sector. Sin armar nada a mano, y con resumen mensual por mail.", shot: SHOTS.dashboardCharts },
      ] },
      { id: "mob", title: "Todo también en el celular", steps: [
        { label: "", text: "La misma plataforma en el teléfono del supervisor: desvíos, permisos, equipos, EPP y tablero. Para recorrer la planta con los datos en la mano.", shot: SHOTS.mPermisos },
      ] },
    ],
  },
];

/**
 * Enciende el recorrido de un módulo solo cuando están TODAS sus capturas en
 * el inventario. Con una sola que falte, ese módulo sigue mostrando la
 * captura vieja: nunca se apunta a un archivo que no existe, y las capturas
 * se pueden ir subiendo de a tandas.
 *
 * Para regenerar el inventario después de agregar archivos:
 *
 *     node scripts/capturas.mjs
 */
function aPaso(d: PasoDef): ModuleStep {
  const [width, height] = CAPTURAS_V4[d.file];
  // Un relleno vive en otra carpeta (ver scripts/placeholders.mjs).
  const src = `/screenshots/${RELLENOS.has(d.file) ? "v4-rellenos" : "v4"}/${d.file}`;
  return {
    label: d.label,
    text: d.text,
    shot:
      d.kind === "phone"
        ? { kind: "phone", src, alt: d.alt, width, height }
        : { kind: "browser", src, url: d.url ?? "app.shipsafe.lat", alt: d.alt, width, height },
  };
}

/**
 * Una captura sirve si está en el inventario. Las de relleno
 * (scripts/placeholders.mjs) sirven solo mientras se trabaja: en el sitio
 * publicado se ignoran, así nunca sale al aire una pantalla que dice "falta la
 * captura". Con `npm run dev` se ven, que es para lo que están.
 */
const sirve = (file: string) =>
  Boolean(CAPTURAS_V4[file]) && (process.env.NODE_ENV !== "production" || !RELLENOS.has(file));

export const MODULE_GROUPS: ModuleGroup[] = MODULE_GROUPS_BASE.map((g) => ({
  ...g,
  items: g.items.map((it) => {
    const r = RECORRIDOS[it.id];
    const completo = r && r.length > 0 && r.every((d) => sirve(d.file));
    return completo ? { ...it, steps: r.map(aPaso) } : it;
  }),
}));

/**
 * Estandarización entre establecimientos. Hasta ahora vivía escondida en un
 * chip ("Multi-establecimiento") y en una línea del hero, y es de las cosas
 * más caras de resolver a mano en una empresa con varias sucursales.
 */
export const ESTANDAR = {
  plantilla: "Inspección mensual de extintores",
  sedes: [
    { name: "Casa central", meta: "34 equipos" },
    { name: "Planta Norte", meta: "58 equipos" },
    { name: "Base Neuquén", meta: "21 equipos" },
  ],
  cierre: "Los mismos ítems y el mismo criterio en cada sede",
  puntos: [
    { title: "La plantilla se arma una vez", text: "Después se usa en todos los establecimientos. Nadie la rehace en cada sucursal ni la interpreta a su manera." },
    { title: "Cada sucursal ve lo suyo", text: "Trabaja con sus equipos y sus desvíos. La gerencia mira las tres juntas en la misma vista." },
    { title: "Los números se pueden comparar", text: "Cuando las tres miden lo mismo, la diferencia entre ellas significa algo. Si cada una arma su propio checklist, no hay con qué." },
  ],
};

export const MODULE_CHIPS = [
  "ATS · análisis de trabajo seguro",
  "Instructivos",
  "Matriz de riesgos y plan de acción",
  "Multi-establecimiento",
  "Resumen mensual por mail",
  "Reportes y constancias en PDF",
  "Asistente con IA",
];

export const FLOW_TODAY =
  "Planilla en la camioneta, foto por WhatsApp, alguien lo anota el viernes y nadie sabe si se cerró.";

export const FLOW_STEPS = [
  { who: "Operario", icon: "hat", title: "Marca NO OK en el extintor de la camioneta", text: "Escaneó el QR, respondió el checklist, sacó la foto y firmó. Dos minutos, en el frente." },
  { who: "SHIPSAFE", icon: "zap", sys: true, title: "Nace el desvío #503", text: "Prioridad alta, fecha límite en 72 h, con el equipo, la sucursal y la evidencia ya cargados." },
  { who: "Mantenimiento", icon: "wrench", title: "Lo recibe, lo resuelve, sube la foto", text: "Lo ve en su celular, lo asigna a alguien de su equipo y lo cierra con la evidencia del cambio." },
  { who: "Supervisor de SST", icon: "shield", title: "Verifica y queda el histórico", text: "Quién, cuándo, con qué foto. Si alguien pregunta qué se había hecho, la respuesta tarda diez segundos." },
  { who: "Gerencia", icon: "chart", title: "Lo ve en el tablero, sin pedirlo", text: "Desvíos abiertos bajaron, el vencido ya no está, y el resumen del mes llega solo por mail." },
] as const;

/** Apertura de "La vieja forma y la nueva": el dolor que antes abría el hero. */
export const COMPARE_LEDE = {
  pain: "Cuando la operación crece, la información se dispersa: planillas en la camioneta, fotos por WhatsApp, un Excel por sucursal. Y el día que un cliente pide tu sistema para una licitación, una auditoría pide evidencia o la gerencia pide estadísticas,",
  hit: "hay que reconstruir todo a las corridas.",
};

export const COMPARE_ROWS = [
  ["Dónde se registra", "En papel, en el frente; se carga después, en la oficina", "En el celular, en el lugar, en el momento"],
  ["Quién consolida", "Una persona, a mano, los viernes", "Nadie: ya está consolidado"],
  ["Cuándo te enteras", "Cuando pides el dato, o cuando pasa algo", "Mientras pasa"],
  ["Qué prueba tienes", "Una carpeta que hay que salir a buscar", "El registro, con foto, fecha y firma"],
  ["Qué pasa con un desvío", "Se reporta y se pierde", "Tiene dueño, fecha y estado hasta que se cierra"],
  ["Qué pasa con un vencimiento", "Alguien se acuerda", "Avisa antes"],
  ["Costo de registrar", "Más alto que la tarea: no se hace", "Más bajo que la tarea: se hace"],
] as const;

export const TIERS = [
  {
    name: "Profesional",
    from: "Desde",
    price: "$90.000",
    unit: "/ mes",
    who: "Técnicos y consultores con sus propios clientes, o PyMEs muy chicas. Hasta 3 empresas-cliente con datos separados.",
    inc: ["Checklists con QR, capacitaciones y desvíos", "RGRL completo", "Reporte mensual incluido"],
    cta: { kind: "link", label: "Programa de consultores", href: "/consultores" },
    hi: false,
  },
  {
    name: "Empresa",
    from: "Desde",
    price: "$400.000",
    unit: "/ mes",
    who: "Industria, energía, logística y servicios. Incluye 5 sucursales y 3 usuarios de HSE, más un setup inicial único. Operarios sin límite.",
    inc: [
      "Todos los módulos: inspecciones, desvíos, permisos, EPP, capacitaciones, mediciones",
      "Desvíos con fotos y línea de tiempo hasta el cierre",
      "Acceso de gerencia y resumen mensual automático",
      "Onboarding asistido y soporte por WhatsApp",
    ],
    cta: { kind: "demo", label: "Agenda una demo" },
    hi: true,
  },
  {
    name: "Enterprise",
    from: "Propuesta",
    price: "A medida",
    unit: "",
    who: "Empresas grandes y holdings: muchas sucursales, equipos de HSE más grandes, requisitos corporativos.",
    inc: ["SSO e integraciones (SAP, Active Directory)", "White-label con tu marca", "SLA 24/7 y account manager"],
    cta: { kind: "whatsapp", label: "Coordina una reunión", message: "Hola, quiero coordinar una reunión por la línea Enterprise de SHIPSAFE" },
    hi: false,
  },
] as const;

export const PRICE_NOTES = ["Los operarios no se cobran: entran con su documento, sin usuario ni mail", "Mensual, sin permanencia", "Pagando por año, entre 15 % y 20 % de descuento", "Precio de lista en ARS; el equivalente en USD es orientativo"];

export const HOME_FAQS = [
  { q: "¿Hay que instalar algo en los celulares?", a: "No. Funciona desde el navegador: el operario escanea el QR y entra directo. No hay app que descargar ni cuentas que crear en cada teléfono." },
  { q: "¿Me sirve para auditorías y licitaciones?", a: "Sí. Cada registro queda con fecha, foto y firma, y los informes, las estadísticas de accidentes y el estado de EPP, capacitaciones y vencimientos salen de la plataforma en PDF, listos para presentar a un cliente, a una auditoría o a la aseguradora." },
  { q: "¿Es solo para inspecciones?", a: "No. Las inspecciones son la puerta de entrada porque las hace el que está en el frente, pero la plataforma cubre desvíos, permisos de trabajo, EPP, capacitaciones, mediciones, accidentes, equipamiento y vencimientos, con roles para cada persona de la operación." },
  { q: "¿Es lo mismo seguridad e higiene, SST y HSE?", a: "Son los nombres que recibe la misma gestión según dónde estés: seguridad e higiene en Argentina, seguridad y salud en el trabajo (SST) en México y buena parte de Latinoamérica, y HSE en empresas internacionales y Oil & Gas. SHIPSAFE es la misma plataforma en todos los casos, y como los checklists los arma cada empresa, se adaptan a su forma de trabajar." },
  { q: "¿Convive con SAP u otro ERP?", a: "Sí. SHIPSAFE no reemplaza al ERP: es la capa del día a día desde el celular. En la línea Enterprise hay integraciones (SAP, Active Directory) y SSO." },
  { q: "¿Puedo traer lo que ya tengo en Excel?", a: "Sí. Importación masiva de equipos, operarios, sectores e históricos. Te acompañamos en la migración para que el primer día ya tengas tu operación cargada." },
  { q: "¿Cuánto tarda en estar andando?", a: "La configuración básica, menos de un día: empresa, establecimientos, sectores y equipos. Importar históricos lleva unos días según el volumen." },
  { q: "¿Quién ve qué?", a: "Hay perfiles: el operario carga lo suyo, mantenimiento ve sus desvíos, el supervisor sigue todos los frentes y la gerencia ve el resumen. Los datos viajan y se guardan cifrados, con backups diarios." },
];

export const GESTION = GESTION_OPCIONES;

/**
 * Caso de éxito nombrado. SW Petrol (Service World Petrol) es cliente de
 * SHIPSAFE: servicios para la industria petrolera en Plottier, Neuquén.
 * `logo`: ruta en /public (ej. "/clientes/swpetrol.png"); con null se muestra
 * el nombre en texto. Datos de la empresa tomados de swpetrol.com.ar.
 */
export const CASE = {
  name: "SW Petrol",
  legal: "Service World Petrol",
  url: "https://swpetrol.com.ar/",
  where: "Plottier, Neuquén",
  sector: "Servicios para la industria petrolera",
  what: "Cuadrillas de soldadura, mantenimiento de flota pesada y de equipos de alta presión, pruebas hidráulicas y montaje en yacimiento.",
  size: "60 empleados, flota y frentes remotos",
  /** Para la franja de arriba (CaseStrip): lo mismo, en pastillas y en una línea. */
  facts: ["60 empleados", "Flota pesada", "Frentes remotos"],
  beforeShort: "Excel y un software interno que no prosperó, con la información repartida.",
  todayShort: "Inspecciones de flota, EPP y accidentología en un mismo lugar, con informes listos para auditorías y licitaciones.",
  logo: "/clientes/swpetrol.png" as string | null,
  /** Quién habla en el video del caso (MEDIA.testimonialVideo). */
  voz: {
    name: "Ramiro Márquez",
    role: "Licenciado y coordinador de Seguridad e Higiene",
    linkedin: "https://www.linkedin.com/in/lic-ramiromarquez/",
  },
  before:
    "Planillas Excel y un software interno hecho por un supervisor, que no prosperó. Necesitaban control sobre los EPP y algo que respaldara auditorías y licitaciones.",
  today:
    "Inspecciones de flota, entrega y stock de EPP, y accidentología con imágenes y causa raíz. Estadísticas de accidentes, control documental e informes listos para presentar.",
};

/**
 * Redes de SHIPSAFE. Cada una aparece en el pie solo si tiene URL.
 * TikTok y YouTube quedan en null hasta tener la cuenta.
 */
export const SOCIAL: { id: "linkedin" | "instagram" | "tiktok" | "youtube"; label: string; href: string | null }[] = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/shipsafeslat" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/ship.safe/" },
  { id: "tiktok", label: "TikTok", href: null },
  { id: "youtube", label: "YouTube", href: null },
];

export const FOOTER = {
  tag: "Plataforma de gestión de seguridad y salud en el trabajo para empresas de Latinoamérica. Un producto de Ship Software Team, Argentina.",
  producto: [
    { label: "Plataforma", href: "/plataforma" },
    { label: "Cómo funciona", href: "/#como-funciona" },
    { label: "Integraciones", href: "/plataforma#integraciones" },
    { label: "Casos", href: "/#caso" },
    { label: "Pruébalo", href: "/#probalo" },
    { label: "Precios", href: "/precios" },
  { label: "Blog", href: "/blog" },
    { label: "Programa de consultores", href: "/consultores" },
    { label: "Ingresar", href: APP_URL },
  ],
  recursos: [
    { label: "Blog", href: "/blog" },
    { label: "Plantillas en Excel", href: "/plantillas-seguridad-e-higiene-excel" },
    { label: "Indicadores de SST", href: "/indicadores-de-sst-excel" },
    { label: "Calculadora de índices", href: "/calculadora-indices-accidentabilidad" },
    { label: "Software vs. Excel", href: "/software-seguridad-higiene-vs-excel" },
    { label: "Guía Ley 19.587", href: "/ley-19587-guia-completa" },
    { label: "Inspecciones con QR", href: "/app-inspecciones-seguridad-qr" },
    { label: "Gestión de desvíos", href: "/gestion-desvios-seguridad-industrial" },
    { label: "Mejores software de SyH", href: "/mejores-software-seguridad-higiene-argentina" },
    { label: "Quiénes somos", href: "/equipo" },
  ],
  // Páginas por país (13/11/2026): Transagro llegó buscando en Google un proveedor en español.
  paises: [
    { label: "Argentina", href: "/mejores-software-seguridad-higiene-argentina" },
    { label: "México", href: "/software-seguridad-industrial-mexico" },
    { label: "Colombia", href: "/software-sg-sst" },
    { label: "Chile", href: "/software-prevencion-de-riesgos-chile" },
    { label: "Perú", href: "/software-sst-peru" },
    { label: "Paraguay", href: "/software-seguridad-higiene-paraguay" },
    { label: "Guatemala", href: "/software-seguridad-ocupacional-guatemala" },
    { label: "Ecuador", href: "/software-seguridad-salud-ocupacional-ecuador" },
  ],
  legal: [
    { label: "Términos y condiciones", href: "/terminos" },
    { label: "Política de privacidad", href: "/politica-privacidad" },
    { label: "Tratamiento de datos", href: "/tratamiento-de-datos" },
    { label: "Botón de arrepentimiento", href: "/arrepentimiento" },
  ],
};
