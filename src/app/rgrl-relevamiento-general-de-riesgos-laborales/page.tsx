import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "rgrl-relevamiento-general-de-riesgos-laborales";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * RGRL (22/12/2026). Es la obligación de SST que en Argentina solo tiene el
 * empleador, o sea que la busca la empresa y no el estudiante: el equivalente
 * local de la 0312 en Colombia, que es lo que más mails corporativos trae.
 *
 * Fuentes leídas el 22/12/2026:
 * - argentina.gob.ar/srt/prevencion/relevamiento-riesgos: Res. SRT 463/09, 529/09
 *   y 741/10; el empleador lo presenta al afiliarse, plazo de 30 días; la ART lo
 *   informa a la SRT en 10 días; la ART visita para verificar cumplimiento.
 * - Res. SRT 529/09 (fio.unicen.edu.ar, texto publicado): sustituye los arts. 10,
 *   11 y 20 de la 463/09. Art. 10: la ART evalúa el relevamiento en 90 días hábiles
 *   desde el inicio del contrato; exentos los establecimientos móviles y los de 5 o
 *   menos trabajadores, salvo riesgo higiénico (cancerígenos, difenilos policlorados,
 *   accidentes industriales mayores). Art. 11: visitas de la ART. Art. 20: aviso con
 *   45 días antes de la renovación, RGRL completo y plan de regularización antes de
 *   la renovación automática, no se puede cambiar de ART hasta presentarlo.
 * - Nota de la SRT del 9/4/2018 sobre la Res. SRT 25/2018: sistema electrónico de
 *   RGRL desarrollado por cada ART.
 * - Instructivo de RGRL de la Provincia de Buenos Aires (gba.gob.ar, 2022): el RGRL
 *   es el Anexo I de la 463/09; el formulario "Estado de cumplimiento en el
 *   establecimiento de la normativa vigente"; el 15 de abril vence la inscripción
 *   anual en los registros de difenilos policlorados y de accidentes industriales
 *   mayores. Ese dato se atribuye al instructivo, no a una norma leída.
 * - Formulario de construcción (Anexo I de la 463/09, Dec. 911/96): versión propia.
 * - Plantilla (22/12/2026): los 161 ítems en 34 secciones, con su norma, que
 *   exportó José de SHIPSAFE (RGRL_items_SHIPSAFE.xlsx). Son los del formulario de
 *   actividades del Dec. 351/79; no se afirma que el texto sea idéntico al de cada
 *   ART, y la página pide confirmar el formulario con la ART.
 * No se dice que el RGRL vence el 15 de abril: no surge de las normas leídas.
 * El recargo del 50 % del art. 20 no se menciona porque tuvo suspensiones.
 */
