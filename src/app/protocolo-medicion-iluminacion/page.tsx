import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "protocolo-medicion-iluminacion";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Protocolo de iluminación, Res. SRT 84/12 (22/12/2026). "protocolo de
 * iluminacion" tiene de 100 a 1.000 búsquedas por mes en Argentina (Planificador,
 * dic 2025 a nov 2026) y el autocompletado pide "excel" y "editable".
 * Fuente: Res. SRT 84/2012, texto y anexo en argentina.gob.ar (norma 193616),
 * leídos el 22/12: arts. 1 a 5 y los 41 campos del instructivo (uniformidad en el
 * campo 30). Los niveles mínimos de iluminación (Dec. 351/79, Anexo IV) no se
 * citan con números: no se leyeron.
 */
const FAQS = [
  {
    question: "¿Qué es el protocolo de iluminación?",
    answer:
      "Es el formato que aprobó la Resolución SRT 84/2012 para informar la medición de la iluminación en el ambiente laboral. Es de uso obligatorio para todos los que deban medir el nivel de iluminación.",
  },
  {
    question: "¿Cada cuánto se mide la iluminación?",
    answer:
      "El artículo 2 de la Resolución SRT 84/2012 dice que los valores de la medición tienen una validez de 12 meses.",
  },
  {
    question: "¿Cómo se calcula la uniformidad?",
    answer:
      "El instructivo (campo 30) pide verificar la relación de uniformidad: la iluminancia mínima tiene que ser igual o mayor que la iluminancia media dividida por dos.",
  },
  {
    question: "¿De dónde sale el valor requerido de cada puesto?",
    answer:
      "De la legislación vigente: el protocolo pide informar, para cada punto, el valor medido en lux y el requerido por la norma. La plantilla deja esa columna para que la cargue el profesional.",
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
        El protocolo de iluminación es el formato de la Resolución SRT 84/2012 para informar la
        medición de la iluminación en el ambiente laboral. Es obligatorio para quien mide, y la
        medición vale 12 meses. La{" "}
        <a href="/recursos/protocolo-medicion-iluminacion-shipsafe.xlsx">plantilla en Excel</a>{" "}
        trae los campos del instructivo ordenados en hojas, y calcula la uniformidad y si cada
        punto cumple con el valor requerido.
      </p>

      <h2>Qué dice la Resolución SRT 84/2012</h2>
      <table>
        <thead>
          <tr>
            <th>Artículo</th>
            <th>Qué establece</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Art. 1</td>
            <td>
              Aprueba el Protocolo para la Medición de la Iluminación en el Ambiente Laboral, de
              uso obligatorio para todos los que deban medir el nivel de iluminación.
            </td>
          </tr>
          <tr>
            <td>Art. 2</td>
            <td>Los valores de la medición tienen una validez de 12 meses.</td>
          </tr>
          <tr>
            <td>Art. 3</td>
            <td>La SRT publica una guía práctica que puede consultarse para hacer la medición.</td>
          </tr>
        </tbody>
      </table>

      <h2>Qué datos lleva el protocolo</h2>
      <ul>
        <li>
          <strong>Empresa:</strong> razón social, domicilio, localidad, provincia, código postal,
          CUIT y horarios o turnos de trabajo.
        </li>
        <li>
          <strong>Instrumento:</strong> marca, modelo y número de serie, fecha de la última
          calibración y copia del certificado del laboratorio.
        </li>
        <li>
          <strong>Medición:</strong> metodología (el instructivo recomienda la de la guía
          práctica), fecha, hora de inicio y de fin, condiciones atmosféricas y condiciones normales
          de los puestos.
        </li>
        <li>
          <strong>Plano o croquis</strong> con los puntos donde se midió.
        </li>
        <li>
          <strong>Por cada punto:</strong> hora, sector, puesto, tipo de iluminación (natural,
          artificial o mixta), tipo de fuente, sistema (general, localizada o mixta), uniformidad,
          valor medido en lux y valor requerido por la legislación.
        </li>
        <li>
          <strong>Conclusiones y recomendaciones</strong> para adecuar lo que no cumple.
        </li>
      </ul>

      <h2>La uniformidad</h2>
      <p>
        El campo 30 del instructivo pide la relación de uniformidad: la iluminancia mínima tiene que
        ser igual o mayor que la media dividida por dos. En la plantilla se cargan las dos y la
        columna dice si cumple.
      </p>

      <h2>Lo que pasa después de la medición</h2>
      <p>
        Las recomendaciones del protocolo son el punto de partida, no el final: cada puesto que no
        cumple necesita alguien que lo corrija, una fecha y una verificación antes de la próxima
        medición. Con varias sedes, además, cada una tiene su vencimiento.
      </p>
      <p>
        En SHIPSAFE, lo que no cumple queda como desvío con responsable, fecha y verificación del
        cierre, y la plataforma avisa antes de que venzan las mediciones. Ver{" "}
        <Link href="/software-seguridad-e-higiene-argentina">
          software de seguridad e higiene en Argentina
        </Link>
        . El otro protocolo con la misma validez es el de{" "}
        <Link href="/protocolo-medicion-ruido">medición de ruido</Link>, y los dos forman parte de lo
        que releva el <Link href="/rgrl-relevamiento-general-de-riesgos-laborales">RGRL</Link>.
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
