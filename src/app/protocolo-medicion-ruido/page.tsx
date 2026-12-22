import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "protocolo-medicion-ruido";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Protocolo de ruido, Res. SRT 85/12 (22/12/2026). "protocolo de ruido" tiene de
 * 100 a 1.000 búsquedas por mes en Argentina (Planificador, dic 2025 a nov 2026) y
 * el autocompletado pide "excel", "editable" y "ejemplo".
 * Fuente: Res. SRT 85/2012, texto y anexo en argentina.gob.ar (norma 193617),
 * leídos el 22/12: arts. 1 a 5 y los 42 campos del instructivo.
 * No se citan límites de exposición (Res. MTESS 295/03): no se leyeron.
 */
const FAQS = [
  {
    question: "¿Qué es el protocolo de ruido?",
    answer:
      "Es el formato que aprobó la Resolución SRT 85/2012 para informar la medición del nivel de ruido en el ambiente laboral. Es de uso obligatorio para todos los que deban medir el nivel de ruido.",
  },
  {
    question: "¿Cada cuánto se hace la medición de ruido?",
    answer:
      "El artículo 2 de la Resolución SRT 85/2012 dice que los valores de la medición tienen una validez de 12 meses.",
  },
  {
    question: "¿Qué instrumento se usa?",
    answer:
      "El instructivo pide un medidor de nivel sonoro integrador, la fecha de su última calibración en laboratorio y una copia del certificado de calibración.",
  },
  {
    question: "¿La plantilla reemplaza al protocolo oficial?",
    answer:
      "No. Sirve para relevar y ordenar los datos con los mismos campos del instructivo. El informe lo firma el profesional que hizo la medición, en el formato oficial.",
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
        El protocolo de ruido es el formato de la Resolución SRT 85/2012 para informar la medición
        del nivel de ruido en el ambiente laboral. Es obligatorio para quien mide, y la medición
        vale 12 meses. La{" "}
        <a href="/recursos/protocolo-medicion-ruido-shipsafe.xlsx">plantilla en Excel</a> trae los
        campos del instructivo ordenados en hojas: datos de la medición, puntos de medición y
        conclusiones, con el vencimiento calculado.
      </p>

      <h2>Qué dice la Resolución SRT 85/2012</h2>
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
              Aprueba el Protocolo para la Medición del Nivel de Ruido en el Ambiente Laboral, de
              uso obligatorio para todos los que deban medir el nivel de ruido.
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
          <strong>Empresa:</strong> razón social, domicilio, localidad, provincia, código postal y
          CUIT.
        </li>
        <li>
          <strong>Instrumento:</strong> marca, modelo y número de serie del medidor de nivel sonoro
          integrador, fecha de su última calibración en laboratorio y copia del certificado.
        </li>
        <li>
          <strong>Medición:</strong> fecha, hora de inicio y de fin, duración de la jornada, y las
          condiciones normales de los puestos y durante la medición.
        </li>
        <li>
          <strong>Plano o croquis</strong> con los puntos donde se midió.
        </li>
        <li>
          <strong>Por cada punto:</strong> sector, puesto, tiempo de exposición, tiempo de
          integración, tipo de ruido, nivel pico (LCpico, en dBC), nivel equivalente (LAeq,Te, en
          dBA), suma de fracciones, dosis y si cumple.
        </li>
        <li>
          <strong>Conclusiones y recomendaciones</strong> para adecuar lo que no cumple.
        </li>
      </ul>

      <h2>Lo que pasa después de la medición</h2>
      <p>
        El protocolo termina con recomendaciones. Lo que suele quedar sin seguimiento es eso: el
        puesto que no cumplió, quién se encarga de corregirlo y para cuándo, y la verificación de
        que se corrigió antes de la próxima medición. En una empresa con varias sedes, además, hay
        que saber cuándo vence la medición de cada una.
      </p>
      <p>
        En SHIPSAFE, lo que no cumple queda como desvío con responsable, fecha y verificación del
        cierre, y la plataforma avisa antes de que venzan las mediciones. Ver{" "}
        <Link href="/software-seguridad-e-higiene-argentina">
          software de seguridad e higiene en Argentina
        </Link>
        . El otro protocolo que se pide todos los años es el de{" "}
        <Link href="/protocolo-medicion-iluminacion">medición de iluminación</Link>, y los dos
        forman parte de lo que releva el{" "}
        <Link href="/rgrl-relevamiento-general-de-riesgos-laborales">RGRL</Link>.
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