const FAQS = [
  {
    question: "¿Hay una plantilla del RGRL en Excel?",
    answer:
      "Sí. La plantilla de SHIPSAFE trae los 161 ítems de las actividades alcanzadas por el Decreto 351/79, en 34 secciones y con su norma, para responder Cumple, No cumple o No aplica por establecimiento, con fecha de regularización y responsable en lo que no se cumple. Sirve para hacer el relevamiento antes de cargarlo en el sistema de la ART, que es donde se presenta.",
  },
  {
    question: "¿Qué es el RGRL?",
    answer:
      "Es el Relevamiento General de Riesgos Laborales: un formulario con carácter de declaración del empleador sobre el estado de cumplimiento de la normativa de higiene y seguridad en cada establecimiento. Es el Anexo I de la Resolución SRT 463/09 y se presenta ante la ART.",
  },
  {
    question: "¿Cuándo se presenta el RGRL?",
    answer:
      "Al afiliarse a una ART, dentro de los 30 días. Y antes de cada renovación automática del contrato: la ART avisa con al menos 45 días de anticipación y el empleador presenta el RGRL completo junto con el plan de regularización. Hasta que no lo presenta, no puede cambiarse de ART.",
  },
  {
    question: "¿Vence el 15 de abril?",
    answer:
      "No surge de la Resolución 463/09 ni de la 529/09, que atan el RGRL a la afiliación y a la renovación del contrato con la ART. Lo que vence el 15 de abril, según el instructivo de la Provincia de Buenos Aires, es la inscripción anual en los registros de difenilos policlorados y de accidentes industriales mayores, que se presentan junto con el relevamiento cuando corresponden. Conviene confirmar la fecha con la ART.",
  },
  {
    question: "¿Se presenta en papel o en forma digital?",
    answer:
      "Desde la Resolución SRT 25/2018, las ART tienen que desarrollar un sistema electrónico donde los empleadores cargan los datos del RGRL. Cada ART tiene el suyo.",
  },
  {
    question: "¿Qué pasa después de presentarlo?",
    answer:
      "La ART lo evalúa dentro de los 90 días hábiles del inicio del contrato, revisa las fechas de regularización y fija una fecha de auditoría. Después visita el establecimiento para verificar el cumplimiento y le notifica el resultado al empleador. Los establecimientos móviles y los de cinco o menos trabajadores quedan exceptuados de esa evaluación, salvo que declaren riesgo higiénico.",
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
        El RGRL (Relevamiento General de Riesgos Laborales) es la declaración que el empleador le
        presenta a su ART sobre cuánto cumple, en cada establecimiento, la normativa de higiene y
        seguridad. Se presenta al afiliarse y antes de cada renovación del contrato con la ART,
        junto con un plan para regularizar lo que no se cumple. Abajo está qué dicen las
        resoluciones de la SRT, cómo se presenta hoy y qué conviene tener ordenado antes de
        completarlo. También hay una <a href="/recursos/rgrl-relevamiento-general-de-riesgos-laborales-shipsafe.xlsx">plantilla en Excel con los 161 ítems</a>{" "}
        para relevar cada establecimiento antes de cargarlo.
      </p>

      <h2>Qué dicen las normas</h2>
      <table>
        <thead>
          <tr>
            <th>Norma</th>
            <th>Qué establece</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Res. SRT 463/09, Anexo I</td>
            <td>
              El formulario del RGRL: el estado de cumplimiento de la normativa vigente en cada
              establecimiento. Hay versiones según el reglamento que aplica; la de construcción,
              por ejemplo, sigue el Decreto 911/96.
            </td>
          </tr>
          <tr>
            <td>SRT, relevamiento de riesgos</td>
            <td>
              El empleador lo presenta al afiliarse a una ART, con un plazo de 30 días, y la ART
              lo informa a la SRT en 10 días.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 463/09, art. 20 (texto de la Res. 529/09)</td>
            <td>
              La ART avisa al empleador con al menos 45 días de anticipación a la renovación del
              contrato. Antes de la renovación automática, el empleador presenta el RGRL completo
              y su plan de regularización. Mientras no lo haga, no puede cambiarse de ART.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 463/09, art. 10 (texto de la Res. 529/09)</td>
            <td>
              Dentro de los 90 días hábiles del inicio del contrato, la ART evalúa el relevamiento,
              revisa las fechas de regularización y fija una fecha de auditoría. Quedan exceptuados
              los establecimientos móviles y los de cinco o menos trabajadores, salvo riesgo
              higiénico (cancerígenos, difenilos policlorados o accidentes industriales mayores).
            </td>
          </tr>
          <tr>
            <td>Res. SRT 463/09, art. 11 (texto de la Res. 529/09)</td>
            <td>
              La ART visita al empleador para verificar el estado de cumplimiento y le notifica el
              resultado.
            </td>
          </tr>
          <tr>
            <td>Res. SRT 25/2018</td>
            <td>
              Las ART desarrollan un sistema electrónico donde el empleador carga los datos del
              RGRL.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Sobre la fecha: es común leer que el RGRL vence el 15 de abril. Las resoluciones 463/09 y
        529/09 lo atan a la afiliación y a la renovación del contrato con la ART. El 15 de abril
        aparece, según el instructivo de la Provincia de Buenos Aires, como vencimiento de la
        inscripción anual en los registros de difenilos policlorados y de accidentes industriales
        mayores, para quienes están alcanzados. La fecha concreta de cada empresa la da su ART.
      </p>

      <h2>Cómo se arma</h2>
      <ol>
        <li>
          <strong>Un relevamiento por establecimiento.</strong> Cada sede, planta u obra tiene su
          formulario, con su cantidad de trabajadores y su actividad.
        </li>
        <li>
          <strong>Respuesta por cada ítem.</strong> El formulario pregunta si se cumple cada
          requisito de la normativa que aplica a la actividad.
        </li>
        <li>
          <strong>Plan de regularización.</strong> Lo que no se cumple va con una fecha para
          regularizarlo. Esas fechas son las que después revisa la ART.
        </li>
        <li>
          <strong>Carga en el sistema de la ART.</strong> Desde 2018, cada ART tiene su sistema
          electrónico.
        </li>
      </ol>

      <h2>Plantilla en Excel con los 161 ítems</h2>
      <p>
        La <a href="/recursos/rgrl-relevamiento-general-de-riesgos-laborales-shipsafe.xlsx">plantilla del RGRL</a> trae los 161 ítems que usa SHIPSAFE para las
        actividades alcanzadas por el Decreto 351/79, ordenados en 34 secciones y con la norma que
        respalda cada uno. Cada ítem se responde con Cumple, No cumple o No aplica. Los que no se
        cumplen llevan fecha de regularización y responsable, y la planilla marca los que no tienen
        fecha o ya vencieron. Una hoja de resumen calcula el porcentaje de cumplimiento por sección.
      </p>
      <p>
        Sirve para hacer el relevamiento en cada sede antes de cargarlo en el sistema de la ART, que
        es donde se presenta. Construcción tiene su propio formulario (Decreto 911/96) y no está
        incluido. Antes de cargarlo, conviene confirmar con la ART qué formulario corresponde a la
        actividad.
      </p>
      <table>
        <thead>
          <tr>
            <th>Sección</th>
            <th>Ítems</th>
            <th>N.°</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Servicio de Higiene y Seguridad</td>
            <td>3</td>
            <td>1 a 3</td>
          </tr>
          <tr>
            <td>Servicio de Medicina del Trabajo</td>
            <td>3</td>
            <td>4 a 6</td>
          </tr>
          <tr>
            <td>Herramientas</td>
            <td>6</td>
            <td>7 a 12</td>
          </tr>
          <tr>
            <td>Máquinas y Equipos</td>
            <td>5</td>
            <td>13 a 17</td>
          </tr>
          <tr>
            <td>Espacios de Trabajo</td>
            <td>3</td>
            <td>18 a 20</td>
          </tr>
          <tr>
            <td>Ergonomía</td>
            <td>3</td>
            <td>21 a 23</td>
          </tr>
          <tr>
            <td>Protección Contra Incendios</td>
            <td>11</td>
            <td>24 a 34</td>
          </tr>
          <tr>
            <td>Almacenaje</td>
            <td>3</td>
            <td>35 a 37</td>
          </tr>
          <tr>
            <td>Almacenaje de Sustancias Peligrosas</td>
            <td>6</td>
            <td>38 a 43</td>
          </tr>
          <tr>
            <td>Sustancias Peligrosas</td>
            <td>8</td>
            <td>44 a 51</td>
          </tr>
          <tr>
            <td>Riesgo Eléctrico</td>
            <td>12</td>
            <td>52 a 63</td>
          </tr>
          <tr>
            <td>Aparatos Sometidos a Presión</td>
            <td>7</td>
            <td>64 a 70</td>
          </tr>
          <tr>
            <td>Equipos de Protección Personal</td>
            <td>4</td>
            <td>71 a 74</td>
          </tr>
          <tr>
            <td>Iluminación y Color</td>
            <td>7</td>
            <td>75 a 81</td>
          </tr>
          <tr>
            <td>Condiciones Higrotérmicas</td>
            <td>5</td>
            <td>82 a 86</td>
          </tr>
          <tr>
            <td>Radiaciones Ionizantes</td>
            <td>4</td>
            <td>87 a 90</td>
          </tr>
          <tr>
            <td>Láseres</td>
            <td>2</td>
            <td>91 a 92</td>
          </tr>
          <tr>
            <td>Radiaciones No Ionizantes</td>
            <td>8</td>
            <td>93 a 100</td>
          </tr>
          <tr>
            <td>Provisión de Agua</td>
            <td>3</td>
            <td>101 a 103</td>
          </tr>
          <tr>
            <td>Desagües Industriales</td>
            <td>4</td>
            <td>104 a 107</td>
          </tr>
          <tr>
            <td>Baños, Vestuarios y Comedores</td>
            <td>5</td>
            <td>108 a 112</td>
          </tr>
          <tr>
            <td>Aparatos para Izar</td>
            <td>9</td>
            <td>113 a 121</td>
          </tr>
          <tr>
            <td>Capacitación</td>
            <td>3</td>
            <td>122 a 124</td>
          </tr>
          <tr>
            <td>Primeros Auxilios</td>
            <td>1</td>
            <td>125</td>
          </tr>
          <tr>
            <td>Vehículos</td>
            <td>9</td>
            <td>126 a 134</td>
          </tr>
          <tr>
            <td>Contaminación Ambiental</td>
            <td>2</td>
            <td>135 a 136</td>
          </tr>
          <tr>
            <td>Ruidos</td>
            <td>2</td>
            <td>137 a 138</td>
          </tr>
          <tr>
            <td>Ultrasonidos e Infrasonidos</td>
            <td>2</td>
            <td>139 a 140</td>
          </tr>
          <tr>
            <td>Vibraciones</td>
            <td>2</td>
            <td>141 a 142</td>
          </tr>
          <tr>
            <td>Utilización de Gases</td>
            <td>4</td>
            <td>143 a 146</td>
          </tr>
          <tr>
            <td>Soldadura</td>
            <td>3</td>
            <td>147 a 149</td>
          </tr>
          <tr>
            <td>Escaleras</td>
            <td>2</td>
            <td>150 a 151</td>
          </tr>
          <tr>
            <td>Mantenimiento Preventivo</td>
            <td>7</td>
            <td>152 a 158</td>
          </tr>
          <tr>
            <td>Registros</td>
            <td>3</td>
            <td>159 a 161</td>
          </tr>
        </tbody>
      </table>

      <h2>Qué conviene tener ordenado antes</h2>
      <p>
        El RGRL es una declaración. Lo que la respalda es la evidencia del día a día: que las
        inspecciones de extintores, tableros y equipos se hicieron, que la entrega de EPP está
        firmada por cada trabajador, que las capacitaciones tienen asistentes firmados y que lo
        que se detectó mal se resolvió. Cuando la ART visita para verificar, eso es lo que mira.
      </p>
      <p>
        En una empresa con varias sedes, el problema suele ser que esa evidencia está en planillas
        distintas en cada una, y el RGRL obliga a responder por cada establecimiento. Estas
        plantillas sirven para unificar el formato:
      </p>
      <ul>
        <li>
          <Link href="/formato-inspeccion-de-extintores">Inspección de extintores</Link> y la{" "}
          <Link href="/calculadora-carga-de-fuego">calculadora de carga de fuego</Link>.
        </li>
        <li>
          <Link href="/registro-entrega-epp">Registro de entrega de EPP</Link> y la{" "}
          <Link href="/blog/constancia-entrega-epp-res-srt-299-11">
            constancia de la Res. SRT 299/11
          </Link>
          .
        </li>
        <li>
          <Link href="/reporte-actos-y-condiciones-inseguras">
            Reporte de actos y condiciones inseguras
          </Link>
          , para lo que se detecta en las recorridas.
        </li>
        <li>
          La <Link href="/matriz-de-riesgos-argentina">matriz de riesgos por puesto</Link>, que
          junto con el RGRL forma el Mapa de Riesgos de la Res. SRT 905/15.
        </li>
        <li>
          Protocolos de medición de{" "}
          <Link href="/protocolo-medicion-ruido">ruido</Link> e{" "}
          <Link href="/protocolo-medicion-iluminacion">iluminación</Link>, que valen 12 meses.
        </li>
        <li>
          <Link href="/indicadores-de-sst-excel">Indicadores de SST</Link> y la{" "}
          <Link href="/calculadora-indices-accidentabilidad">
            calculadora de índices de accidentabilidad
          </Link>
          .
        </li>
      </ul>

      <h2>Dónde entra SHIPSAFE</h2>
      <p>
        En SHIPSAFE el RGRL se completa por establecimiento con los mismos 161 ítems, y queda un
        informe con el resultado de cada sección. La presentación se sigue haciendo en el sistema de
        la ART. Además, la evidencia que respalda las respuestas ya está registrada por
        establecimiento cuando la ART viene a verificar: inspecciones con QR, desvíos con
        responsable y fecha hasta el cierre, entregas de EPP firmadas y capacitaciones. Ver{" "}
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
