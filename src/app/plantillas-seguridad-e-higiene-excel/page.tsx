import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";

const SLUG = "plantillas-seguridad-e-higiene-excel";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Índice de plantillas (26/11/2026). Junta en una página todas las planillas
 * de /public/recursos y enlaza el artículo de cada una. Se armó porque los
 * artículos nuevos (ATS por país, permiso de trabajo, plan de emergencia,
 * botiquín) estaban "descubiertos sin indexar": solo los enlazaban otros
 * artículos nuevos. Esta página va en el pie de todo el sitio.
 * Al sumar una plantilla nueva, agregarla acá.
 */
type Plantilla = {
  nombre: string;
  para: string;
  articulo: { href: string; label: string };
  archivos: { label: string; href: string }[];
  pais?: string;
};

const GRUPOS: { titulo: string; items: Plantilla[] }[] = [
  {
    titulo: "Riesgos y tareas",
    items: [
      {
        nombre: "Matriz de riesgos (IPERC)",
        para: "Identificar peligros, evaluar el riesgo por probabilidad y severidad, y registrar los controles.",
        articulo: { href: "/blog/matriz-de-riesgos-iperc-plantilla-excel", label: "Guía de la matriz de riesgos" },
        archivos: [{ label: "Excel", href: "/recursos/matriz-de-riesgos-shipsafe.xlsx" }],
      },
      {
        nombre: "Matriz IPERC (formato de la RM 050-2013-TR)",
        para: "La matriz con las columnas del formato peruano.",
        pais: "Perú",
        articulo: { href: "/blog/matriz-iperc-peru-formato-rm-050-2013-tr", label: "Guía de la matriz IPERC en Perú" },
        archivos: [{ label: "Excel", href: "/recursos/matriz-iperc-peru-shipsafe.xlsx" }],
      },
      {
        nombre: "Análisis de trabajo seguro (ATS / AST)",
        para: "Pasos de la tarea, peligros de cada paso y controles, completado con la cuadrilla antes de empezar. Trae un resumen de qué pide cada país.",
        articulo: { href: "/blog/ats-analisis-de-trabajo-seguro-argentina", label: "ATS en Argentina" },
        archivos: [{ label: "Excel", href: "/recursos/ats-plantilla-shipsafe.xlsx" }],
      },
    ],
  },
  {
    titulo: "Permisos de trabajo",
    items: [
      {
        nombre: "Permiso de trabajo",
        para: "Un formato para altura, trabajo en caliente, espacio confinado y energías peligrosas, con las verificaciones previas de cada tipo.",
        articulo: { href: "/blog/permiso-de-trabajo-formato-tipos-y-normativa", label: "Tipos de permiso y formato" },
        archivos: [{ label: "Excel", href: "/recursos/permiso-de-trabajo-shipsafe.xlsx" }],
      },
      {
        nombre: "Permiso de ingreso a espacio confinado",
        para: "Espacio, trabajo a realizar, responsable, vigía y validez del permiso.",
        articulo: { href: "/blog/espacio-confinado-permiso-de-ingreso", label: "Espacio confinado" },
        archivos: [{ label: "Excel", href: "/recursos/permiso-espacio-confinado-shipsafe.xlsx" }],
      },
      {
        nombre: "Bloqueo y etiquetado (LOTO)",
        para: "Registro de las fuentes de energía bloqueadas, quién puso cada candado y cuándo se liberó.",
        articulo: { href: "/blog/bloqueo-y-etiquetado-loto-procedimiento", label: "Procedimiento de bloqueo y etiquetado" },
        archivos: [{ label: "Excel", href: "/recursos/bloqueo-y-etiquetado-shipsafe.xlsx" }],
      },
    ],
  },
  {
    titulo: "Elementos de protección personal",
    items: [
      {
        nombre: "Matriz de EPP por puesto de trabajo",
        para: "Qué EPP corresponde a cada puesto y tarea, y una hoja para registrar las entregas.",
        articulo: { href: "/blog/matriz-de-epp-plantilla-excel", label: "Guía de la matriz de EPP" },
        archivos: [{ label: "Excel", href: "/recursos/matriz-de-epp-shipsafe.xlsx" }],
      },
      {
        nombre: "Constancia de entrega de ropa de trabajo y EPP (Res. SRT 299/11)",
        para: "El formulario con los campos del instructivo de la resolución.",
        pais: "Argentina",
        articulo: { href: "/blog/constancia-entrega-epp-res-srt-299-11", label: "Qué pide la Res. SRT 299/11" },
        archivos: [
          { label: "Excel", href: "/recursos/constancia-entrega-epp-res-299-11-shipsafe.xlsx" },
          { label: "PDF", href: "/recursos/constancia-entrega-epp-res-299-11-shipsafe.pdf" },
        ],
      },
    ],
  },
  {
    titulo: "Inspecciones y emergencias",
    items: [
      {
        nombre: "Checklist de preuso",
        para: "Vehículos, herramientas eléctricas y equipos, antes de usarlos.",
        articulo: { href: "/checklist-preuso", label: "Checklist de preuso" },
        archivos: [{ label: "Excel", href: "/recursos/checklist-preuso-shipsafe.xlsx" }],
      },
      {
        nombre: "Checklist de montacargas o autoelevador",
        para: "El control diario del operador antes del turno.",
        articulo: { href: "/blog/checklist-montacargas-autoelevador-preuso", label: "Checklist de montacargas" },
        archivos: [{ label: "Excel", href: "/recursos/checklist-montacargas-shipsafe.xlsx" }],
      },
      {
        nombre: "Inspección de botiquín",
        para: "Un registro por botiquín y sitio. La lista de elementos la define el servicio médico de la empresa.",
        articulo: { href: "/blog/inspeccion-de-botiquin-checklist", label: "Inspección de botiquín" },
        archivos: [{ label: "Excel", href: "/recursos/inspeccion-botiquin-shipsafe.xlsx" }],
      },
      {
        nombre: "Plan de emergencia",
        para: "Datos del sitio, emergencias previstas con qué hace cada uno, y roles con sus contactos.",
        articulo: { href: "/blog/plan-de-emergencia-plantilla-excel", label: "Cómo armar el plan de emergencia" },
        archivos: [{ label: "Excel", href: "/recursos/plan-de-emergencia-shipsafe.xlsx" }],
      },
    ],
  },
  {
    titulo: "Seguimiento y cumplimiento",
    items: [
      {
        nombre: "Árbol de causas",
        para: "Lista de hechos, antecedentes de cada uno y medidas para investigar un accidente o incidente, con un ejemplo completo.",
        articulo: { href: "/arbol-de-causas-investigacion-de-accidentes", label: "Método y generador del árbol" },
        archivos: [{ label: "Excel", href: "/recursos/arbol-de-causas-shipsafe.xlsx" }],
      },
      {
        nombre: "Reporte de incidentes y accidentes",
        para: "El reporte del hecho, un registro para seguirlos hasta el cierre y los plazos de notificación de cada país.",
        articulo: { href: "/reporte-de-incidentes-y-accidentes", label: "Formato y plazos por país" },
        archivos: [{ label: "Excel", href: "/recursos/reporte-de-incidentes-shipsafe.xlsx" }],
      },
      {
        nombre: "Indicadores de SST",
        para: "Indicadores del mes con la fórmula oficial de Argentina, Colombia y Perú, más inspecciones, desvíos y capacitaciones.",
        articulo: { href: "/indicadores-de-sst-excel", label: "Qué indicadores y cómo leerlos" },
        archivos: [{ label: "Excel", href: "/recursos/indicadores-sst-shipsafe.xlsx" }],
      },
      {
        nombre: "Reporte de actos y condiciones inseguras",
        para: "La tarjeta para reportar en el momento y el seguimiento de cada reporte hasta el cierre verificado.",
        articulo: { href: "/reporte-actos-y-condiciones-inseguras", label: "Tarjeta y seguimiento" },
        archivos: [{ label: "Excel", href: "/recursos/reporte-actos-condiciones-inseguras-shipsafe.xlsx" }],
      },
      {
        nombre: "Registro de entrega de EPP",
        para: "Cada entrega con la firma del trabajador, el motivo y la fecha de la próxima reposición, para varias sedes.",
        articulo: { href: "/registro-entrega-epp", label: "Qué pide cada país" },
        archivos: [{ label: "Excel", href: "/recursos/registro-entrega-epp-shipsafe.xlsx" }],
      },
      {
        nombre: "Inspección de extintores",
        para: "Checklist mensual por extintor e inventario con los vencimientos de mantenimiento y prueba hidráulica.",
        articulo: { href: "/formato-inspeccion-de-extintores", label: "Qué se revisa" },
        archivos: [{ label: "Excel", href: "/recursos/inspeccion-extintores-shipsafe.xlsx" }],
      },
      {
        nombre: "Permiso de trabajo en caliente",
        para: "Verificaciones antes de la primera chispa, vigía, cierre con inspección posterior y firmas, más un registro de permisos.",
        articulo: { href: "/permiso-de-trabajo-en-caliente", label: "Qué pide cada país" },
        archivos: [{ label: "Excel", href: "/recursos/permiso-trabajo-en-caliente-shipsafe.xlsx" }],
      },
      {
        nombre: "Registro de desvíos",
        para: "Cada desvío con responsable, fecha límite, estado y verificación del cierre, con indicadores calculados.",
        articulo: { href: "/gestion-desvios-seguridad-industrial", label: "Gestión de desvíos" },
        archivos: [{ label: "Excel", href: "/recursos/registro-de-desvios-shipsafe.xlsx" }],
      },
      {
        nombre: "Estándares mínimos del SG-SST (Res. 0312 de 2019)",
        para: "Los 7 o 21 estándares con estado, evidencia y responsable.",
        pais: "Colombia",
        articulo: { href: "/blog/estandares-minimos-sg-sst-resolucion-0312", label: "Qué pide la Resolución 0312" },
        archivos: [{ label: "Excel", href: "/recursos/estandares-minimos-0312-shipsafe.xlsx" }],
      },
      {
        nombre: "RGRL: relevamiento de 161 ítems",
        para: "Los 161 ítems en 34 secciones con su norma, para responder por establecimiento, con el plan de regularización y el cumplimiento por sección calculado.",
        pais: "Argentina",
        articulo: { href: "/rgrl-relevamiento-general-de-riesgos-laborales", label: "Qué es el RGRL" },
        archivos: [{ label: "Excel", href: "/recursos/rgrl-relevamiento-general-de-riesgos-laborales-shipsafe.xlsx" }],
      },
      {
        nombre: "Protocolo de medición de ruido (Res. SRT 85/12)",
        para: "Los campos del instructivo en hojas: datos de la medición, puntos con LAeq y dosis, conclusiones y vencimiento a 12 meses.",
        pais: "Argentina",
        articulo: { href: "/protocolo-medicion-ruido", label: "Qué pide la Res. 85/12" },
        archivos: [{ label: "Excel", href: "/recursos/protocolo-medicion-ruido-shipsafe.xlsx" }],
      },
      {
        nombre: "Protocolo de medición de iluminación (Res. SRT 84/12)",
        para: "Los campos del instructivo en hojas, con la uniformidad y el cumplimiento de cada punto calculados.",
        pais: "Argentina",
        articulo: { href: "/protocolo-medicion-iluminacion", label: "Qué pide la Res. 84/12" },
        archivos: [{ label: "Excel", href: "/recursos/protocolo-medicion-iluminacion-shipsafe.xlsx" }],
      },
      {
        nombre: "Programa de seguridad de obra (Res. SRT 51/97)",
        para: "Datos de la obra con el control del aviso a la ART, nómina, etapas con riesgos y medidas, visitas de la ART y firmas.",
        pais: "Argentina",
        articulo: { href: "/programa-de-seguridad-res-51-97", label: "Qué pide la Res. 51/97" },
        archivos: [{ label: "Excel", href: "/recursos/programa-de-seguridad-res-51-97-shipsafe.xlsx" }],
      },
    ],
  },
];

