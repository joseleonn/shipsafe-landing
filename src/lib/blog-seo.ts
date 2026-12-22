/**
 * Ajustes SEO de los artículos del blog que no viven en la base.
 *
 * - tituloSeo: el <title> que ve Google. El título del artículo (H1) puede ser
 *   largo; Google corta el <title> cerca de los 60 caracteres, así que acá va
 *   una versión corta con la palabra clave adelante. Se le suma " | SHIPSAFE".
 * - recursos: slugs de ARTICLES (páginas fijas) que se muestran como
 *   "Artículos relacionados". Es el link interno hacia la landing del tema.
 * - blog: slugs de otros artículos del blog para enlazar entre sí.
 *
 * - pais: para el filtro y el orden por país de /blog. Sin pais cuenta como LATAM.
 *
 * Un artículo que no está acá funciona igual, con su título completo y sin
 * relacionados.
 */
/** Países de Latinoamérica para el filtro de /blog (código ISO, como lo manda Vercel). */
export const PAISES = {
  AR: "Argentina",
  BO: "Bolivia",
  CL: "Chile",
  CO: "Colombia",
  CR: "Costa Rica",
  EC: "Ecuador",
  SV: "El Salvador",
  GT: "Guatemala",
  HN: "Honduras",
  MX: "México",
  NI: "Nicaragua",
  PA: "Panamá",
  PY: "Paraguay",
  PE: "Perú",
  DO: "República Dominicana",
  UY: "Uruguay",
  VE: "Venezuela",
} as const;

export type CodigoPais = keyof typeof PAISES;

/** País al que apunta el artículo. "LATAM" = sirve para cualquiera. */
export type PaisBlog = CodigoPais | "LATAM";

export const NOMBRE_PAIS: Record<PaisBlog, string> = { ...PAISES, LATAM: "Latinoamérica" };

/** Página de categoría de cada país (ARTICLES). Cada artículo del blog de ese país la enlaza primero. */
export const PAGINA_PAIS: Partial<Record<CodigoPais, string>> = {
  AR: "mejores-software-seguridad-higiene-argentina",
  MX: "software-seguridad-industrial-mexico",
  CO: "software-sg-sst",
  CL: "software-prevencion-de-riesgos-chile",
  PE: "software-sst-peru",
  PY: "software-seguridad-higiene-paraguay",
  GT: "software-seguridad-ocupacional-guatemala",
  EC: "software-seguridad-salud-ocupacional-ecuador",
};

export const esCodigoPais = (v: string | null | undefined): v is CodigoPais =>
  typeof v === "string" && Object.prototype.hasOwnProperty.call(PAISES, v);

export interface AjusteSeo {
  pais?: PaisBlog;
  /** Imagen para compartir (og:image), ruta dentro de /public. Sin esto se usa /og-shipsafe.png. */
  imagen?: { url: string; width: number; height: number };
  tituloSeo?: string;
  /** meta description para Google, si conviene distinta de la bajada del artículo. */
  descripcionSeo?: string;
  recursos?: string[];
  blog?: string[];
  /**
   * Descargas que se muestran arriba del artículo (17/11/2026). Sirve para sumar
   * la plantilla a un artículo ya publicado sin tocar su texto en la base.
   * Los archivos van en public/recursos/.
   */
  descargas?: { texto: string; archivos: { label: string; href: string }[] };
}

