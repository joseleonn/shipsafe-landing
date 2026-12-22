import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "software-seguridad-e-higiene-argentina";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Página de Argentina (22/12/2026). Todos los demás países tenían su página de
 * software y Argentina solo tenía la comparativa, que el 20/12 estaba en
 * posición 25 para búsquedas de Argentina. En "software de seguridad e higiene"
 * (google.com.ar, 22/12) salen systemidea, sehigiene, Capterra, vinser, genesis,
 * previnnova, gestionsyso y Comparasoftware; SHIPSAFE fuera del top 9.
 *
 * Fuentes leídas el 22/12/2026:
 * - argentina.gob.ar, "Higiene y seguridad en el trabajo: normativa nacional":
 *   Ley 19.587 y Dec. 351/79, Dec. 911/96 (construcción), Dec. 617/97 (agraria),
 *   Dec. 249/07 (minera).
 * - argentina.gob.ar/srt/prevencion/relevamiento-riesgos: RGRL por Res. SRT 463/09,
 *   529/09 y 741/10; 30 días desde la afiliación.
 * - Res. SRT 529/09 art. 3 (sustituye el art. 20 de la 463/09): aviso de la ART con
 *   45 días antes de la renovación; RGRL completo y plan de regularización antes de
 *   la renovación automática; sin eso no se puede cambiar de ART.
 * - Res. SRT 25/2018 (nota de la SRT del 9/4/2018): las ART desarrollan un sistema
 *   electrónico para cargar el RGRL.
 * - Res. SRT 299/11 arts. 1 a 3 y Disposición GP 2/2021 arts. 1 y 4: ya verificadas
 *   en el artículo del blog sobre la constancia de entrega de EPP.
 * - Res. SRT 51/97 y 35/98: ya verificadas el 02/12 para la página de construcción.
 * - Res. SRT 84/12 y 85/12, arts. 1 y 2 (22/12, argentina.gob.ar): protocolos de
 *   iluminación y ruido, validez de 12 meses.
 * No se afirma que SHIPSAFE "cumpla" ninguna norma: se dice qué registra.
 */
