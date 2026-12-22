/**
 * Plantillas descargables con formulario (02/12/2026).
 *
 * Experimento: las plantillas de /public/recursos se descargan dejando nombre,
 * mail de la empresa, empresa y país. El contacto entra a HubSpot con
 * ss_lead_magnet = "plantilla-<nombre>". Meta: 20 mails de empresa en 60 días.
 * Plan y medición: claude/experimento-plantillas-2026-12-02.md.
 *
 * Los archivos siguen en /public/recursos (sus direcciones no cambian, para no
 * romper links que ya circulan). Lo que cambia es el clic: PuertaPlantillas
 * intercepta cualquier enlace a /recursos/ en las páginas del sitio, incluidos
 * los artículos del blog que vienen de la base, y pide los datos antes.
 */

/** Archivos de /public/recursos que NO pasan por el formulario. */
const SIN_FORMULARIO = new Set([
  // Lead magnet del embudo de Meta: se entrega en /recurso/checklists-planta/gracias.
  "checklists-planta.pdf",
]);

/** Nombre a mostrar en el formulario. Si un archivo no está acá, se arma del nombre del archivo. */
const NOMBRES: Record<string, string> = {
  "arbol-de-causas": "Árbol de causas",
  "ats-plantilla": "Análisis de trabajo seguro (ATS / AST)",
  "bloqueo-y-etiquetado": "Bloqueo y etiquetado (LOTO)",
  "checklist-montacargas": "Checklist de montacargas",
  "checklist-preuso": "Checklist de preuso",
  "constancia-entrega-epp-res-299-11": "Constancia de entrega de EPP (Res. SRT 299/11)",
  "estandares-minimos-0312": "Estándares mínimos del SG-SST (Res. 0312)",
  "inspeccion-botiquin": "Inspección de botiquín",
  "matriz-de-epp": "Matriz de EPP",
  "matriz-de-riesgos": "Matriz de riesgos",
  "matriz-iperc-peru": "Matriz IPERC (Perú)",
  "permiso-de-trabajo": "Permiso de trabajo",
  "permiso-espacio-confinado": "Permiso de espacio confinado",
  "plan-de-emergencia": "Plan de emergencia",
  "registro-de-desvios": "Registro de desvíos",
  "reporte-de-incidentes": "Reporte de incidentes y accidentes",
  "indicadores-sst": "Indicadores de SST",
  "registro-entrega-epp": "Registro de entrega de EPP",
  "inspeccion-extintores": "Inspección de extintores",
  "reporte-actos-condiciones-inseguras": "Reporte de actos y condiciones inseguras",
  "permiso-trabajo-en-caliente": "Permiso de trabajo en caliente",
  "rgrl-relevamiento-general-de-riesgos-laborales": "RGRL: relevamiento de 161 ítems (Argentina)",
  "protocolo-medicion-ruido": "Protocolo de medición de ruido (Res. SRT 85/12)",
  "protocolo-medicion-iluminacion": "Protocolo de medición de iluminación (Res. SRT 84/12)",
  "programa-de-seguridad-res-51-97": "Programa de seguridad de obra (Res. SRT 51/97)",
};

export interface Plantilla {
  /** Valor que va a HubSpot en ss_lead_magnet. */
  id: string;
  nombre: string;
  href: string;
}

/**
 * Devuelve la plantilla si el enlace apunta a un archivo de /recursos que pasa
 * por el formulario, o null si no.
 */
export function plantillaDeHref(href: string): Plantilla | null {
  let path: string;
  try {
    path = new URL(href, "https://www.shipsafe.lat").pathname;
  } catch {
    return null;
  }
  const m = path.match(/^\/recursos\/([^/]+)$/);
  if (!m) return null;
  const archivo = decodeURIComponent(m[1]!);
  if (SIN_FORMULARIO.has(archivo)) return null;
  const base = archivo.replace(/\.[a-z0-9]+$/i, "").replace(/-shipsafe$/, "");
  const nombre = NOMBRES[base] ?? base.replace(/-/g, " ");
  return { id: `plantilla-${base}`, nombre, href: path };
}

export const PAISES = [
  { value: "Argentina", label: "Argentina" },
  { value: "Bolivia", label: "Bolivia" },
  { value: "Chile", label: "Chile" },
  { value: "Colombia", label: "Colombia" },
  { value: "Costa Rica", label: "Costa Rica" },
  { value: "Ecuador", label: "Ecuador" },
  { value: "El Salvador", label: "El Salvador" },
  { value: "Guatemala", label: "Guatemala" },
  { value: "Honduras", label: "Honduras" },
  { value: "México", label: "México" },
  { value: "Panamá", label: "Panamá" },
  { value: "Paraguay", label: "Paraguay" },
  { value: "Perú", label: "Perú" },
  { value: "República Dominicana", label: "República Dominicana" },
  { value: "Uruguay", label: "Uruguay" },
  { value: "Venezuela", label: "Venezuela" },
  { value: "Otro", label: "Otro" },
];

/** Código ISO de dos letras para Meta (solo se usa si algún día se manda el evento). */
export const PAIS_ISO: Record<string, string> = {
  Argentina: "ar", Bolivia: "bo", Chile: "cl", Colombia: "co", "Costa Rica": "cr",
  Ecuador: "ec", "El Salvador": "sv", Guatemala: "gt", Honduras: "hn", México: "mx",
  Panamá: "pa", Paraguay: "py", Perú: "pe", "República Dominicana": "do", Uruguay: "uy",
  Venezuela: "ve",
};

/**
 * Dominios de mail personal. No bloquean la descarga (muchas PyMEs industriales
 * usan Gmail): se marcan en HubSpot (ss_email_corporativo = no) y en el
 * formulario aparece un aviso para que use el de la empresa si lo tiene.
 */
export const DOMINIOS_PERSONALES = new Set([
  "gmail.com", "googlemail.com", "hotmail.com", "hotmail.com.ar", "hotmail.es", "hotmail.cl",
  "hotmail.com.mx", "outlook.com", "outlook.es", "outlook.com.ar", "live.com", "live.com.ar",
  "live.com.mx", "msn.com", "yahoo.com", "yahoo.com.ar", "yahoo.com.mx", "yahoo.es", "ymail.com",
  "icloud.com", "me.com", "aol.com", "proton.me", "protonmail.com", "gmx.com", "zoho.com",
]);

export function esMailPersonal(email: string): boolean {
  const dominio = email.trim().toLowerCase().split("@")[1] ?? "";
  return DOMINIOS_PERSONALES.has(dominio);
}
