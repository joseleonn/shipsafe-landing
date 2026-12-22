import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "matriz-de-riesgos-argentina";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Matriz de riesgos en Argentina (22/12/2026). "matriz de riesgo higiene y
 * seguridad" tiene de 100 a 1.000 búsquedas por mes en Argentina, +900 %
 * interanual (Planificador, dic 2025 a nov 2026), y el autocompletado suma
 * "argentina". La plantilla general de matriz de riesgos ya existe; esta página
 * le da el marco argentino.
 * Fuente: Res. SRT 905/2015 (argentina.gob.ar, norma 246509), leída el 22/12:
 * art. 6; Anexo I, ítems 2, 2.1 (nómina de expuestos), 2.2 (RGRL), 2.3 y 5;
 * Anexo II, ítems 9, 10, 12 y 16.
 * El ítem 2.3 no nombra un método de evaluación; no se afirma nada más que eso.
 */
const FAQS = [
  {
    question: "¿Es obligatoria la matriz de riesgos en Argentina?",
    answer:
      "La Resolución SRT 905/2015 pide relevar y confeccionar, por establecimiento, un Mapa de Riesgos que incluye el análisis y evaluación de riesgos por puesto de trabajo con las medidas preventivas (Anexo I, ítems 2 y 2.3). La matriz de riesgos es una forma de hacer y documentar ese análisis.",
  },
  {
    question: "¿Qué método de evaluación hay que usar?",
    answer:
      "El ítem 2.3 del Anexo I de la Resolución SRT 905/2015 pide el análisis y la evaluación de riesgos por puesto con las medidas preventivas, sin nombrar un método. La plantilla usa una matriz de probabilidad por severidad.",
  },
  {
    question: "¿Qué más incluye el Mapa de Riesgos?",
    answer:
      "Según la Resolución SRT 905/2015, la nómina del personal expuesto a agentes de riesgo, el Relevamiento General de Riesgos Laborales (RGRL) y el análisis de riesgos por puesto con sus medidas preventivas.",
  },
  {
    question: "¿Quién hace el seguimiento de las medidas?",
    answer:
      "Los servicios de higiene y seguridad y de medicina del trabajo registran el seguimiento del plan de regularización (Anexo I, ítem 5) y documentan con fecha y hora las recomendaciones y acciones del responsable del servicio (Anexo II, ítem 16).",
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
    <ArticleLayout slug={SLUG} eyebrow="Argentina" faqs={FAQS} plantilla>
      <p>
        En Argentina, la Resolución SRT 905/2015 pide, como parte del Mapa de Riesgos de cada
        establecimiento, el análisis y evaluación de riesgos por puesto de trabajo con las medidas
        preventivas. La matriz de riesgos es una forma de hacer y documentar ese análisis. La{" "}
        <a href="/recursos/matriz-de-riesgos-shipsafe.xlsx">plantilla en Excel</a> evalúa cada
        peligro por probabilidad y severidad y registra los controles. Abajo está qué pide la
        resolución y cómo se conecta con el RGRL, la capacitación y la investigación de
        accidentes.
      </p>

      <h2>Qué pide la Resolución SRT 905/2015</h2>
      <table>
        <thead>
          <tr>
            <th>Dónde</th>
            <th>Qué establece</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Anexo I, ítem 2</td>
            <td>Relevar y confeccionar, por establecimiento, el Mapa de Riesgos.</td>
          </tr>
          <tr>
            <td>Anexo I, ítem 2.3</td>
            <td>
              Dentro del Mapa: el análisis y evaluación de riesgos por puesto de trabajo con las
              medidas preventivas.
            </td>
          </tr>
          <tr>
            <td>Anexo I, ítem 5</td>
            <td>
              Registrar el seguimiento de los avances, retrocesos y adecuaciones del plan de
              regularización comprometido por el empleador.
            </td>
          </tr>
          <tr>
            <td>Anexo II, ítems 9 y 10</td>
            <td>Elaborar y ejecutar un plan de capacitación anual y registrar la capacitación.</td>
          </tr>
          <tr>
            <td>Anexo II, ítem 12</td>
            <td>Investigar los accidentes con el método del árbol de causas u otro similar.</td>
          </tr>
          <tr>
            <td>Anexo II, ítem 16</td>
            <td>
              Documentar con fecha y hora todas las recomendaciones y acciones del responsable del
              servicio.
            </td>
          </tr>
          <tr>
            <td>Art. 6</td>
            <td>
              Los servicios registran ante la SRT, con carácter de declaración jurada, las acciones
              ejecutadas.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Cómo se arma la matriz</h2>
      <ol>
        <li>
          <strong>Por establecimiento y por puesto.</strong> La resolución pide el Mapa de Riesgos
          por establecimiento y el análisis por puesto de trabajo.
        </li>
        <li>
          <strong>Peligros de cada puesto.</strong> Las tareas, los equipos que usa, los agentes a
          los que está expuesto.
        </li>
        <li>
          <strong>Evaluación.</strong> En la plantilla, probabilidad por severidad. El ítem 2.3 de
          la resolución no nombra un método: el criterio lo define el servicio de higiene y
          seguridad.
        </li>
        <li>
          <strong>Medidas preventivas</strong> para cada riesgo, con responsable y fecha.
        </li>
        <li>
          <strong>Seguimiento.</strong> Lo que queda pendiente va al plan de regularización y se
          registra cómo avanza.
        </li>
      </ol>

      <h2>Cómo se conecta con lo demás</h2>
      <ul>
        <li>
          El <Link href="/rgrl-relevamiento-general-de-riesgos-laborales">RGRL</Link> también es
          parte del Mapa de Riesgos.
        </li>
        <li>
          Las mediciones de{" "}
          <Link href="/protocolo-medicion-ruido">ruido</Link> e{" "}
          <Link href="/protocolo-medicion-iluminacion">iluminación</Link> alimentan la evaluación de
          esos agentes.
        </li>
        <li>
          Cuando hay un accidente, la{" "}
          <Link href="/arbol-de-causas-investigacion-de-accidentes">investigación con árbol de causas</Link>{" "}
          dice qué medida faltó o no funcionó, y la matriz se actualiza.
        </li>
        <li>
          La matriz de cada puesto define qué EPP necesita: ver la{" "}
          <Link href="/blog/matriz-de-epp-plantilla-excel">matriz de EPP</Link>.
        </li>
      </ul>

      <h2>Documentar con fecha y hora</h2>
      <p>
        El ítem 16 del Anexo II pide documentar con fecha y hora las recomendaciones y acciones del
        servicio. Con planillas, eso depende de que alguien anote cuándo hizo cada cosa. En
        SHIPSAFE queda registrado al cargarlo: cada inspección, desvío, entrega de EPP y
        capacitación tiene fecha, hora y usuario, por sede y para toda la empresa. Ver{" "}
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