const FAQS = [
  {
    question: "¿Qué hace un software de seguridad e higiene en Argentina?",
    answer:
      "Ordena lo que el servicio de higiene y seguridad hace en campo: inspecciones, desvíos con responsable y fecha, entregas de EPP con la firma del trabajador, permisos de trabajo y ATS, capacitaciones y accidentes. Así, cuando la ART, el cliente o un inspector piden la evidencia, ya está registrada con fecha, hora y usuario.",
  },
  {
    question: "¿Se puede llevar la constancia de entrega de EPP de la Res. SRT 299/11 en forma digital?",
    answer:
      "Sí. La Disposición GP 2/2021 de la SRT permite completarla con aplicaciones de software. Pide que el trabajador pueda rechazar la firma por lo que no recibió o firmar con observaciones, y que la aplicación garantice la seguridad e integridad de los datos e identifique a los usuarios.",
  },
  {
    question: "¿Cuándo se presenta el RGRL?",
    answer:
      "Al afiliarse a una ART, dentro de los 30 días. Después, antes de cada renovación automática del contrato: la ART avisa con al menos 45 días de anticipación y el empleador tiene que presentar el RGRL completo con su plan de regularización (Res. SRT 463/09, art. 20, según la Res. SRT 529/09).",
  },
  {
    question: "¿El software reemplaza al servicio de higiene y seguridad?",
    answer:
      "No. Ordena el registro y el seguimiento. Las evaluaciones, las mediciones, los programas y las firmas profesionales siguen siendo del servicio de higiene y seguridad de la empresa.",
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
        Un software de seguridad e higiene para una empresa en Argentina tiene que registrar en el
        momento lo que pasa en planta, obra o campo: inspecciones, desvíos, entregas de EPP con la
        constancia de la Res. SRT 299/11, permisos de trabajo y capacitaciones. Y lo tiene que
        tener ordenado para cuando lo pide la ART, el cliente o un inspector. SHIPSAFE está
        pensado para empresas con varias plantas, sucursales, bases u obras, donde ese registro se
        hace en distintos lugares y después alguien lo tiene que juntar.
      </p>

      <h2>Qué normas ordenan la gestión</h2>
      <table>
        <thead>
          <tr>
            <th>Norma</th>
            <th>Qué regula</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ley 19.587 y Decreto 351/79</td>
            <td>
              Las condiciones de higiene y seguridad para cualquier actividad en el país. Ver la{" "}
              <Link href="/ley-19587-guia-completa">guía de la Ley 19.587</Link>.
            </td>
          </tr>
          <tr>
            <td>Decretos 911/96, 617/97 y 249/07</td>
            <td>
              Los reglamentos propios de la construcción, la actividad agraria y la actividad
              minera.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 299/11</td>
            <td>
              La constancia de entrega de ropa de trabajo y EPP: obligatoria, una por trabajador.
              La Disposición GP 2/2021 permite llevarla con aplicaciones de software. Ver la{" "}
              <Link href="/blog/constancia-entrega-epp-res-srt-299-11">guía de la constancia</Link>{" "}
              y el <Link href="/registro-entrega-epp">registro de entrega de EPP</Link>.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 84/12 y 85/12</td>
            <td>
              Los protocolos para informar las mediciones de iluminación y de ruido. Los valores
              medidos valen 12 meses. Ver los protocolos de{" "}
              <Link href="/protocolo-medicion-iluminacion">iluminación</Link> y de{" "}
              <Link href="/protocolo-medicion-ruido">ruido</Link>, con plantilla en Excel.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 463/09 (con la 529/09)</td>
            <td>
              El Relevamiento General de Riesgos Laborales (RGRL): se presenta al afiliarse a la
              ART y antes de cada renovación del contrato, con un plan de regularización. Desde la
              Res. SRT 25/2018 se carga en un sistema electrónico de cada ART. Ver la{" "}
              <Link href="/rgrl-relevamiento-general-de-riesgos-laborales">guía del RGRL</Link>.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 51/97 y 35/98</td>
            <td>
              En construcción, el aviso de obra y el programa de seguridad. Ver el{" "}
              <Link href="/programa-de-seguridad-res-51-97">programa de seguridad</Link> y{" "}
              <Link href="/software-seguridad-higiene-construccion">construcción</Link>.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Dónde se traba en una empresa con varias sedes</h2>
      <p>
        La inspección se completa en papel durante la recorrida y después se pasa al Excel o al
        tablero. La constancia de EPP se firma en una planilla que queda en la sede. Lo que se
        detectó mal se avisa por WhatsApp y el seguimiento depende de que alguien se acuerde. Y
        cada sede lo hace a su manera. Cuando la ART visita el establecimiento, cuando el cliente
        audita o cuando hay que armar el RGRL, hay que salir a juntar la evidencia de cada lugar.
      </p>

      <h2>Qué tiene que resolver el software</h2>
      <ul>
        <li>Inspecciones desde el celular con QR por equipo y por sector, iguales en todas las sedes.</li>
        <li>Desvíos con foto, responsable, fecha límite y verificación del cierre.</li>
        <li>
          Entregas de EPP firmadas por el trabajador en el momento o a distancia, con la constancia
          en PDF y el historial de cada uno.
        </li>
        <li>Permisos de trabajo y ATS firmados en el frente por la cuadrilla y por quien autoriza.</li>
        <li>Capacitaciones con la firma de los asistentes.</li>
        <li>Indicadores por sede y de toda la empresa, calculados sobre lo que se carga.</li>
      </ul>

      <h2>Cómo lo resuelve SHIPSAFE</h2>
      <p>
        Cada equipo, vehículo o sector tiene un QR. Se escanea, se completa la inspección desde el
        celular y lo que no está bien queda como desvío con responsable y fecha; quien lo resuelve
        no lo cierra, lo verifica otra persona. La entrega de EPP se registra en el sistema y el
        trabajador la firma con su documento, en el momento o por link, QR o email. La
        implementación es acompañada y se puede empezar por un proceso o por una sede. Si la
        operación tiene varias sedes, ver{" "}
        <Link href="/software-seguridad-industrial-varias-plantas">
          software para varias plantas o sucursales
        </Link>
        .
      </p>
      <p>
        Para comparar opciones, está la{" "}
        <Link href="/mejores-software-seguridad-higiene-argentina">
          comparativa de software de seguridad e higiene en Argentina
        </Link>
        . Y si todavía lo llevan en planillas, las{" "}
        <Link href="/plantillas-seguridad-e-higiene-excel">plantillas en Excel</Link> sirven para
        unificar el formato antes de pasar a un sistema.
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
