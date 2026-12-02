import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "registro-entrega-epp";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Registro de entrega de EPP para Latinoamérica (02/12/2026). Volumen en
 * claude/experimento-plantillas-2026-12-02.md. Fuentes leídas el 02/12:
 * - México: NOM-017-STPS-2024 (DOF 28/03/2025), 5.3, 5.9, 5.10, 5.12; deja sin
 *   efecto la NOM-017-STPS-2008 (transitorio tercero). platiica.economia.gob.mx.
 * - Perú: Ley 29783 art. 60 (congreso.gob.pe); DS 005-2012-TR art. 33 f) y
 *   formato de la RM 050-2013-TR (copia con anexos de la UNASAM).
 * - Colombia: Ley 9 de 1979, arts. 122 y 123 (normograma de Cancillería).
 * - Chile: DS 594 art. 53, según la Dirección del Trabajo (dt.gob.cl).
 * - Argentina: Res. SRT 299/11 (ver la página propia).
 */
const FAQS = [
  {
    question: "¿Qué datos lleva un registro de entrega de EPP?",
    answer:
      "Fecha, nombre y documento del trabajador, puesto, el elemento entregado con su marca o certificación, cantidad, motivo de la entrega y la firma de quien lo recibe. Conviene sumar la fecha estimada de reposición.",
  },
  {
    question: "¿El trabajador tiene que firmar cada entrega?",
    answer:
      "La firma es lo que prueba que la entrega existió. En México, la NOM-017-STPS-2024 pide el nombre y la firma de quien recibió el equipo en el registro de los desechables; en Perú, el formato referencial de la RM 050-2013-TR tiene una columna de firma por trabajador.",
  },
  {
    question: "¿Cada cuánto se repone el EPP?",
    answer:
      "Depende del elemento, del uso y de lo que diga el fabricante. Lo práctico es definir una frecuencia por elemento y por puesto, y reponer antes si se rompe o se pierde, registrando el motivo.",
  },
  {
    question: "¿Sirve para Argentina?",
    answer:
      "Para Argentina conviene usar el formulario de la Resolución SRT 299/11, que tiene campos propios. Está en la página de la constancia de entrega de EPP.",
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
    <ArticleLayout slug={SLUG} eyebrow="Plantillas" faqs={FAQS} plantilla>
      <p>
        Un formato para registrar cada entrega de equipos de protección personal con la firma del
        trabajador, y saber cuándo toca reponer. Está pensado para empresas que entregan EPP en
        varias sedes, obras o frentes y necesitan mostrar, cuando se lo piden, quién recibió qué y
        cuándo. La{" "}
        <a href="/recursos/registro-entrega-epp-shipsafe.xlsx">plantilla en Excel</a> trae el EPP
        por puesto, el registro con la fecha de reposición calculada y lo que pide cada país.
      </p>

      <h2>Qué datos lleva el registro</h2>
      <ul>
        <li>Fecha de entrega, trabajador, documento, puesto y sede o frente.</li>
        <li>Elemento, marca o modelo y la certificación que corresponda.</li>
        <li>Cantidad y motivo: dotación inicial, reposición por desgaste, pérdida, rotura.</li>
        <li>Frecuencia de reposición y fecha de la próxima, para no esperar a que se termine.</li>
        <li>Firma del trabajador y nombre de quien entregó.</li>
      </ul>

      <h2>Qué pide cada país</h2>
      <table>
        <thead>
          <tr>
            <th>País</th>
            <th>Qué pide</th>
            <th>Norma</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>México</td>
            <td>
              El patrón proporciona el EPP (5.3), capacita en su uso, con refuerzo al menos cada dos
              años (5.9), supervisa que se use (5.10) y lleva registros de revisión, reposición,
              limpieza, mantenimiento y disposición final. En los desechables, el registro de
              entrega y reposición lleva el nombre y la firma de quien lo recibió (5.12).
            </td>
            <td>NOM-017-STPS-2024, que dejó sin efecto la NOM-017-STPS-2008</td>
          </tr>
          <tr>
            <td>Perú</td>
            <td>
              El empleador proporciona EPP adecuados al trabajo y a los riesgos, y verifica su uso
              efectivo. El registro de equipos de seguridad o emergencia es obligatorio; el formato
              referencial pide nombre, DNI, área, fecha de entrega, fecha de renovación y firma.
            </td>
            <td>Ley 29783, art. 60; DS 005-2012-TR, art. 33 f); RM 050-2013-TR</td>
          </tr>
          <tr>
            <td>Colombia</td>
            <td>
              Todo empleador proporciona a cada trabajador, sin costo, elementos de protección
              personal en cantidad y calidad acordes con los riesgos, ajustados a las normas
              oficiales.
            </td>
            <td>Ley 9 de 1979, arts. 122 y 123</td>
          </tr>
          <tr>
            <td>Chile</td>
            <td>
              El empleador proporciona libre de costo los elementos adecuados al riesgo, con el
              adiestramiento para usarlos, y los mantiene en buen estado.
            </td>
            <td>DS 594, art. 53 (según la Dirección del Trabajo)</td>
          </tr>
          <tr>
            <td>Argentina</td>
            <td>
              Constancia de entrega de ropa de trabajo y EPP con el formulario de la resolución. Ver
              la <Link href="/blog/constancia-entrega-epp-res-srt-299-11">constancia de la Res. SRT
              299/11</Link>.
            </td>
            <td>Res. SRT 299/11</td>
          </tr>
        </tbody>
      </table>

      <h2>Errores comunes</h2>
      <ul>
        <li>
          <strong>Una planilla general sin firma.</strong> Si el trabajador no firmó, no hay forma
          de mostrar que recibió el elemento.
        </li>
        <li>
          <strong>Registrar solo la primera entrega.</strong> Las reposiciones por pérdida o rotura
          son las que explican el consumo y las que más se olvidan.
        </li>
        <li>
          <strong>Sin fecha de reposición.</strong> El EPP se compra cuando se termina y no hay
          forma de prever cuánto hace falta en cada sede.
        </li>
        <li>
          <strong>Una planilla distinta por sede.</strong> Cuando alguien pide el historial de un
          trabajador que pasó por dos sedes, hay que juntarlo a mano.
        </li>
      </ul>
      <p>
        Qué elemento corresponde a cada puesto sale de la evaluación de riesgos. Para armarlo está la{" "}
        <Link href="/blog/matriz-de-epp-plantilla-excel">matriz de EPP por puesto</Link>.
      </p>

      <h2>Cómo lo lleva SHIPSAFE</h2>
      <p>
        La entrega se registra en el sistema y el trabajador la firma en el momento o a distancia,
        por link, QR o email: confirma con su documento, revisa lo que recibió y firma con el dedo.
        Queda la constancia en PDF y el historial de entregas de cada trabajador, en todas las
        sedes.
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