const ATS_PAISES = [
  { href: "/blog/ats-analisis-de-trabajo-seguro-argentina", label: "Argentina" },
  { href: "/blog/ats-analisis-de-trabajo-seguro-colombia", label: "Colombia" },
  { href: "/blog/ats-analisis-de-trabajo-seguro-peru", label: "Perú" },
  { href: "/blog/ast-analisis-de-seguridad-en-el-trabajo-mexico", label: "México" },
  { href: "/blog/ast-analisis-seguro-de-trabajo-chile", label: "Chile" },
];

const FAQS = [
  {
    question: "¿Las plantillas tienen costo?",
    answer:
      "No. Se descargan en Excel dejando el nombre, el mail de la empresa, la empresa y el país, y se pueden modificar para adaptarlas a cada empresa.",
  },
  {
    question: "¿Sirven para cualquier país?",
    answer:
      "Las que no dicen país siguen la práctica habitual y sirven en toda Latinoamérica. Las que nombran una norma (Res. SRT 299/11 en Argentina, RM 050-2013-TR en Perú, Res. 0312 en Colombia) siguen el formato de esa norma.",
  },
  {
    question: "¿Qué pasa cuando la planilla se usa en varias sedes?",
    answer:
      "Cada sede termina con su copia y alguien tiene que juntar los datos. Con SHIPSAFE la misma planilla se completa desde el celular en cada sede y lo que no está bien queda con responsable y fecha.",
  },
];

