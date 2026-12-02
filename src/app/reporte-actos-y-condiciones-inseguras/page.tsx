import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "reporte-actos-y-condiciones-inseguras";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Reporte de actos y condiciones inseguras (02/12/2026). Reemplaza a la
 * "planilla de desvíos" del experimento por decisión de José. Volumen en
 * claude/experimento-plantillas-2026-12-02.md. Normas leídas el 02/12 en su
 * texto oficial: Ley 29783 art. 79 g) y h); Dec. 1072/2015 arts. 2.2.4.6.10
 * num. 4 y 2.2.4.6.12 num. 11.
 */
const FAQS = [
  {
    question: "¿Qué diferencia hay entre un acto y una condición insegura?",
    answer:
      "El acto inseguro es lo que hace una persona: trabajar sin el EPP, sacar una guarda, usar una herramienta para lo que no es. La condición insegura es cómo está el lugar o el equipo: piso con aceite, cable pelado, escalera rota. Muchas veces aparecen juntos.",
  },
  {
    question: "¿Quién puede reportar?",
    answer:
      "Cualquier trabajador, propio o contratista. Cuantos más ojos reportan, más se ve. Por eso conviene que la tarjeta sea corta y que el nombre de quien reporta sea opcional.",
  },
  {
    question: "¿Cuándo se cierra un reporte?",
    answer:
      "Cuando alguien distinto de quien lo corrigió va a mirar y verifica que la corrección se hizo. Si no alcanza, el reporte vuelve a abrirse. Marcarlo como resuelto sin verificar es lo que hace que el mismo problema aparezca otra vez.",
  },
  {
    question: "¿Sirve para medir algo?",
    answer:
      "Sí: cuántos reportes hay por sede, cuántos se cierran, cuánto tardan y cuáles se repiten. La plantilla calcula los abiertos, los cerrados, el porcentaje cerrado y los días promedio. Para los indicadores generales está la plantilla de indicadores de SST.",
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
        Una tarjeta para que cualquier trabajador reporte un acto o una condición insegura en el
        momento, y una hoja para seguir cada reporte hasta que alguien verifica que se corrigió. La{" "}
        <a href="/recursos/reporte-actos-condiciones-inseguras-shipsafe.xlsx">plantilla en Excel</a>{" "}
        trae la tarjeta, el seguimiento con estados e indicadores calculados, y lo que pide cada
        país.
      </p>

      <h2>Qué lleva la tarjeta</h2>
      <ul>
        <li>Fecha, hora, sede y lugar exacto.</li>
        <li>Si es un acto o una condición, y qué se vio, con foto si se puede.</li>
        <li>Si se detuvo la tarea o se aisló el área, y qué se hizo en el momento.</li>
        <li>A quién se reportó y, si quiere, quién reporta.</li>
      </ul>

      <h2>Cómo se sigue cada reporte</h2>
      <p>
        Cada tarjeta pasa a una fila con la acción a tomar, un responsable y una fecha límite. Los
        estados son seis: abierto, asignado, en curso, resuelto, cerrado (verificado) y reabierto.
        La diferencia entre resuelto y cerrado es la que más se pierde: resuelto lo dice quien lo
        arregló; cerrado lo dice quien fue a mirar. Ver{" "}
        <Link href="/gestion-desvios-seguridad-industrial">gestión de desvíos</Link>.
      </p>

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
            <td>Perú</td>
            <td>
              El trabajador comunica al empleador todo evento o situación que ponga o pueda poner en
              riesgo su seguridad y salud, y reporta de forma inmediata cualquier incidente,
              accidente o enfermedad a los representantes o delegados de seguridad.
            </td>
            <td>Ley 29783, art. 79, literales g) y h)</td>
          </tr>
          <tr>
            <td>Colombia</td>
            <td>
              El trabajador informa oportunamente los peligros y riesgos latentes en su sitio de
              trabajo. La empresa conserva los reportes e investigaciones de incidentes y
              accidentes.
            </td>
            <td>Decreto 1072 de 2015, arts. 2.2.4.6.10 num. 4 y 2.2.4.6.12 num. 11</td>
          </tr>
          <tr>
            <td>México, Chile y Argentina</td>
            <td>
              No encontramos una norma nacional que fije un formato de reporte de actos y
              condiciones inseguras. Es práctica habitual dentro del sistema de gestión.
            </td>
            <td>—</td>
          </tr>
        </tbody>
      </table>

      <h2>Errores comunes</h2>
      <ul>
        <li>
          <strong>Usar el reporte para buscar culpables.</strong> Si reportar trae problemas, la
          gente deja de reportar y los peligros siguen ahí.
        </li>
        <li>
          <strong>Juntar tarjetas sin responsable ni fecha.</strong> Una pila de reportes sin dueño
          no corrige nada.
        </li>
        <li>
          <strong>Cerrar sin verificar.</strong> El mismo reporte vuelve a aparecer en la próxima
          recorrida.
        </li>
        <li>
          <strong>No contestarle a quien reportó.</strong> Si nunca se entera de qué pasó con su
          tarjeta, la próxima vez no la llena.
        </li>
      </ul>
      <p>
        Cuando lo que pasó ya es un incidente o un accidente, corresponde el{" "}
        <Link href="/reporte-de-incidentes-y-accidentes">reporte de incidentes y accidentes</Link>.
      </p>

      <h2>Cómo lo lleva SHIPSAFE</h2>
      <p>
        El reporte se carga desde el celular en el lugar, con foto, y queda como desvío con
        responsable y fecha límite. Quien lo resuelve sube la evidencia, y el cierre lo hace otra
        persona después de verificar; si no alcanza, se reabre. Cada desvío guarda su historial:
        quién lo reportó, quién lo resolvió y quién lo cerró.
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
