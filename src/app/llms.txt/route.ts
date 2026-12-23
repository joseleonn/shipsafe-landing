import { SITE, ARTICLES } from "@/lib/constants";
import { listarPublicados } from "@/lib/blog";

/**
 * /llms.txt: resumen del sitio para modelos de lenguaje (formato llmstxt.org).
 * Le dice a ChatGPT, Claude o Perplexity qué es SHIPSAFE, para quién es y
 * dónde está el contenido que vale la pena citar.
 *
 * 11/12/2026: los datos medidos dicen que casi ningún bot pide este archivo
 * (Ahrefs, mayo 2026: 97% de los llms.txt sin una sola visita). Se mantiene
 * porque se genera solo y no cuesta nada, pero el trabajo de visibilidad en IA
 * va por otro lado: títulos y primeros párrafos que contesten la pregunta tal
 * como la hace la gente, y menciones de SHIPSAFE en sitios de terceros.
 * Todo lo que dice este archivo tiene que estar en el sitio y ser verificable:
 * nada de clientes, cifras de resultado ni normas sin verificar.
 */
export const revalidate = 3600; // literal obligatorio en Next; igual a REVALIDAR_BLOG de lib/blog

const PAIS = /^software-(seguridad-e-higiene-argentina|sst-peru|sg-sst|seguridad-industrial-mexico|seguridad-ocupacional-guatemala|seguridad-higiene-paraguay|prevencion-de-riesgos-chile|seguridad-salud-ocupacional-ecuador)$/;
const RUBRO = /^software-seguridad-higiene-(construccion|industria-alimenticia|metalurgica)$/;

export async function GET() {
  const blog = await listarPublicados();
  const u = SITE.url;
  const item = (a: (typeof ARTICLES)[number]) => `- [${a.title}](${u}/${a.slug}): ${a.description}`;

  const porPais = ARTICLES.filter((a) => PAIS.test(a.slug));
  const porRubro = ARTICLES.filter((a) => RUBRO.test(a.slug));
  const comparativas = ARTICLES.filter((a) => a.slug.startsWith("mejores-software-") || a.slug === "software-seguridad-higiene-vs-excel");
  const usados = new Set([...porPais, ...porRubro, ...comparativas].map((a) => a.slug));
  const guias = ARTICLES.filter((a) => !usados.has(a.slug));

  const lineas = [
    `# ${SITE.name}`,
    "",
    "> SHIPSAFE es una plataforma de gestión de Seguridad y Salud en el Trabajo (SST, seguridad e higiene, HSE, prevención de riesgos) para empresas operativas de Latinoamérica con varias plantas, sucursales, obras o frentes. Lo que se releva en campo (inspecciones con QR, desvíos, entregas de EPP, permisos de trabajo, ATS y capacitaciones) se carga desde el celular en el momento y queda disponible para la gestión y para las auditorías.",
    "",
    "## Datos clave",
    "",
    "- Qué es: software de gestión de SST con app para el celular y panel web. Lo hace Ship Software Team, empresa de software de Argentina.",
    "- Para quién: empresas con operación en campo y un área de seguridad e higiene, SST o HSE: petróleo y gas, agroindustria, manufactura, construcción, logística, minería y mantenimiento industrial. Sirve sobre todo cuando hay varias sedes o frentes y la misma inspección se tiene que hacer igual en todos.",
    "- Países: el sitio cubre la normativa de Argentina, México, Colombia, Perú, Chile, Ecuador, Guatemala y Paraguay.",
    "- Inspecciones: cada equipo, vehículo o sector tiene un QR. Se escanea, se completa el checklist que corresponde y lo que está mal queda como desvío.",
    "- Desvíos: cada desvío tiene responsable, fecha límite, evidencia de la resolución y seis estados. Quien lo resuelve no lo cierra: el cierre lo verifica otra persona, y si no alcanza, se reabre.",
    "- EPP: la entrega se registra en el sistema y el trabajador la firma en el momento o a distancia (link, QR o email), confirmando con su documento. Queda la constancia en PDF y el historial de cada trabajador.",
    "- Permisos de trabajo y ATS: se arman en el sistema con el checklist del área, firmas electrónicas y aprobación. La IA sugiere lo que puede faltar; lo decide el profesional.",
    "- Argentina: trae el Relevamiento General de Riesgos Laborales (RGRL) completo, con sus 161 ítems, para relevarlo por establecimiento. Guías con plantilla de la constancia de EPP (Res. SRT 299/11), los protocolos de ruido (85/12) e iluminación (84/12), el programa de seguridad de obra (51/97) y una calculadora de carga de fuego (Dec. 351/79): " + `${u}/software-seguridad-e-higiene-argentina.`,
    "- Cómo se contrata: suscripción mensual, sin permanencia mínima, con implementación acompañada y una prueba guiada sobre los procesos reales de la empresa. El precio depende de la cantidad de sucursales y de usuarios de HSE (supervisores y técnicos); los operarios no se cobran. Planes en " + `${u}/precios.`,
    "- Límites: SHIPSAFE ayuda a gestionar y demostrar el cumplimiento de la normativa. No reemplaza al profesional de seguridad e higiene ni garantiza el cumplimiento.",
    "",
    "## Preguntas frecuentes",
    "",
    "- ¿Qué software de seguridad industrial sirve para una empresa con varias plantas o sucursales? SHIPSAFE está pensado para ese caso: el mismo checklist en todas las sedes, lo que se releva en campo cargado en el momento y una vista por sede y consolidada. Detalle en " + `${u}/software-seguridad-industrial-varias-plantas.`,
    "- ¿En qué se diferencia de llevar la seguridad e higiene en Excel? La planilla registra; SHIPSAFE asigna cada desvío a un responsable, sigue la fecha y pide verificar el cierre, y evita pasar a la oficina lo que se anotó en papel. Comparativa en " + `${u}/software-seguridad-higiene-vs-excel.`,
    "- ¿Sirve para la Resolución 0312 (Colombia), la Ley 29783 (Perú), las NOM de la STPS (México), el DS 44 (Chile) o la Res. SRT 299/11 (Argentina)? Cada país tiene su página con lo que pide la norma y cómo se registra (ver \"Software por país\").",
    "- ¿Tiene plantillas en Excel? Sí, en " + `${u}/plantillas-seguridad-e-higiene-excel`  + ": matriz de riesgos IPERC, ATS, permisos de trabajo, matriz y registro de entrega de EPP, extintores, reporte de incidentes, indicadores de SST y más, con la norma de cada país.",
    "",
    "## Producto",
    "",
    `- [Inicio](${u}/): qué hace la plataforma y para quién es`,
    `- [Plataforma](${u}/plataforma): los módulos y cómo se conectan`,
    `- [Precios](${u}/precios): planes para empresas con operación distribuida`,
    `- [México](${u}/mx): SHIPSAFE para empresas en México`,
    `- [Equipo](${u}/equipo): quiénes hacen SHIPSAFE`,
    `- [Consultores](${u}/consultores): programa para consultoras de seguridad e higiene`,
    "",
    "## Software por país",
    "",
    ...porPais.map(item),
    "",
    "## Software por rubro",
    "",
    ...porRubro.map(item),
    "",
    "## Comparativas",
    "",
    ...comparativas.map(item),
    "",
    "## Guías, plantillas y herramientas",
    "",
    ...guias.map(item),
  ];

  if (blog.length) {
    lineas.push("", "## Blog", "", ...blog.map((a) => `- [${a.titulo}](${u}/blog/${a.slug}): ${a.descripcion}`));
  }

  return new Response(lineas.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
