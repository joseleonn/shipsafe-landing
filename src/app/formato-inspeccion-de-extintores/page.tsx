import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";

const SLUG = "formato-inspeccion-de-extintores";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Formato de inspección de extintores para Latinoamérica (02/12/2026). Volumen
 * en claude/experimento-plantillas-2026-12-02.md.
 * Normas: NOM-002-STPS-2010 (7.2, 7.3, 7.18, 13.6) y Dec. 351/79 arts. 184-185 y
 * Dec. 911/96 art. 90, ya verificados en las páginas de México (13/11) y
 * Argentina. Perú, Colombia y Chile: norma técnica nacional, no citada.
 */
const FAQS = [
  {
    question: "¿Cada cuánto se inspecciona un extintor?",
    answer:
      "En México, la NOM-002-STPS-2010 pide una revisión mensual dentro de un programa anual. En Argentina, la frecuencia general la define el profesional con la norma técnica; en construcción es mensual. En otros países, la fija la norma técnica nacional y el procedimiento de la empresa.",
  },
  {
    question: "¿Qué diferencia hay entre la inspección y el mantenimiento?",
    answer:
      "La inspección la hace la empresa, mirando el equipo en su lugar. El mantenimiento lo hace un servicio técnico, con el equipo afuera: revisión interna, recarga y prueba hidráulica cuando corresponde. En México, el mantenimiento es al menos una vez por año.",
  },
  {
    question: "¿Qué hago si un extintor da mal en la inspección?",
    answer:
      "Si no funciona, sale de servicio y se reemplaza en el momento por uno del mismo tipo y capacidad. Si es algo menor, se anota qué se encontró, quién lo corrige y para cuándo, y se verifica que se hizo.",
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
        Un formato para la inspección mensual de extintores y un inventario que avisa cuándo vence
        el mantenimiento y la prueba hidráulica. Sirve sobre todo cuando hay extintores en varias
        sedes, depósitos o frentes y cada uno lleva su planilla. La{" "}
        <a href="/recursos/inspeccion-extintores-shipsafe.xlsx">plantilla en Excel</a> trae el
        inventario, la inspección del mes y lo que pide cada país.
      </p>

      <h2>Qué se revisa en cada extintor</h2>
      <ul>
        <li>
          <strong>Ubicación:</strong> está donde dice el plano, visible, accesible, señalizado y a
          la altura correcta.
        </li>
        <li>
          <strong>Estado:</strong> precinto o sello sin violar, manómetro en zona verde (o el peso,
          si es de CO₂), sin golpes, corrosión ni deformaciones.
        </li>
        <li>
          <strong>Partes:</strong> manguera, boquilla y manija en buen estado.
        </li>
        <li>
          <strong>Etiqueta:</strong> legible, con la fecha del último mantenimiento.
        </li>
        <li>
          <strong>Vencimientos:</strong> mantenimiento anual y prueba hidráulica al día.
        </li>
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
              Programa anual de revisión mensual (7.2), con registro de la fecha, quién revisó, los
              resultados, las anomalías y su seguimiento (7.3). Mantenimiento al menos una vez por
              año (7.18). Registros conservados tres años (13.6). Detalle en la{" "}
              <Link href="/blog/revision-mensual-extintores-nom-002-stps">guía de la NOM-002</Link>.
            </td>
            <td>NOM-002-STPS-2010</td>
          </tr>
          <tr>
            <td>Argentina</td>
            <td>
              Si el control lo hace el empleador, registro de inspecciones y tarjeta por equipo. En
              construcción, inspección de los equipos contra incendio al menos una vez al mes.
              Detalle en el{" "}
              <Link href="/blog/checklist-control-extintores">checklist de matafuegos</Link>. El
              potencial extintor mínimo sale de la carga de fuego: ver la{" "}
              <Link href="/calculadora-carga-de-fuego">calculadora de carga de fuego</Link>.
            </td>
            <td>Dec. 351/79, arts. 184 y 185; Dec. 911/96, art. 90</td>
          </tr>
          <tr>
            <td>Perú, Colombia y Chile</td>
            <td>
              La frecuencia y los puntos de la inspección los define la norma técnica nacional y el
              procedimiento de la empresa. Conviene consultar la versión vigente en el organismo de
              normalización de cada país.
            </td>
            <td>Norma técnica nacional</td>
          </tr>
        </tbody>
      </table>

      <h2>Errores comunes</h2>
      <ul>
        <li>
          <strong>Firmar la tarjeta sin mirar el equipo.</strong> La inspección es en el lugar,
          extintor por extintor.
        </li>
        <li>
          <strong>Anotar el problema y no seguirlo.</strong> En la NOM-002 el seguimiento de las
          anomalías es parte del registro, y es lo que más falta.
        </li>
        <li>
          <strong>Descubrir el vencimiento cuando llega la auditoría.</strong> El inventario con
          las fechas de mantenimiento y de prueba hidráulica avisa antes.
        </li>
        <li>
          <strong>Un extintor que sale a mantenimiento y deja el lugar vacío.</strong> Se reemplaza
          por otro del mismo tipo y capacidad mientras tanto.
        </li>
      </ul>

      <h2>Cómo lo lleva SHIPSAFE</h2>
      <p>
        Cada extintor tiene su QR. Se escanea, aparece el checklist que corresponde y se completa en
        el lugar. Si algo no está bien, queda con foto y observación y se genera el{" "}
        <Link href="/gestion-desvios-seguridad-industrial">desvío</Link> con responsable y fecha
        límite, hasta que alguien verifica el cierre. Ver{" "}
        <Link href="/app-inspecciones-seguridad-qr">inspecciones con QR</Link>.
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
