import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";
import ArbolDeCausas from "@/components/ArbolDeCausas";

const SLUG = "arbol-de-causas-investigacion-de-accidentes";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Árbol de causas (26/11/2026). Fuentes leídas el 26/11:
 * - Método: INSST (España), NTP 274 "Investigación de accidentes: árbol de causas".
 * - Argentina: SRT, página del método y del programa de investigación de accidentes
 *   (argentina.gob.ar/srt). La SRT lo difunde; no encontramos norma que obligue a un método.
 * - Colombia: Resolución 1401 de 2007, arts. 4, 6, 7, 11, 12 y 14.
 * - Perú: Ley 29783, arts. 42, 58 y 92.
 * El ejemplo es ilustrativo, no es un caso real.
 * Volumen (Planificador, 09/11): "árbol de causas" 1.000 a 10.000 búsquedas por mes en la región.
 */
const FAQS = [
  {
    question: "¿Qué es el árbol de causas?",
    answer:
      "Un método para investigar accidentes que parte de la lesión o el daño y va hacia atrás preguntando qué tuvo que pasar para que ocurriera cada hecho, hasta llegar a las causas que la empresa puede cambiar. No busca culpables.",
  },
  {
    question: "¿Cuál es la diferencia entre cadena, conjunción y disyunción?",
    answer:
      "Cadena: un hecho tiene un solo antecedente y sin él no habría ocurrido. Conjunción: hacen falta dos o más antecedentes a la vez. Disyunción: un mismo hecho da lugar a dos o más consecuencias distintas.",
  },
  {
    question: "¿Cuándo se termina el árbol?",
    answer:
      "Cuando se llega a hechos que no necesitan otro para explicarse (las causas primarias) o cuando falta información para seguir. Esas causas primarias son las que llevan las medidas.",
  },
  {
    question: "¿Es obligatorio usar el árbol de causas?",
    answer:
      "Depende del país. En Colombia la Resolución 1401 de 2007 deja que cada empresa elija la metodología. En Argentina la SRT difunde el método, pero no encontramos una norma nacional que obligue a usarlo. Lo que sí piden las normas es investigar y definir medidas.",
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
    <ArticleLayout slug={SLUG} faqs={FAQS} plantilla>
      <p>
        El árbol de causas es un método para investigar accidentes e incidentes. Parte de la lesión
        o el daño y va hacia atrás, hecho por hecho, hasta encontrar lo que la empresa puede cambiar
        para que no vuelva a pasar. Acá está el método paso a paso, un generador para dibujar el
        árbol y una{" "}
        <a href="/recursos/arbol-de-causas-shipsafe.xlsx">plantilla en Excel</a> con la lista de
        hechos, las medidas y un ejemplo completo.
      </p>

      <h2>Generador de árbol de causas</h2>
      <ArbolDeCausas />

      <h2>Los pasos del método</h2>
      <ol>
        <li>
          <strong>Juntar los datos lo antes posible y en el lugar.</strong> Reconstruir qué pasó,
          hablar con el accidentado, los testigos y el supervisor, y mirar el equipo, el puesto y la
          forma en que se estaba trabajando.
        </li>
        <li>
          <strong>Hacer la lista de hechos.</strong> Solo hechos comprobados: lo que se vio, se midió
          o consta en un documento. «La amoladora no tenía la guarda colocada» es un hecho. «El
          operario fue descuidado» es una opinión y no entra.
        </li>
        <li>
          <strong>Armar el árbol desde el final.</strong> Se parte de la lesión o el daño y, para cada
          hecho, se pregunta qué tuvo que pasar para que ocurriera y si eso solo alcanzó o hizo falta
          algo más.
        </li>
        <li>
          <strong>Llegar a las causas primarias.</strong> Son los hechos que no necesitan otro para
          explicarse. Suelen ser cosas de la organización: un control que no existía, un equipo que
          faltaba, un procedimiento que no contemplaba algo.
        </li>
        <li>
          <strong>Definir las medidas.</strong> Una o más por cada causa primaria, con responsable,
          fecha y alguien que verifique que se hizo.
        </li>
      </ol>

      <h2>Las tres relaciones entre hechos</h2>
      <ul>
        <li>
          <strong>Cadena.</strong> El hecho tiene un solo antecedente y sin él no habría ocurrido.
        </li>
        <li>
          <strong>Conjunción.</strong> El hecho necesitó dos o más antecedentes a la vez. En el
          ejemplo, el corte ocurrió porque la amoladora no tenía guarda y además la mano estaba
          cerca del disco.
        </li>
        <li>
          <strong>Disyunción.</strong> Un mismo hecho da lugar a dos o más consecuencias distintas.
          En el generador, ese hecho aparece dibujado una vez y en el otro lugar como «ver hecho».
        </li>
      </ul>

      <h2>Ejemplo</h2>
      <p>
        Es un caso ilustrativo, no un caso real. Un operario se corta la mano con una amoladora. La
        lista de hechos y el árbol están cargados en el generador de arriba y en la hoja «Ejemplo»
        de la plantilla. Las tres causas primarias son que no había otra amoladora con guarda en el
        sector, que el puesto no tenía morsa para sujetar la pieza y que el preuso de herramientas
        no revisaba la guarda. Cada una lleva su medida. Ninguna de ellas es «el operario no prestó
        atención».
      </p>

      <h2>Qué pide la normativa de cada país</h2>
      <h3>Colombia</h3>
      <p>
        La Resolución 1401 de 2007 pide investigar todos los incidentes y accidentes de trabajo
        dentro de los 15 días siguientes (art. 4) con un equipo que incluya al jefe inmediato, a un
        representante del COPASST o el vigía y al encargado del programa de salud ocupacional (art.
        7). Cada empresa elige la metodología (art. 6). El informe identifica las causas básicas e
        inmediatas (art. 11) y las medidas, con responsable y fecha (art. 12). Los accidentes graves
        y mortales se envían a la ARL dentro de los 15 días (art. 14).
      </p>
      <h3>Perú</h3>
      <p>
        La Ley 29783 dice que la investigación busca los factores de riesgo, las causas inmediatas,
        las causas básicas y las fallas del sistema de gestión, para planificar la acción correctiva
        (art. 42). El empleador investiga cuando hubo daños a la salud o las medidas parecen
        insuficientes (art. 58), junto con los representantes de los trabajadores (art. 92).
      </p>
      <h3>Argentina</h3>
      <p>
        La SRT difunde el método del árbol de causas y lo presenta como una forma de investigar sin
        buscar culpables individuales. Para los accidentes graves, la ART o el empleador
        autoasegurado hace la denuncia a la SRT en un máximo de 24 horas. No encontramos una norma
        nacional que obligue a usar un método determinado.
      </p>
      <p>
        El método está descrito en la NTP 274 del Instituto Nacional de Seguridad y Salud en el
        Trabajo de España, «Investigación de accidentes: árbol de causas».
      </p>

      <p>
        Antes de investigar, el hecho se registra: el{" "}
        <Link href="/reporte-de-incidentes-y-accidentes">formato de reporte de incidentes y accidentes</Link>{" "}
        tiene los datos que conviene tomar en el momento y los plazos de notificación de cada país.
      </p>

      <h2>Dónde se traba en la práctica</h2>
      <p>
        El árbol se arma, se archiva con el informe y las medidas quedan en una lista que nadie
        vuelve a mirar. Meses después, el mismo accidente pasa en otra sede porque la causa
        primaria nunca se corrigió ahí. Para que la investigación prevenga algo, cada medida tiene
        que tener dueño, fecha y una verificación, y hay que poder ver si la misma causa aparece en
        otros lugares.
      </p>

      <h2>Cómo lo lleva SHIPSAFE</h2>
      <p>
        El accidente y su investigación quedan registrados en la plataforma, y las medidas se siguen
        como los desvíos: con responsable, fecha y verificación del cierre.
        La IA puede ordenar el análisis y proponer preguntas para la investigación. La conclusión la
        firma el profesional. Los{" "}
        <Link href="/calculadora-indices-accidentabilidad">índices de accidentabilidad</Link> se
        calculan sobre esos mismos registros.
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
