import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";

const SLUG = "software-seguridad-industrial-varias-plantas";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Página para la búsqueda "software de seguridad industrial para empresas con
 * varias plantas o sucursales" (14/12/2026). Sale del trabajo de visibilidad en
 * IA del 11/12 (claude/geo-ia-2026-12-11.md): los asistentes citan la página
 * cuyo título y primer párrafo contestan la pregunta tal como se hace, y no
 * había ninguna que hablara de este caso, que es justamente el del ICP.
 *
 * No cita normativa: lo que pide cada país está en las páginas por país.
 * Todo lo que dice del producto ya está en el resto del sitio (multi-establecimiento,
 * vista consolidada y por sede, QR por equipo y por sector, desvíos con verificación
 * del cierre, EPP con firma, importación desde Excel). Sin clientes ni cifras.
 */
const FAQS = [
  {
    question: "¿Qué software de seguridad industrial sirve para una empresa con varias plantas o sucursales?",
    answer:
      "Uno donde todas las sedes usen el mismo checklist para la misma inspección, lo que se releva en campo se cargue desde el celular en el momento, cada desvío tenga responsable y fecha, y la gestión vea cada sede por separado y todas juntas sin consolidar planillas a mano. SHIPSAFE está pensado para ese caso.",
  },
  {
    question: "¿Cómo se estandariza la misma inspección en todas las sedes?",
    answer:
      "Se arma un solo checklist por tipo de inspección y se asigna a los equipos y sectores de todas las sedes. Cada equipo tiene un QR: quien lo escanea ve el checklist que corresponde, sea en la planta que sea.",
  },
  {
    question: "¿Cada sede puede ver solo lo suyo?",
    answer:
      "Cada sede tiene sus sectores, equipos, inspecciones y desvíos, y se puede filtrar por sede. La gestión central ve todas juntas en la vista consolidada.",
  },
  {
    question: "¿Qué pasa con lo que ya tenemos en Excel?",
    answer:
      "Se importa al configurar la cuenta: establecimientos, sectores, puestos y equipos. La implementación es acompañada y se puede arrancar por una sede o por un proceso y sumar el resto después.",
  },
  {
    question: "¿Sirve si las sedes están en distintos países?",
    answer:
      "El sitio cubre la normativa de Argentina, México, Colombia, Perú, Chile, Ecuador, Guatemala y Paraguay. Cada país tiene su página con lo que pide la norma, y la gestión de todas las sedes queda en la misma cuenta.",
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
    type: "article",
    locale: "es_419",
    siteName: SITE.name,
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} eyebrow="Varias sedes" faqs={FAQS}>
      <p>
        Para una empresa con varias plantas, sucursales, bases u obras, el software de seguridad
        industrial tiene que resolver dos cosas que una sola sede no pide: que la misma inspección
        se haga igual en todas, y que lo que se releva en cada una llegue a la gestión sin que
        alguien lo junte a mano. SHIPSAFE está pensado para ese caso: inspecciones con QR desde el
        celular, desvíos con responsable y fecha hasta el cierre, entregas de EPP con firma y una
        vista por sede y consolidada.
      </p>

      <h2>Qué se complica cuando hay más de una sede</h2>
      <ul>
        <li>
          <strong>La misma inspección se hace distinto en cada planta.</strong> Cada sede armó su
          planilla, con sus ítems y sus criterios, y comparar una con otra no se puede.
        </li>
        <li>
          <strong>El relevamiento se hace dos veces.</strong> Se completa en papel en la recorrida
          y después alguien lo pasa al Excel o al tablero. Lo que se ve en la gestión es lo que ya
          se transcribió, no lo que pasa hoy.
        </li>
        <li>
          <strong>Los desvíos se siguen por WhatsApp o por mail.</strong> En una sede se puede
          llevar de memoria; con cinco, lo que no tiene responsable ni fecha queda abierto.
        </li>
        <li>
          <strong>Pocos técnicos para muchas sedes.</strong> El área de seguridad no puede estar en
          todas las plantas a la vez, así que depende de lo que le cargan los demás.
        </li>
        <li>
          <strong>La auditoría pide ver todo.</strong> Cuando el cliente, la aseguradora o la
          autoridad piden la evidencia, hay que reunirla de cada sede.
        </li>
      </ul>

      <h2>Qué tiene que tener el software</h2>
      <table>
        <thead>
          <tr>
            <th>Necesidad</th>
            <th>Cómo se resuelve en SHIPSAFE</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>La misma inspección en todas las sedes</td>
            <td>
              Un checklist por tipo de inspección, asignado a los equipos y sectores de todas las
              sedes
            </td>
          </tr>
          <tr>
            <td>Registro en el momento, sin segunda carga</td>
            <td>
              QR por equipo y por sector: se escanea, se completa desde el celular y queda
              cargado
            </td>
          </tr>
          <tr>
            <td>Seguimiento de lo que se encontró mal</td>
            <td>
              Cada desvío con foto, responsable, fecha límite y verificación del cierre por otra
              persona
            </td>
          </tr>
          <tr>
            <td>EPP por trabajador</td>
            <td>Entregas registradas con firma y el historial de cada trabajador</td>
          </tr>
          <tr>
            <td>Permisos de trabajo y ATS</td>
            <td>Completados en el frente, con las firmas de la cuadrilla y de quien autoriza</td>
          </tr>
          <tr>
            <td>Visión de la gestión</td>
            <td>Cada sede por separado y todas juntas en la vista consolidada</td>
          </tr>
        </tbody>
      </table>

      <h2>Cómo se ordena por sede</h2>
      <p>
        La cuenta se arma con establecimientos, sectores, puestos y equipos. Si ya están en Excel,
        se importan. Cada equipo (matafuego, autoelevador, tablero, vehículo) y cada sector tiene
        su QR. Quien inspecciona escanea el del equipo y ve el checklist que corresponde; quien
        tiene que resolver escanea el del sector y ve los desvíos abiertos ahí.
      </p>
      <p>
        Los indicadores se calculan sobre lo que se carga, por sede y para toda la empresa. Así se
        ve qué sede tiene más desvíos abiertos o cuál está atrasada con las inspecciones, sin
        esperar a que llegue la planilla de cada una. Ver{" "}
        <Link href="/gestion-desvios-seguridad-industrial">gestión de desvíos</Link> y{" "}
        <Link href="/app-inspecciones-seguridad-qr">inspecciones con QR</Link>.
      </p>

      <h2>Por dónde empezar</h2>
      <p>
        No hace falta arrancar con todo. Lo habitual es elegir un proceso que se repite en todas
        las sedes (la inspección de un tipo de equipo, la entrega de EPP o los desvíos de la
        recorrida), dejarlo igual en todas y sumar el resto después. La implementación es
        acompañada.
      </p>
      <p>
        Si todavía lo llevan en planillas, estas sirven para unificar el formato antes de pasar a
        un sistema:{" "}
        <Link href="/registro-entrega-epp">entrega de EPP</Link>,{" "}
        <Link href="/formato-inspeccion-de-extintores">inspección de extintores</Link>,{" "}
        <Link href="/checklist-preuso">checklist de preuso</Link> e{" "}
        <Link href="/indicadores-de-sst-excel">indicadores de SST</Link>. Todas en{" "}
        <Link href="/plantillas-seguridad-e-higiene-excel">plantillas en Excel</Link>.
      </p>
      <p>
        Por país:{" "}
        <Link href="/mejores-software-seguridad-higiene-argentina">Argentina</Link>,{" "}
        <Link href="/software-seguridad-industrial-mexico">México</Link>,{" "}
        <Link href="/software-sg-sst">Colombia</Link>,{" "}
        <Link href="/software-sst-peru">Perú</Link>,{" "}
        <Link href="/software-prevencion-de-riesgos-chile">Chile</Link>,{" "}
        <Link href="/software-seguridad-salud-ocupacional-ecuador">Ecuador</Link>,{" "}
        <Link href="/software-seguridad-ocupacional-guatemala">Guatemala</Link> y{" "}
        <Link href="/software-seguridad-higiene-paraguay">Paraguay</Link>.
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