export const AJUSTES_SEO: Record<string, AjusteSeo> = {
  "constancia-entrega-epp-res-srt-299-11": {
    pais: "AR",
    tituloSeo: "Constancia de entrega de EPP: formulario Res. SRT 299/11",
    descripcionSeo:
      "Formulario de constancia de entrega de ropa de trabajo y EPP de la Res. SRT 299/11 para descargar en Excel y PDF, qué datos lleva y cómo llevarla en digital.",
    recursos: ["registro-entrega-epp", "app-inspecciones-seguridad-qr", "software-seguridad-higiene-vs-excel"],
    blog: ["checklist-control-extintores", "ats-analisis-de-trabajo-seguro-argentina", "plan-de-emergencia-plantilla-excel"],
    descargas: {
      texto:
        "Formulario de constancia de entrega de ropa de trabajo y elementos de protección personal, con los 18 campos del instructivo de la Res. SRT 299/11:",
      archivos: [
        { label: "Descargar en Excel", href: "/recursos/constancia-entrega-epp-res-299-11-shipsafe.xlsx" },
        { label: "Descargar en PDF para imprimir", href: "/recursos/constancia-entrega-epp-res-299-11-shipsafe.pdf" },
      ],
    },
  },
  "como-justificar-compra-software-seguridad-higiene": {
    pais: "LATAM",
    tituloSeo: "Cómo justificar la compra de un software de seguridad e higiene",
    recursos: ["software-seguridad-higiene-vs-excel", "mejores-software-seguridad-higiene-argentina"],
    blog: ["safetyculture-mitti-alternativas"],
  },
  "checklist-control-extintores": {
    pais: "AR",
    tituloSeo: "Checklist de control de extintores: qué revisar y normativa",
    recursos: ["formato-inspeccion-de-extintores", "app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["revision-mensual-extintores-nom-002-stps", "checklist-vehicular-preuso", "inspeccion-de-botiquin-checklist", "plan-de-emergencia-plantilla-excel"],
  },
  "revision-mensual-extintores-nom-002-stps": {
    pais: "MX",
    tituloSeo: "Revisión mensual de extintores: NOM-002-STPS-2010",
    recursos: ["formato-inspeccion-de-extintores", "app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["checklist-control-extintores", "ast-analisis-de-seguridad-en-el-trabajo-mexico", "plan-de-emergencia-plantilla-excel"],
  },
  "checklist-vehicular-preuso": {
    pais: "LATAM",
    tituloSeo: "Checklist vehicular de preuso: qué revisar y cómo registrarlo",
    recursos: ["checklist-preuso", "app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["checklist-control-extintores", "permiso-de-trabajo-formato-tipos-y-normativa"],
  },
  "safetyculture-mitti-alternativas": {
    pais: "LATAM",
    tituloSeo: "SafetyCulture ahora es Mitti: qué cambió y alternativas",
    recursos: ["mejores-software-seguridad-higiene-argentina", "software-sg-sst"],
    blog: ["como-justificar-compra-software-seguridad-higiene", "matriz-de-riesgos-iperc-plantilla-excel", "permiso-de-trabajo-formato-tipos-y-normativa", "plan-de-emergencia-plantilla-excel"],
  },
  "estandares-minimos-sg-sst-resolucion-0312": {
    pais: "CO",
    tituloSeo: "Estándares mínimos SG-SST (Res. 0312): tabla y Excel",
    recursos: ["calculadora-indices-accidentabilidad", "software-sg-sst", "mejores-software-sg-sst-colombia"],
    blog: ["checklist-vehicular-preuso", "ats-analisis-de-trabajo-seguro-colombia"],
    descargas: {
      texto:
        "Planilla en Excel para revisar los 7 o los 21 estándares de los artículos 3 y 9, con estado, evidencia y responsable de cada uno:",
      archivos: [{ label: "Descargar en Excel", href: "/recursos/estandares-minimos-0312-shipsafe.xlsx" }],
    },
  },
  "nom-035-stps-2018-que-pide-segun-trabajadores": {
    pais: "MX",
    tituloSeo: "NOM-035-STPS-2018: qué pide según el número de trabajadores",
    recursos: ["gestion-desvios-seguridad-industrial"],
    blog: ["revision-mensual-extintores-nom-002-stps", "ast-analisis-de-seguridad-en-el-trabajo-mexico"],
  },
  "matriz-de-riesgos-iperc-plantilla-excel": {
    pais: "LATAM",
    tituloSeo: "Matriz de riesgos (IPERC): guía y plantilla en Excel",
    imagen: { url: "/blog/matriz-de-riesgos/mapa.webp", width: 1200, height: 731 },
    recursos: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial", "arbol-de-causas-investigacion-de-accidentes"],
    blog: ["estandares-minimos-sg-sst-resolucion-0312", "checklist-vehicular-preuso", "ats-analisis-de-trabajo-seguro-peru", "ats-analisis-de-trabajo-seguro-argentina", "ats-analisis-de-trabajo-seguro-colombia", "ast-analisis-de-seguridad-en-el-trabajo-mexico", "ast-analisis-seguro-de-trabajo-chile", "permiso-de-trabajo-formato-tipos-y-normativa"],
  },
  "ats-analisis-de-trabajo-seguro-argentina": {
    pais: "AR",
    tituloSeo: "ATS en Argentina: qué exige la SRT y plantilla",
    recursos: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["matriz-de-riesgos-iperc-plantilla-excel", "checklist-vehicular-preuso"],
  },
  "ats-analisis-de-trabajo-seguro-peru": {
    pais: "PE",
    tituloSeo: "ATS en Perú: qué piden el DS 024-2016-EM y el 011-2019-TR",
    recursos: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial", "arbol-de-causas-investigacion-de-accidentes"],
    blog: ["matriz-de-riesgos-iperc-plantilla-excel"],
  },
  "ats-analisis-de-trabajo-seguro-colombia": {
    pais: "CO",
    tituloSeo: "ATS en Colombia: Resolución 4272 de 2021 y plantilla",
    recursos: ["software-sg-sst", "app-inspecciones-seguridad-qr", "arbol-de-causas-investigacion-de-accidentes"],
    blog: ["estandares-minimos-sg-sst-resolucion-0312", "matriz-de-riesgos-iperc-plantilla-excel"],
  },
  "ast-analisis-de-seguridad-en-el-trabajo-mexico": {
    pais: "MX",
    tituloSeo: "AST en México: análisis de riesgos (NOM-031-STPS)",
    recursos: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["revision-mensual-extintores-nom-002-stps", "nom-035-stps-2018-que-pide-segun-trabajadores"],
  },
  "ast-analisis-seguro-de-trabajo-chile": {
    pais: "CL",
    tituloSeo: "AST en Chile: análisis seguro de trabajo y DS 44",
    recursos: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["matriz-de-riesgos-iperc-plantilla-excel"],
  },
  "permiso-de-trabajo-formato-tipos-y-normativa": {
    pais: "LATAM",
    tituloSeo: "Permiso de trabajo: formato, tipos y normativa por país",
    recursos: ["permiso-de-trabajo-en-caliente", "app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["ats-analisis-de-trabajo-seguro-argentina", "ats-analisis-de-trabajo-seguro-colombia"],
  },
  "checklist-montacargas-autoelevador-preuso": {
    pais: "LATAM",
    tituloSeo: "Checklist de montacargas, autoelevador o grúa horquilla: preuso",
    recursos: ["checklist-preuso", "app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["checklist-vehicular-preuso", "checklist-control-extintores"],
  },
  "matriz-de-epp-plantilla-excel": {
    pais: "LATAM",
    tituloSeo: "Matriz de EPP por puesto: cómo armarla y plantilla Excel",
    recursos: ["registro-entrega-epp", "app-inspecciones-seguridad-qr", "software-seguridad-higiene-vs-excel"],
    blog: ["constancia-entrega-epp-res-srt-299-11", "matriz-de-riesgos-iperc-plantilla-excel", "permiso-de-trabajo-formato-tipos-y-normativa", "inspeccion-de-botiquin-checklist"],
  },
  "espacio-confinado-permiso-de-ingreso": {
    pais: "LATAM",
    tituloSeo: "Espacio confinado: permiso de ingreso y normativa (MX y CO)",
    recursos: ["software-seguridad-industrial-mexico", "software-sg-sst"],
    blog: ["permiso-de-trabajo-formato-tipos-y-normativa", "bloqueo-y-etiquetado-loto-procedimiento"],
  },
  "bloqueo-y-etiquetado-loto-procedimiento": {
    pais: "LATAM",
    tituloSeo: "Bloqueo y etiquetado (LOTO): pasos y registro en Excel",
    recursos: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["permiso-de-trabajo-formato-tipos-y-normativa", "espacio-confinado-permiso-de-ingreso"],
  },
  "plan-de-emergencia-plantilla-excel": {
    pais: "LATAM",
    tituloSeo: "Plan de emergencia: qué incluir y plantilla en Excel",
    recursos: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["inspeccion-de-botiquin-checklist", "matriz-de-riesgos-iperc-plantilla-excel"],
  },
  "inspeccion-de-botiquin-checklist": {
    pais: "LATAM",
    tituloSeo: "Inspección de botiquín: checklist en Excel",
    recursos: ["app-inspecciones-seguridad-qr", "gestion-desvios-seguridad-industrial"],
    blog: ["plan-de-emergencia-plantilla-excel", "checklist-montacargas-autoelevador-preuso"],
  },
  "matriz-iperc-peru-formato-rm-050-2013-tr": {
    pais: "PE",
    tituloSeo: "Matriz IPERC Perú: formato RM 050-2013-TR en Excel",
    recursos: ["calculadora-indices-accidentabilidad", "mejores-software-sst-peru", "gestion-desvios-seguridad-industrial"],
    blog: ["matriz-de-riesgos-iperc-plantilla-excel", "ats-analisis-de-trabajo-seguro-peru"],
  },
};
