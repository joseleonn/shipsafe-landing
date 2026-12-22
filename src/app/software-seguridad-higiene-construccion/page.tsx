import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "software-seguridad-higiene-construccion";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Construcción para toda Latinoamérica (reescrita el 02/12/2026). La versión de
 * junio era solo de Argentina, corta y Google la tenía "rastreada sin indexar"
 * desde septiembre. Mientras tanto aparecían en Search Console preguntas del modo
 * IA sobre software HSE para construcción y contratistas, con nosotros en
 * posición 2 a 6 y sin clics.
 *
 * Fuentes leídas el 02/12/2026:
 * - Argentina: Res. SRT 51/97 arts. 1, 2, 3 y Anexo I (argentina.gob.ar/normativa,
 *   norma 44588) y Res. SRT 35/98 arts. 1 y 2. El Dec. 911/96 solo se nombra.
 * - México: NOM-031-STPS-2011 (DOF 04/05/2011), numerales 5.3, 5.4, 5.8, 5.18,
 *   5.21, 5.22, 5.27 y 5.28.
 * - Perú: DS 011-2019-TR (El Peruano 11/07/2019), arts. 5 a), 5 i), 6.9, 17 y 18.
 * - Colombia: Res. 4272 de 2021, arts. 3 (más de 2,0 m), 15 (permiso) y 23 num. 2.
 * - Chile: DS 76 de 2007, arts. 5, 7 (más de 50 trabajadores), 11 y 14 (más de 25).
 * No se afirma nada del producto que no esté ya en el resto del sitio.
 */
