import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "reporte-de-incidentes-y-accidentes";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Reporte de incidentes y accidentes (02/12/2026). Volumen (Planificador, todas
 * las ubicaciones): "reporte de accidente de trabajo" 1k a 10k; "formato reporte
 * de incidentes", "formato de reporte de accidentes de trabajo", "registro de
 * incidentes" 100 a 1k. Fuentes leídas el 02/12:
 * - México: Ley Federal del Trabajo, art. 504 fracc. V y VI (diputados.gob.mx).
 * - Colombia: Res. 156 de 2005 art. 3, modificado por Res. 2851 de 2015 art. 1
 *   (normograma de Cancillería); Res. 1401 de 2007 arts. 4, 6 y 7 (26/11).
 * - Perú: Ley 29783 arts. 42 y 82; DS 005-2012-TR art. 110 en la redacción que
 *   cita el DS 006-2022-TR (congreso.gob.pe).
 * - Chile: Ley 16.744 art. 76 (texto publicado por la SUSESO).
 * - Argentina: SRT, denuncia de accidentes graves en 24 h (26/11).
 * El ejemplo de la plantilla es ilustrativo.
 */
const FAQS = [
  {
    question: "¿Cuál es la diferencia entre un incidente y un accidente?",
    answer:
      "En el accidente hay una persona lesionada. En el incidente pudo haberla y no la hubo: una caída de material cerca de alguien, un equipo que falló sin herir a nadie. Los dos se reportan, porque el incidente avisa antes de que haya un lesionado.",
  },
  {
    question: "¿En cuánto tiempo hay que notificar un accidente de trabajo?",
    answer:
      "Depende del país y de la gravedad. En México, 72 horas para el aviso a la STPS. En Colombia, dos días hábiles para el informe a la EPS, la ARL y el Ministerio del Trabajo. En Perú, 24 horas para los accidentes mortales y los incidentes peligrosos. En Chile, inmediatamente. En Argentina, la ART denuncia los graves a la SRT en 24 horas.",
  },
  {
    question: "¿El reporte reemplaza a la investigación?",
    answer:
      "No. El reporte registra qué pasó y qué se hizo en el momento. La investigación busca por qué pasó y define las medidas, con un método como el árbol de causas.",
  },
  {
    question: "¿Quién completa el reporte?",
    answer:
      "Quien presenció el hecho o el supervisor del área, lo antes posible y en el lugar. Después lo revisa el responsable de seguridad, que decide si hace falta investigar.",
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
        Un formato para reportar incidentes y accidentes de trabajo apenas ocurren, y un registro
        para seguirlos hasta que cada medida está cerrada. Sirve sobre todo cuando hay varias
        sedes, obras o frentes y los reportes llegan por distintos caminos. La{" "}
        <a href="/recursos/reporte-de-incidentes-shipsafe.xlsx">plantilla en Excel</a> trae el
        reporte, el registro, un ejemplo y una hoja con lo que pide cada país.
      </p>

      <h2>Qué datos lleva el reporte</h2>
      <ul>
        <li>
          <strong>El hecho:</strong> sitio, lugar exacto, fecha y hora, tipo de hecho y quién lo
          reporta.
        </li>
        <li>
          <strong>La persona afectada, si la hay:</strong> puesto, si es propia o de un
          contratista, lesión, parte del cuerpo, atención médica y si hubo días perdidos.
        </li>
        <li>
          <strong>Qué pasó:</strong> la tarea que se estaba haciendo, los hechos en orden, el
          equipo o la sustancia involucrada, los testigos y dónde están las fotos.
        </li>
        <li>
          <strong>Qué se hizo:</strong> las medidas inmediatas, si hace falta investigar, quién
          investiga y para cuándo, y a quién se notificó.
        </li>
      </ul>
      <p>
        El reporte lleva solo hechos. «La caja cayó a un metro del operario» es un hecho. «El
        operario no prestó atención» es una opinión y no va.
      </p>

      <h2>Qué se reporta</h2>
      <ul>
        <li>Accidentes con baja o días perdidos.</li>
        <li>Accidentes sin baja: una lesión que se atendió y la persona siguió trabajando.</li>
        <li>Incidentes peligrosos y casi accidentes: pudo haber un lesionado y no lo hubo.</li>
        <li>Daños a equipos o instalaciones.</li>
      </ul>

      <h2>Plazos de notificación por país</h2>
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
              Aviso escrito o por medios electrónicos a la STPS, al Inspector del Trabajo y al
              Tribunal dentro de las 72 horas, con los datos de la empresa y del trabajador, el
              lugar y la hora, los testigos y dónde se dio la atención médica. Si el trabajador
              muere, aviso apenas se sabe.
            </td>
            <td>Ley Federal del Trabajo, art. 504, fracc. V y VI</td>
          </tr>
          <tr>
            <td>Colombia</td>
            <td>
              El empleador completa el informe del accidente dentro de los dos días hábiles y lo
              envía a la EPS, a la ARL y a la Dirección Territorial del Ministerio del Trabajo,
              con copia al trabajador. Todos los incidentes y accidentes se investigan dentro de
              los 15 días.
            </td>
            <td>Res. 156 de 2005, art. 3 (modificado por la Res. 2851 de 2015); Res. 1401 de 2007, art. 4</td>
          </tr>
          <tr>
            <td>Perú</td>
            <td>
              El empleador notifica al Ministerio de Trabajo los accidentes mortales y los
              incidentes peligrosos en un plazo máximo de 24 horas.
            </td>
            <td>Ley 29783, art. 82; reglamento (DS 005-2012-TR), art. 110</td>
          </tr>
          <tr>
            <td>Chile</td>
            <td>
              La entidad empleadora denuncia el accidente al organismo administrador
              inmediatamente de producido. Si no lo hace, pueden hacerlo el trabajador, sus
              derechohabientes, el médico o el comité paritario.
            </td>
            <td>Ley 16.744, art. 76</td>
          </tr>
          <tr>
            <td>Argentina</td>
            <td>
              En los accidentes graves, la ART o el empleador autoasegurado hace la denuncia a la
              SRT en un máximo de 24 horas.
            </td>
            <td>SRT</td>
          </tr>
        </tbody>
      </table>

      <h2>Errores comunes</h2>
      <ul>
        <li>
          <strong>Reportar solo los accidentes con baja.</strong> Los incidentes y casi
          accidentes no quedan en ningún lado, y son los que muestran dónde va a pasar el próximo.
        </li>
        <li>
          <strong>Completarlo días después.</strong> Los testigos se olvidan de detalles, el
          lugar se ordena y las fotos no se sacaron.
        </li>
        <li>
          <strong>Que el reporte termine en una carpeta.</strong> Si las medidas no tienen
          responsable, fecha y alguien que verifique, el reporte no cambia nada.
        </li>
        <li>
          <strong>Un formato distinto en cada sede.</strong> Así no se pueden comparar ni sumar,
          y nadie ve si el mismo hecho se repite en otro lugar.
        </li>
      </ul>

      <h2>Del reporte a la investigación</h2>
      <p>
        El reporte dice qué pasó. Para saber por qué y qué cambiar, el siguiente paso es la
        investigación: el{" "}
        <Link href="/arbol-de-causas-investigacion-de-accidentes">árbol de causas</Link> tiene el
        método, un generador y otra plantilla. Con los reportes del mes se calculan los{" "}
        <Link href="/indicadores-de-sst-excel">indicadores de SST</Link>.
      </p>

      <h2>Cómo lo lleva SHIPSAFE</h2>
      <p>
        El accidente se registra con el accidentado y la lesión, la inteligencia artificial
        propone un análisis de causa raíz con Ishikawa y cinco porqués, y la conclusión la firma
        el profesional. Las acciones correctivas quedan con su prioridad y el informe sale en
        PDF. Lo que se detecta en las inspecciones se sigue como{" "}
        <Link href="/gestion-desvios-seguridad-industrial">desvío</Link>, con responsable, fecha y
        verificación del cierre.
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
