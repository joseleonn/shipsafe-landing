import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "programa-de-seguridad-res-51-97";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Programa de seguridad de obra, Res. SRT 51/97 (22/12/2026). "programa de
 * seguridad 51 97" tiene de 100 a 1.000 búsquedas por mes en Argentina
 * (Planificador, dic 2025 a nov 2026); el autocompletado suma 35/98, 319/99 y
 * "ejemplos".
 * Fuentes leídas el 22/12 en argentina.gob.ar: Res. SRT 51/97 (norma 44588), arts.
 * 1 a 4 y Anexo I; Res. SRT 319/99 (norma 59941), arts. 5 y 6 y Anexo II; Res. SRT
 * 35/98 (norma 50188), programa único.
 * Art. 2, incisos a) a e), releído el 22/12: excavación, demolición, más de
 * 1.000 m² cubiertos o más de 4 m de altura desde la cota cero, sobre o cerca de
 * líneas o equipos de media o alta tensión, y las que la ART considere pertinentes.
 */
const FAQS = [
  {
    question: "¿Cuándo hace falta un programa de seguridad?",
    answer:
      "Según el artículo 2 de la Resolución SRT 51/97, en las obras con excavación, demolición, más de 1.000 m² de superficie cubierta o más de 4 m de altura desde la cota cero, trabajos sobre o cerca de líneas o equipos de media o alta tensión, y las que la ART considere pertinentes.",
  },
  {
    question: "¿Quién lo firma?",
    answer:
      "El Anexo I de la Resolución SRT 51/97 dice que lo firman el empleador, el director de obra y el responsable de higiene y seguridad de la obra, y que lo aprueba un profesional de higiene y seguridad de la ART.",
  },
  {
    question: "¿Con cuánta anticipación se avisa el inicio de obra?",
    answer:
      "Con al menos cinco días hábiles de anticipación, en forma fehaciente, a la ART (artículo 1 de la Resolución SRT 51/97).",
  },
  {
    question: "¿Qué es el programa de seguridad único?",
    answer:
      "Cuando trabajan varios contratistas, la Resolución SRT 35/98 pide que el comitente o el contratista principal coordine un Programa de Seguridad Único para toda la obra. Cada subcontratista adapta su programa a ese.",
  },
  {
    question: "¿Y las obras cortas y repetitivas?",
    answer:
      "La Resolución SRT 319/99 las define como las que siguen siempre el mismo procedimiento y no superan los siete días corridos. Tienen un programa con contenidos propios, aprobado por seis meses y prorrogable por otro período igual.",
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
    <ArticleLayout slug={SLUG} eyebrow="Plantillas" faqs={FAQS} plantilla>
      <p>
        El programa de seguridad de la Resolución SRT 51/97 es el documento que arma el servicio de
        higiene y seguridad del empleador para cada obra de construcción que lo requiere, con las
        etapas, los riesgos de cada una y las medidas para controlarlos. Lo aprueba la ART. La{" "}
        <a href="/recursos/programa-de-seguridad-res-51-97-shipsafe.xlsx">plantilla en Excel</a>{" "}
        trae los contenidos del Anexo I en hojas, controla los 5 días hábiles del aviso de obra y
        tiene un registro de las visitas de la ART.
      </p>

      <h2>Qué dicen las resoluciones</h2>
      <table>
        <thead>
          <tr>
            <th>Norma</th>
            <th>Qué establece</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Res. SRT 51/97, art. 1</td>
            <td>
              El empleador avisa a su ART el inicio de toda obra, en forma fehaciente, con al menos
              cinco días hábiles de anticipación.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 51/97, art. 2</td>
            <td>
              Programa de seguridad en las obras con excavación, demolición, más de 1.000 m² de
              superficie cubierta o más de 4 m de altura desde la cota cero, trabajos sobre o cerca
              de líneas o equipos de media o alta tensión, y las que la ART considere pertinentes.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 51/97, art. 3</td>
            <td>
              Lo redactan los servicios de higiene y seguridad del empleador según el Anexo I. La
              ART verifica que sea adecuado y que se cumpla.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 35/98</td>
            <td>
              Con varios contratistas, el comitente o el contratista principal coordina un Programa
              de Seguridad Único para toda la obra.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 319/99</td>
            <td>
              Obras repetitivas y de corta duración (mismo procedimiento y no más de siete días
              corridos): programa con contenidos propios, aprobado por seis meses y prorrogable.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Qué lleva el programa (Anexo I)</h2>
      <ul>
        <li>Un programa por obra.</li>
        <li>La nómina del personal, actualizada con cada alta y baja.</li>
        <li>La identificación de la empresa y de la ART, y la fecha de confección.</li>
        <li>La descripción de la obra y sus etapas, con las fechas previstas.</li>
        <li>Los riesgos generales y específicos de cada etapa.</li>
        <li>Las medidas de seguridad de cada etapa.</li>
        <li>
          Las firmas del empleador, el director de obra y el responsable de higiene y seguridad de
          la obra, y la aprobación de un profesional de higiene y seguridad de la ART.
        </li>
      </ul>

      <h2>Las visitas de la ART</h2>
      <p>
        Antes de que empiece la obra, la ART fija un plan de visitas que se adjunta al programa.
        Cada visita queda registrada con la fecha, lo que hizo la ART, las tareas en ejecución y lo
        que hay que corregir. Si encuentra incumplimientos, pide corregirlos en el momento o en
        quince días.
      </p>
      <p>
        Esas correcciones son las que más se pierden: quedan en un acta en la obra y nadie sigue
        quién las hizo. En SHIPSAFE cada una queda como desvío con responsable, fecha y
        verificación del cierre, en todas las obras a la vez. Ver{" "}
        <Link href="/software-seguridad-higiene-construccion">
          software de seguridad para construcción
        </Link>
        .
      </p>

      <h2>Relacionado</h2>
      <ul>
        <li>
          <Link href="/software-seguridad-higiene-construccion">
            Construcción en Argentina y Latinoamérica
          </Link>
          : qué pide la normativa de cada país.
        </li>
        <li>
          <Link href="/blog/ats-analisis-de-trabajo-seguro-argentina">ATS en Argentina</Link>, para
          cada tarea de la etapa.
        </li>
        <li>
          <Link href="/blog/permiso-de-trabajo-formato-tipos-y-normativa">Permiso de trabajo</Link>{" "}
          para altura, caliente, espacio confinado y energías peligrosas.
        </li>
        <li>
          <Link href="/rgrl-relevamiento-general-de-riesgos-laborales">RGRL</Link>: en
          construcción, el formulario sigue el Decreto 911/96.
        </li>
      </ul>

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