const FAQS = [
  {
    question: "¿Qué necesita un software de seguridad para construcción?",
    answer:
      "Que el registro se haga en el frente, desde el celular: ATS o AST antes de empezar, permisos de trabajo de alto riesgo con las firmas de la cuadrilla, inspecciones de andamios, arneses y equipos, entregas de EPP y charlas firmadas. Y que lo que no está bien quede con responsable, fecha y verificación del cierre, en todas las obras a la vez.",
  },
  {
    question: "¿Sirve para varias obras al mismo tiempo?",
    answer:
      "Sí. Cada obra o frente tiene sus inspecciones, permisos y desvíos, y la gestión ve todas juntas o filtra por obra.",
  },
  {
    question: "¿Qué pasa con los contratistas y subcontratistas?",
    answer:
      "Las normas de varios países le piden a la empresa principal coordinar la seguridad de toda la obra: un programa de seguridad único en Argentina, información y permisos para contratistas en México, coordinación con contratistas en Perú y un reglamento especial en Chile. Para eso sirve que los registros de todos queden en el mismo lugar.",
  },
  {
    question: "¿El software reemplaza al responsable de seguridad de la obra?",
    answer:
      "No. Ordena el registro y el seguimiento. Las evaluaciones, los permisos y las decisiones siguen siendo del profesional de seguridad y de quien autoriza cada trabajo.",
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
    <ArticleLayout slug={SLUG} eyebrow="Construcción" faqs={FAQS}>
      <p>
        Esta página es para constructoras y contratistas con varias obras o frentes abiertos a la
        vez, donde el ATS, los permisos y las inspecciones se firman en la obra y después alguien
        tiene que juntarlos. Abajo está qué pide la normativa de construcción en Argentina, México,
        Perú, Colombia y Chile, qué se repite en todos los países y cómo se lleva desde el celular.
      </p>

      <h2>Qué cambia en una obra respecto de una planta</h2>
      <ul>
        <li>
          <strong>Los riesgos cambian con la etapa.</strong> Excavación, estructura, fachada y
          terminaciones tienen riesgos distintos, y la misma obra pasa por todas en pocos meses.
        </li>
        <li>
          <strong>Trabajan varias empresas a la vez.</strong> Contratista principal,
          subcontratistas y proveedores comparten el mismo espacio y cada uno lleva sus papeles.
        </li>
        <li>
          <strong>Las cuadrillas rotan.</strong> El que firmó el permiso el lunes puede no estar el
          miércoles, y el permiso tiene que reflejar quién está trabajando.
        </li>
        <li>
          <strong>La oficina queda lejos.</strong> Lo que se registra en papel en la obra llega a
          la gestión cuando alguien lo lleva o lo pasa.
        </li>
      </ul>

      <h2>Qué pide la normativa de construcción en cada país</h2>

      <h3>Argentina</h3>
      <p>
        La construcción tiene su propio reglamento, el Decreto 911/96. La Resolución SRT 51/97
        pide avisar a la ART el inicio de cualquier obra con al menos cinco días hábiles de
        anticipación (art. 1) y confeccionar un Programa de Seguridad por obra cuando hay
        excavación, demolición, más de 1.000 m² cubiertos o más de 4 m de altura, o tareas cerca
        de líneas de media o alta tensión (art. 2). Lo redacta el servicio de higiene y seguridad
        del empleador (art. 3) y lleva la nómina del personal, las etapas de la obra, los riesgos
        de cada etapa y las medidas para controlarlos (Anexo I). La Resolución SRT 35/98 agrega
        que el comitente coordina un Programa de Seguridad Único para toda la obra, que incluye
        las tareas de los subcontratistas (art. 1). Ver el{" "}
        <Link href="/programa-de-seguridad-res-51-97">programa de seguridad de la Res. 51/97</Link>,
        con plantilla en Excel.
      </p>

      <h3>México</h3>
      <p>
        La NOM-031-STPS-2011 pide, en obras medianas y grandes, un análisis de riesgos potenciales
        (5.3), un sistema de seguridad y salud en la obra (5.4), autorizar por escrito a quienes
        hacen trabajos peligrosos como excavaciones, espacios confinados, altura o cerca de
        instalaciones eléctricas (5.21), dar a contratistas y subcontratistas la información de
        los riesgos y los permisos de trabajo (5.18 y 5.22), llevar el control de los accidentes
        (5.27) y exhibir los documentos a la autoridad cuando los pida (5.28). El equipo de
        protección personal básico lo da el patrón (5.8).
      </p>

      <h3>Perú</h3>
      <p>
        El DS 011-2019-TR es el reglamento de seguridad y salud en el trabajo del sector
        construcción. Cada obra tiene su Plan de Seguridad y Salud en el Trabajo, con partida en
        el presupuesto (art. 17), y ese plan incluye, entre otros, procedimientos para las labores
        de alto riesgo y un programa de inspecciones (art. 18). Los contratistas y subcontratistas
        siguen los lineamientos del plan de la empresa principal (art. 17.3). El reglamento define
        el ATS (art. 5 a) y el PETAR, el permiso escrito para trabajos de alto riesgo (art. 5 i).
      </p>

      <h3>Colombia</h3>
      <p>
        La Resolución 4272 de 2021 regula el trabajo en alturas, que define como el que tiene
        riesgo de caída de más de 2,0 metros (art. 3). El permiso de trabajo en alturas lleva,
        entre otros datos, el tipo de trabajo, la altura, las horas de inicio y fin, las medidas
        contra caídas, la verificación de los anclajes y las firmas de los trabajadores, y lo
        revisa y firma el coordinador de trabajo en alturas en cada caso (art. 15). Los equipos de
        protección contra caídas se inspeccionan antes de cada uso (art. 23).
      </p>

      <h3>Chile</h3>
      <p>
        El DS 76 de 2007 regula a la empresa principal y sus contratistas. La empresa principal
        lleva un registro actualizado de la obra, en papel o digital, con el cronograma, los
        contratos, las evaluaciones de riesgos y las visitas del organismo administrador (art. 5).
        Cuando entre todas las empresas suman más de 50 trabajadores, implementa un sistema de
        gestión de seguridad y salud en la obra (art. 7) y un reglamento especial para contratistas
        y subcontratistas (art. 11). Con más de 25 trabajadores durante más de treinta días
        corridos, se constituye un comité paritario de faena (art. 14).
      </p>

      <h2>Lo que se repite en todos los países</h2>
      <p>
        Con nombres distintos, el trabajo diario en la obra es el mismo: análisis de la tarea antes
        de empezar, permiso escrito para los trabajos de alto riesgo, inspección de los equipos y
        del arnés, entrega de EPP, charlas y capacitaciones, y seguimiento de lo que se encontró
        mal. Y en todos la empresa principal responde también por lo que hacen los contratistas.
      </p>
      <ul>
        <li>
          ATS o AST por país:{" "}
          <Link href="/blog/ats-analisis-de-trabajo-seguro-argentina">Argentina</Link>,{" "}
          <Link href="/blog/ast-analisis-de-seguridad-en-el-trabajo-mexico">México</Link>,{" "}
          <Link href="/blog/ats-analisis-de-trabajo-seguro-peru">Perú</Link>,{" "}
          <Link href="/blog/ats-analisis-de-trabajo-seguro-colombia">Colombia</Link> y{" "}
          <Link href="/blog/ast-analisis-seguro-de-trabajo-chile">Chile</Link>.
        </li>
        <li>
          <Link href="/blog/permiso-de-trabajo-formato-tipos-y-normativa">Permiso de trabajo</Link>{" "}
          para altura, trabajo en caliente, espacio confinado y energías peligrosas.
        </li>
        <li>
          <Link href="/checklist-preuso">Checklist de preuso</Link> de vehículos, herramientas y
          equipos.
        </li>
        <li>
          Todas las <Link href="/plantillas-seguridad-e-higiene-excel">plantillas en Excel</Link>.
        </li>
      </ul>

      <h2>Dónde se traba en la obra</h2>
      <p>
        El permiso se firma en el frente y queda en una carpeta en el obrador. Lo que se detectó en
        la recorrida se anota y el seguimiento depende de que alguien se acuerde. Cada
        subcontratista lleva sus registros a su manera, y cuando el cliente, la ART o la autoridad
        piden ver la gestión de la obra, hay que salir a juntar papeles de varias empresas.
      </p>

      <h2>Cómo se lleva en SHIPSAFE</h2>
      <ul>
        <li>
          <strong>ATS y permisos de trabajo</strong> completados en el celular antes de empezar,
          con la firma de la cuadrilla y de quien autoriza.
        </li>
        <li>
          <strong>Inspecciones de andamios, arneses, tableros y equipos</strong> con un{" "}
          <Link href="/app-inspecciones-seguridad-qr">QR por equipo</Link>: se escanea y aparece
          el checklist que corresponde.
        </li>
        <li>
          <strong>Desvíos</strong> con foto, responsable y fecha, desde el reporte hasta la
          verificación del cierre. Ver{" "}
          <Link href="/gestion-desvios-seguridad-industrial">gestión de desvíos</Link>.
        </li>
        <li>
          <strong>Entregas de EPP</strong> registradas por trabajador, con firma.
        </li>
        <li>
          <strong>Charlas y capacitaciones</strong> con la firma de los asistentes en el momento.
        </li>
        <li>
          <strong>Todas las obras en un solo lugar</strong>, para ver qué está pendiente en cada
          una sin esperar a que llegue la planilla.
        </li>
      </ul>
      <p>
        Por país:{" "}
        <Link href="/mejores-software-seguridad-higiene-argentina">Argentina</Link>,{" "}
        <Link href="/software-seguridad-industrial-mexico">México</Link>,{" "}
        <Link href="/software-sst-peru">Perú</Link>,{" "}
        <Link href="/software-sg-sst">Colombia</Link> y{" "}
        <Link href="/software-prevencion-de-riesgos-chile">Chile</Link>.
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
