import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "permiso-de-trabajo-en-caliente";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Permiso de trabajo en caliente (02/12/2026). Volumen en
 * claude/experimento-plantillas-2026-12-02.md. Normas leídas el 02/12 en su
 * texto oficial: NOM-027-STPS-2008 (5.8, 5.9, 8 a, 10.6); DS 024-2016-EM
 * arts. 129 a 131 y Anexo 18.
 */
const FAQS = [
  {
    question: "¿Qué se considera trabajo en caliente?",
    answer:
      "Toda tarea que genera llama, chispas o calor capaz de encender algo: soldadura, corte con soplete, amolado, esmerilado, calentamiento con llama. Si se hace cerca de materiales combustibles o en un área con riesgo de incendio, necesita permiso.",
  },
  {
    question: "¿Quién firma el permiso?",
    answer:
      "Quien hace el trabajo, quien vigila y quien autoriza, que suele ser el responsable del área. En México la NOM-027-STPS-2008 pide nombre y firma de los tres. En la minería peruana el PETAR lo firman el supervisor y el jefe de área para cada turno.",
  },
  {
    question: "¿Cuánto dura un permiso?",
    answer:
      "Un turno, como máximo, y para una tarea y un lugar concretos. Si cambia el lugar, la tarea o las condiciones, se emite otro.",
  },
  {
    question: "¿Qué pasa al terminar?",
    answer:
      "Se inspecciona el área para confirmar que no quedan brasas ni focos de calor, durante el tiempo que fije el procedimiento de la empresa, y recién ahí se cierra el permiso.",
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
        Un formato de permiso para soldadura, corte, amolado y cualquier tarea con llama o chispas,
        con las verificaciones antes de empezar, el cierre al terminar y las firmas. La{" "}
        <a href="/recursos/permiso-trabajo-en-caliente-shipsafe.xlsx">plantilla en Excel</a> trae
        el permiso, un registro de los permisos emitidos y lo que pide cada país.
      </p>

      <h2>Qué se verifica antes de empezar</h2>
      <ul>
        <li>Área inspeccionada y materiales combustibles retirados o protegidos.</li>
        <li>Aberturas, pisos y paredes protegidos para que no pasen chispas.</li>
        <li>Extintor adecuado en el lugar y equipo de soldadura o corte en buen estado.</li>
        <li>EPP de la tarea y ventilación adecuada.</li>
        <li>Medición de gases o atmósfera explosiva, cuando corresponde.</li>
        <li>Vigía designado, presente durante todo el trabajo.</li>
        <li>
          Otros permisos que se cruzan: altura,{" "}
          <Link href="/blog/espacio-confinado-permiso-de-ingreso">espacio confinado</Link>,{" "}
          <Link href="/blog/bloqueo-y-etiquetado-loto-procedimiento">bloqueo y etiquetado</Link>.
        </li>
      </ul>
      <p>
        Si una verificación da «No», el trabajo no empieza hasta corregirla. Las distancias, el
        tiempo de vigilancia posterior y cuándo medir gases los fija el procedimiento de la empresa
        y la norma del país.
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
            <td>México</td>
            <td>
              Autorización por escrito para soldadura y corte en áreas de riesgo (5.8), con la
              descripción de la actividad y el nombre y la firma de quien la hace, de quien autoriza
              y de quien vigila (10.6). Extintor tipo ABC acorde al análisis de riesgos, a no más de
              7 metros (8 a). Supervisión durante la actividad (5.9). La copia de quien autoriza se
              conserva al menos un año (10.6).
            </td>
            <td>NOM-027-STPS-2008</td>
          </tr>
          <tr>
            <td>Perú (minería)</td>
            <td>
              Los trabajos en caliente son de alto riesgo (art. 129) y requieren un PETAR autorizado
              y firmado para cada turno por el supervisor y el jefe de área (art. 130; formato en el
              Anexo 18). Antes de empezar: inspección del área y de los equipos contra incendios,
              EPP, ventilación, capacitación, permiso visible y retiro de materiales inflamables
              (art. 131).
            </td>
            <td>DS 024-2016-EM, arts. 129, 130 y 131</td>
          </tr>
          <tr>
            <td>Colombia, Chile y Argentina</td>
            <td>
              No encontramos una norma nacional específica para el permiso de trabajo en caliente.
              Es práctica habitual dentro del sistema de gestión, y suele exigirla el cliente o la
              aseguradora.
            </td>
            <td>—</td>
          </tr>
        </tbody>
      </table>
      <p>
        Los otros tipos de permiso y cuándo corresponde cada uno están en{" "}
        <Link href="/blog/permiso-de-trabajo-formato-tipos-y-normativa">
          permiso de trabajo: formato, tipos y normativa
        </Link>
        .
      </p>

      <h2>Errores comunes</h2>
      <ul>
        <li>
          <strong>Firmar el permiso en la oficina.</strong> Las verificaciones son en el lugar,
          antes de la primera chispa.
        </li>
        <li>
          <strong>Un permiso para todo el día y varios lugares.</strong> Si cambia el lugar o la
          tarea, cambian los riesgos.
        </li>
        <li>
          <strong>El vigía que también suelda.</strong> Si está trabajando, no está mirando.
        </li>
        <li>
          <strong>Cerrar el permiso al apagar el equipo.</strong> Los incendios por trabajo en
          caliente pueden empezar después, por una brasa que quedó; por eso se inspecciona antes de
          cerrar.
        </li>
      </ul>

      <h2>Cómo lo lleva SHIPSAFE</h2>
      <p>
        El permiso se arma en el sistema: tipo de trabajo, checklist del área y los riesgos de la
        tarea. Una revisión con IA marca lo que puede faltar; lo que se agrega lo decide el
        profesional. Las firmas son electrónicas y quedan con nombre y hora, el responsable lo
        aprueba y el permiso queda en PDF y en el historial de la sede.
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