export const metadata: Metadata = {
  title: `${article.seoTitle ?? article.title} | ${SITE.name}`,
  description: article.description,
  alternates: { canonical: `/${SLUG}` },
  openGraph: {
    title: article.title,
    description: article.description,
    url: `${SITE.url}/${SLUG}`,
    type: "website",
    locale: "es_AR",
    siteName: SITE.name,
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} eyebrow="Plantillas" faqs={FAQS} plantilla>
      <p>
        Todas las plantillas de seguridad e higiene y SST de SHIPSAFE en un solo lugar. Cada una
        se descarga en Excel y tiene al lado la guía con qué datos lleva y cómo se completa.
      </p>

      {GRUPOS.map((g) => (
        <section key={g.titulo}>
          <h2>{g.titulo}</h2>
          <ul>
            {g.items.map((p) => (
              <li key={p.nombre}>
                <strong>{p.nombre}</strong>
                {p.pais ? ` (${p.pais})` : ""}. {p.para}{" "}
                {p.archivos.map((f, i) => (
                  <span key={f.href}>
                    {i > 0 ? " · " : ""}
                    <a href={f.href}>Descargar {f.label}</a>
                  </span>
                ))}
                {" · "}
                <Link href={p.articulo.href}>{p.articulo.label}</Link>
              </li>
            ))}
          </ul>
          {g.titulo === "Riesgos y tareas" ? (
            <p>
              El ATS tiene una guía por país:{" "}
              {ATS_PAISES.map((x, i) => (
                <span key={x.href}>
                  {i > 0 ? ", " : ""}
                  <Link href={x.href}>{x.label}</Link>
                </span>
              ))}
              .
            </p>
          ) : null}
        </section>
      ))}

      <h2>Índices de accidentabilidad</h2>
      <p>
        Para el índice de frecuencia, gravedad e incidencia está la{" "}
        <Link href="/calculadora-indices-accidentabilidad">calculadora de índices</Link>, con la
        fórmula oficial de Argentina, Colombia y Perú.
      </p>

      <h2>Preguntas frecuentes</h2>
      {FAQS.map((f) => (
        <div key={f.question}>
          <h3>{f.question}</h3>
          <p>{f.answer}</p>
        </div>
      ))}
    </ArticleLayout>
  );
}
