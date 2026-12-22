import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "ley-19587-guia-completa";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Guía de la Ley 19.587, reescrita el 22/12/2026. "ley 19587" tiene de 1.000 a
 * 10.000 búsquedas por mes en Argentina (Planificador, dic 2025 a nov 2026) y la
 * página estaba en posición 45 para Argentina. La versión de abril tenía datos sin
 * fuente (sanciones, alícuota) y describía mal la Res. SRT 905/15.
 *
 * Fuentes leídas el 22/12 en argentina.gob.ar:
 * - Ley 19.587 (norma 17612): sanción 21/4/1972, BO 28/4/1972; arts. 1, 2, 4, 5 a)
 *   y g), 8 a) a d), 9 a), c), e), i), k), l) y 10 a), b), d).
 * - "Higiene y seguridad en el trabajo: normativa nacional": Dec. 351/79, 911/96,
 *   617/97, 249/07, 1338/96; Res. SRT 463/09, 529/09, 741/10, 37/10 y 81/19.
 * - Res. SRT 299/11, 84/12, 85/12, 905/15, 463/09 y 529/09: ver las páginas
 *   propias de cada una, donde están las lecturas.
 */
const FAQS = [
  {
    question: "¿Qué es la Ley 19.587?",
    answer:
      "Es la Ley de Higiene y Seguridad en el Trabajo de Argentina, sancionada el 21 de abril de 1972. Fija las condiciones de higiene y seguridad que se aplican en todo el territorio del país, y su reglamentación general es el Decreto 351/79.",
  },
  {
    question: "¿Cuál es el objetivo de la Ley 19.587?",
    answer:
      "Según el artículo 4, proteger la vida y preservar y mantener la integridad psicofísica de los trabajadores, y prevenir, reducir, eliminar o aislar los riesgos de los centros o puestos de trabajo, entre otros.",
  },
  {
    question: "¿Qué decreto reglamenta la Ley 19.587?",
    answer:
      "El Decreto 351/79, para todas las actividades en general. La construcción tiene su propio reglamento (Decreto 911/96), igual que la actividad agraria (Decreto 617/97) y la minera (Decreto 249/07).",
  },
  {
    question: "¿Qué obligaciones tiene el trabajador?",
    answer:
      "El artículo 10 le pide, entre otras cosas, cumplir las normas de higiene y seguridad, someterse a los exámenes médicos preventivos o periódicos y colaborar en los programas de formación en higiene y seguridad.",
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
    locale: "es_AR",
    siteName: SITE.name,
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} eyebrow="Argentina" faqs={FAQS}>
      <p>
        La Ley 19.587 es la Ley de Higiene y Seguridad en el Trabajo de Argentina. Se sancionó el 21
        de abril de 1972 y fija las condiciones de higiene y seguridad que se aplican en todo el
        país. Su reglamentación general es el Decreto 351/79, y alrededor de los dos hay
        resoluciones de la SRT que bajan las obligaciones a formularios concretos: la constancia de
        EPP, el RGRL, los protocolos de medición. Abajo está qué dice la ley, artículo por
        artículo, y dónde sigue cada obligación.
      </p>

      <h2>Ámbito y definiciones (arts. 1 y 2)</h2>
      <p>
        Las condiciones de higiene y seguridad de la ley se aplican en todo el territorio de la
        República (art. 1). Para la ley, establecimiento, explotación, centro de trabajo o puesto
        de trabajo es todo lugar destinado a realizar tareas, y empleador es quien utiliza la
        actividad de una o más personas en virtud de un contrato o relación de trabajo (art. 2).
      </p>

      <h2>Objetivos y principios (arts. 4 y 5)</h2>
      <p>Entre los objetivos del artículo 4 están:</p>
      <ul>
        <li>Proteger la vida y preservar y mantener la integridad psicofísica de los trabajadores.</li>
        <li>Prevenir, reducir, eliminar o aislar los riesgos de los centros o puestos de trabajo.</li>
      </ul>
      <p>
        Y entre los principios del artículo 5, la creación de servicios de higiene y seguridad en
        el trabajo y la realización de estadísticas normalizadas de accidentes y enfermedades del
        trabajo.
      </p>

      <h2>Obligaciones del empleador (arts. 8 y 9)</h2>
      <p>
        El artículo 8 le pide adoptar las medidas adecuadas de higiene y seguridad en:
      </p>
      <ul>
        <li>La construcción, adaptación, instalación y equipamiento de los lugares de trabajo.</li>
        <li>La colocación y el mantenimiento de resguardos y protectores de maquinarias.</li>
        <li>El suministro y mantenimiento de los equipos de protección personal.</li>
        <li>Las operaciones y procesos de trabajo.</li>
      </ul>
      <p>El artículo 9 suma obligaciones específicas. Algunas, y dónde siguen:</p>
      <table>
        <thead>
          <tr>
            <th>Art. 9</th>
            <th>Obligación</th>
            <th>Dónde sigue</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>a)</td>
            <td>Examen preocupacional y revisación periódica del personal.</td>
            <td>Exámenes médicos del sistema de riesgos del trabajo.</td>
          </tr>
          <tr>
            <td>c)</td>
            <td>Instalar los equipos necesarios para la renovación del aire.</td>
            <td>Dec. 351/79.</td>
          </tr>
          <tr>
            <td>e)</td>
            <td>Evitar la acumulación de desechos y residuos que sean un riesgo.</td>
            <td>Orden y limpieza en las inspecciones.</td>
          </tr>
          <tr>
            <td>i)</td>
            <td>Disponer de medios para la inmediata prestación de primeros auxilios.</td>
            <td>
              <Link href="/blog/inspeccion-de-botiquin-checklist">Inspección de botiquín</Link>.
            </td>
          </tr>
          <tr>
            <td>k)</td>
            <td>Promover la capacitación del personal en higiene y seguridad.</td>
            <td>Plan de capacitación con registro de asistentes.</td>
          </tr>
          <tr>
            <td>l)</td>
            <td>Denunciar accidentes y enfermedades del trabajo.</td>
            <td>
              <Link href="/reporte-de-incidentes-y-accidentes">Reporte de incidentes</Link> e{" "}
              <Link href="/calculadora-indices-accidentabilidad">índices de accidentabilidad</Link>.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Obligaciones del trabajador (art. 10)</h2>
      <ul>
        <li>Cumplir las normas de higiene y seguridad.</li>
        <li>Someterse a los exámenes médicos preventivos o periódicos.</li>
        <li>Colaborar en los programas de formación y educación en higiene y seguridad.</li>
      </ul>

      <h2>Los decretos que la reglamentan</h2>
      <table>
        <thead>
          <tr>
            <th>Decreto</th>
            <th>Para qué actividad</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>351/79</td>
            <td>Todas, en general. Por ejemplo, el Anexo VII trata la protección contra incendios.</td>
          </tr>
          <tr>
            <td>911/96</td>
            <td>Construcción.</td>
          </tr>
          <tr>
            <td>617/97</td>
            <td>Actividad agraria.</td>
          </tr>
          <tr>
            <td>249/07</td>
            <td>Actividad minera.</td>
          </tr>
          <tr>
            <td>1338/96</td>
            <td>Los servicios de higiene y seguridad y de medicina del trabajo.</td>
          </tr>
        </tbody>
      </table>

      <h2>Las resoluciones de la SRT que se usan todos los días</h2>
      <table>
        <thead>
          <tr>
            <th>Resolución</th>
            <th>Qué pide</th>
            <th>Guía y plantilla</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>299/11</td>
            <td>Constancia de entrega de ropa de trabajo y EPP, una por trabajador.</td>
            <td>
              <Link href="/blog/constancia-entrega-epp-res-srt-299-11">Constancia 299/11</Link>
            </td>
          </tr>
          <tr>
            <td>463/09 y 529/09</td>
            <td>Relevamiento General de Riesgos Laborales (RGRL) ante la ART.</td>
            <td>
              <Link href="/rgrl-relevamiento-general-de-riesgos-laborales">Guía del RGRL</Link>
            </td>
          </tr>
          <tr>
            <td>84/12</td>
            <td>Protocolo de medición de iluminación; la medición vale 12 meses.</td>
            <td>
              <Link href="/protocolo-medicion-iluminacion">Protocolo de iluminación</Link>
            </td>
          </tr>
          <tr>
            <td>85/12</td>
            <td>Protocolo de medición de ruido; la medición vale 12 meses.</td>
            <td>
              <Link href="/protocolo-medicion-ruido">Protocolo de ruido</Link>
            </td>
          </tr>
          <tr>
            <td>51/97, 35/98 y 319/99</td>
            <td>Aviso de obra y programa de seguridad en construcción.</td>
            <td>
              <Link href="/programa-de-seguridad-res-51-97">Programa de seguridad</Link>
            </td>
          </tr>
          <tr>
            <td>905/15</td>
            <td>
              Funciones de los servicios de higiene y seguridad y de medicina del trabajo, entre
              ellas el Mapa de Riesgos por establecimiento.
            </td>
            <td>
              <Link href="/matriz-de-riesgos-argentina">Matriz de riesgos</Link>
            </td>
          </tr>
          <tr>
            <td>37/10 y 81/19</td>
            <td>Declaración de agentes de riesgo.</td>
            <td>—</td>
          </tr>
        </tbody>
      </table>
      <p>
        Para la protección contra incendios del Decreto 351/79 está la{" "}
        <Link href="/calculadora-carga-de-fuego">calculadora de carga de fuego</Link>, y para los
        matafuegos, el{" "}
        <Link href="/formato-inspeccion-de-extintores">formato de inspección de extintores</Link>.
        Todas las plantillas están en{" "}
        <Link href="/plantillas-seguridad-e-higiene-excel">plantillas en Excel</Link>.
      </p>

      <h2>Demostrar que se cumple</h2>
      <p>
        La ley dice qué hay que hacer. Lo que piden la ART, el cliente o un inspector es la
        evidencia: la constancia firmada, la inspección con fecha, la medición vigente, lo que se
        detectó mal y cuándo se corrigió. En una empresa con varias sedes, esa evidencia suele
        estar repartida en planillas distintas.
      </p>
      <p>
        SHIPSAFE registra en el momento las inspecciones con QR, los desvíos con responsable y
        fecha hasta el cierre verificado, las entregas de EPP firmadas y las capacitaciones, por
        sede y para toda la empresa. Ver{" "}
        <Link href="/software-seguridad-e-higiene-argentina">
          software de seguridad e higiene en Argentina
        </Link>
        .
      </p>

      <h2>Preguntas frecuentes</h2>
      {FAQS.map((f) => (
        <div key={f.question}>
          <h3>{f.question}</h3>
          <p>{f.answer}</p>
        </div>
      ))}

      <AvisoNormativa />
    </ArticleLayout>
  );
}
