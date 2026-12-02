import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "indicadores-de-sst-excel";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Indicadores de SST (02/12/2026). Volumen (Planificador, todas las ubicaciones):
 * "indicadores de sst", "indicadores de seguridad y salud en el trabajo",
 * "indicadores de accidentabilidad" 100 a 1k cada una.
 * Fórmulas: las mismas de la calculadora, leídas el 17/11:
 * - Argentina: SRT, informe anual de accidentabilidad laboral.
 * - Colombia: Res. 0312 de 2019, art. 30.
 * - Perú: RM 050-2013-TR, Anexo 1.
 * Los indicadores de gestión son práctica habitual, no fórmulas normativas.
 */
const FAQS = [
  {
    question: "¿Qué indicadores de SST conviene medir?",
    answer:
      "Los de resultado que pide la norma del país (frecuencia, gravedad o severidad, incidencia) y, junto con ellos, indicadores de gestión: inspecciones hechas sobre las programadas, desvíos cerrados sobre los detectados, días hasta el cierre y capacitaciones hechas.",
  },
  {
    question: "¿Cada cuánto se calculan?",
    answer:
      "En Colombia, la Resolución 0312 define la frecuencia y la severidad por mes. En la práctica conviene calcularlos todos los meses y mirar el acumulado del año, así una tendencia se ve antes de que termine el período.",
  },
  {
    question: "¿Que bajen los accidentes es siempre buena señal?",
    answer:
      "No necesariamente. Pueden bajar porque se previno o porque se dejó de registrar. Si al mismo tiempo bajan las inspecciones realizadas o los incidentes reportados, conviene revisar el registro antes de festejar.",
  },
  {
    question: "¿Sirve para un país que no es Argentina, Colombia o Perú?",
    answer:
      "Los indicadores de gestión sirven en cualquier país. Para los de resultado, hay que usar la fórmula que defina la norma o la aseguradora de ese país.",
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
        Una <a href="/recursos/indicadores-sst-shipsafe.xlsx">plantilla en Excel</a> para llevar
        los indicadores de seguridad y salud en el trabajo mes a mes: se cargan los datos del mes
        y los indicadores se calculan solos, con la fórmula oficial de Argentina, Colombia y Perú.
        Suma indicadores de gestión, que son los que muestran si la prevención se está haciendo,
        no solo cuántos accidentes hubo. Sirve para una sede o para comparar varias.
      </p>

      <h2>Indicadores de resultado: la fórmula de cada país</h2>
      <table>
        <thead>
          <tr>
            <th>País</th>
            <th>Indicador</th>
            <th>Fórmula</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Argentina (SRT)</td>
            <td>Índice de incidencia</td>
            <td>Casos con días de baja o secuela ÷ trabajadores × 1.000</td>
          </tr>
          <tr>
            <td>Argentina (SRT)</td>
            <td>Índice de pérdida</td>
            <td>Jornadas no trabajadas ÷ trabajadores × 1.000</td>
          </tr>
          <tr>
            <td>Colombia (Res. 0312, art. 30)</td>
            <td>Frecuencia de accidentalidad</td>
            <td>Accidentes del mes ÷ trabajadores del mes × 100</td>
          </tr>
          <tr>
            <td>Colombia (Res. 0312, art. 30)</td>
            <td>Severidad de accidentalidad</td>
            <td>(Días de incapacidad + días cargados del mes) ÷ trabajadores × 100</td>
          </tr>
          <tr>
            <td>Colombia (Res. 0312, art. 30)</td>
            <td>Ausentismo por causa médica</td>
            <td>Días de ausencia por incapacidad ÷ días programados × 100</td>
          </tr>
          <tr>
            <td>Perú (RM 050-2013-TR)</td>
            <td>Índice de frecuencia</td>
            <td>Accidentes incapacitantes × 1.000.000 ÷ horas hombre trabajadas</td>
          </tr>
          <tr>
            <td>Perú (RM 050-2013-TR)</td>
            <td>Índice de gravedad</td>
            <td>Días perdidos × 1.000.000 ÷ horas hombre trabajadas</td>
          </tr>
          <tr>
            <td>Perú (RM 050-2013-TR)</td>
            <td>Índice de accidentabilidad</td>
            <td>Frecuencia × gravedad ÷ 1.000</td>
          </tr>
        </tbody>
      </table>
      <p>
        Para un cálculo puntual, sin planilla, está la{" "}
        <Link href="/calculadora-indices-accidentabilidad">calculadora de índices</Link>.
      </p>

      <h2>Indicadores de gestión</h2>
      <p>
        Los de resultado miden lo que ya pasó. Los de gestión miden si se está haciendo lo que
        previene. No los pide una norma con una fórmula fija; son práctica habitual.
      </p>
      <ul>
        <li>
          <strong>Inspecciones realizadas sobre programadas.</strong> Si baja, se está detectando
          menos, aunque nadie lo haya decidido.
        </li>
        <li>
          <strong>Desvíos cerrados sobre detectados.</strong> Muestra si lo que se encuentra se
          resuelve o se acumula.
        </li>
        <li>
          <strong>Días promedio hasta el cierre.</strong> El tiempo que un problema detectado
          sigue abierto en la operación.
        </li>
        <li>
          <strong>Capacitaciones realizadas sobre programadas.</strong>
        </li>
        <li>
          <strong>Incidentes reportados por cada accidente con baja.</strong> Si casi no se
          reportan incidentes, lo más probable es que no se estén registrando.
        </li>
      </ul>

      <h2>Cómo leerlos</h2>
      <ul>
        <li>
          <strong>Nunca uno solo.</strong> Menos accidentes con menos inspecciones no es lo mismo
          que menos accidentes con las inspecciones al día.
        </li>
        <li>
          <strong>Mes a mes y acumulado.</strong> Un mes aislado engaña; la tendencia del año, no
          tanto.
        </li>
        <li>
          <strong>Por sede.</strong> El promedio de la empresa esconde a la sede que está peor.
        </li>
      </ul>

      <h2>Errores comunes</h2>
      <ul>
        <li>
          <strong>Mezclar fórmulas de países distintos.</strong> El índice de frecuencia de Perú
          (por millón de horas) y la frecuencia de Colombia (cada 100 trabajadores) no se pueden
          comparar entre sí.
        </li>
        <li>
          <strong>Cargar los datos a fin de año.</strong> Los indicadores sirven para corregir a
          tiempo; calculados en diciembre, solo describen.
        </li>
        <li>
          <strong>Tomar las horas trabajadas de una estimación.</strong> Si las horas no son
          reales, el índice tampoco.
        </li>
      </ul>

      <h2>Cómo lo lleva SHIPSAFE</h2>
      <p>
        Los indicadores de gestión salen solos de lo que se registra en el día a día: el tiempo
        promedio de cierre de los desvíos, la tasa de inspecciones realizadas sobre las
        programadas, la reincidencia del mismo hallazgo y los desvíos cerrados sobre los
        abiertos, sin pasar datos a otra planilla. Los accidentes y su
        investigación quedan en la misma plataforma. Para reportar un hecho, está el{" "}
        <Link href="/reporte-de-incidentes-y-accidentes">formato de reporte de incidentes</Link>.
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
