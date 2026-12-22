import type { Metadata } from "next";
import Link from "next/link";
import { SITE, ARTICLES, OG_IMAGE } from "@/lib/constants";
import ArticleLayout from "@/components/ArticleLayout";
import AvisoNormativa from "@/components/AvisoNormativa";
import CalculadoraCargaFuego from "@/components/CalculadoraCargaFuego";

const SLUG = "calculadora-carga-de-fuego";
const article = ARTICLES.find((a) => a.slug === SLUG)!;

/**
 * Calculadora de carga de fuego (22/12/2026). "calculo de carga de fuego" y
 * "carga de fuego" tienen de 100 a 1.000 búsquedas por mes cada una en Argentina
 * (Planificador, dic 2025 a nov 2026), y el autocompletado pide "online" y "excel".
 * Fuente: Decreto 351/79, Anexo VII, leído el 22/12 en argentina.gob.ar. Puntos
 * 1.2, 1.11, tabla 2.1, 4.1 (Tabla 1) y 4.2 (Tabla 2). Ver el componente.
 */
const FAQS = [
  {
    question: "¿Qué es la carga de fuego?",
    answer:
      "Según el Decreto 351/79 (Anexo VII, punto 1.2), es el peso en madera por unidad de superficie, en kg/m², capaz de desarrollar una cantidad de calor equivalente a la de los materiales del sector. La madera de referencia tiene un poder calorífico inferior de 18,41 MJ/kg.",
  },
  {
    question: "¿Cómo se calcula la carga de fuego?",
    answer:
      "Se multiplica el peso de cada material combustible del sector por su poder calorífico, se suman los resultados y el total se divide por 18,41 MJ/kg y por la superficie del sector de incendio en m². El resultado son kilos de madera equivalente por metro cuadrado.",
  },
  {
    question: "¿Para qué sirve el resultado?",
    answer:
      "Junto con el riesgo del sector define el potencial extintor mínimo de los matafuegos (Tablas 1 y 2 del Anexo VII) y la resistencia al fuego que tienen que tener los elementos constructivos.",
  },
  {
    question: "¿De dónde saco el poder calorífico de cada material?",
    answer:
      "El Anexo VII no trae una tabla de materiales: fija solo la madera patrón. El poder calorífico de cada material lo toma el profesional de la ficha técnica del producto o de una tabla de referencia.",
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
    type: "website",
    locale: "es_AR",
    siteName: SITE.name,
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} eyebrow="Herramienta" faqs={FAQS}>
      <p>
        Calculá la carga de fuego de un sector con el método del Decreto 351/79: cargás la
        superficie, el riesgo y los materiales con su peso y su poder calorífico, y la calculadora
        te da los kilos de madera equivalente por m² y el potencial extintor mínimo de los
        matafuegos para fuegos clase A y B.
      </p>

      <CalculadoraCargaFuego />

      <h2>La fórmula</h2>
      <p>
        Carga de fuego (kg/m²) = Σ (peso del material en kg × poder calorífico en MJ/kg) ÷ (18,41
        MJ/kg × superficie en m²).
      </p>
      <p>
        Los 18,41 MJ/kg son el poder calorífico inferior de la madera que el Decreto 351/79 toma
        como patrón (Anexo VII, punto 1.2). La superficie es la del sector de incendio: el local o
        conjunto de locales delimitados por muros y entrepisos con la resistencia al fuego que
        corresponde al riesgo (punto 1.11).
      </p>

      <h2>Riesgo de los materiales</h2>
      <p>El Anexo VII (tabla 2.1) clasifica los materiales en siete riesgos:</p>
      <ol>
        <li>Explosivo.</li>
        <li>Inflamable.</li>
        <li>Muy combustible.</li>
        <li>Combustible.</li>
        <li>Poco combustible.</li>
        <li>Incombustible.</li>
        <li>Refractario.</li>
      </ol>

      <h2>Potencial extintor mínimo</h2>
      <table>
        <thead>
          <tr>
            <th>Carga de fuego</th>
            <th>Clase A, riesgo 3</th>
            <th>Clase A, riesgo 4</th>
            <th>Clase A, riesgo 5</th>
            <th>Clase B, riesgo 2</th>
            <th>Clase B, riesgo 3</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Hasta 15 kg/m²</td><td>1 A</td><td>1 A</td><td>1 A</td><td>6 B</td><td>4 B</td></tr>
          <tr><td>16 a 30 kg/m²</td><td>2 A</td><td>1 A</td><td>1 A</td><td>8 B</td><td>6 B</td></tr>
          <tr><td>31 a 60 kg/m²</td><td>3 A</td><td>2 A</td><td>1 A</td><td>10 B</td><td>8 B</td></tr>
          <tr><td>61 a 100 kg/m²</td><td>6 A</td><td>4 A</td><td>3 A</td><td>20 B</td><td>10 B</td></tr>
          <tr><td>Más de 100 kg/m²</td><td colSpan={5}>A determinar en cada caso</td></tr>
        </tbody>
      </table>
      <p>
        Fuente: Decreto 351/79, Anexo VII, Tabla 1 (punto 4.1) y Tabla 2 (punto 4.2). La Tabla 2
        excluye los líquidos inflamables con más de 1 m² de superficie.
      </p>

      <h2>Después del cálculo</h2>
      <p>
        Con el potencial extintor definido, lo que sigue es mantener los matafuegos en condiciones:
        controles periódicos, carga y prueba hidráulica al día. Para eso está el{" "}
        <Link href="/formato-inspeccion-de-extintores">formato de inspección de extintores</Link>,
        con checklist e inventario de vencimientos. La protección contra incendios es además una
        de las secciones del{" "}
        <Link href="/rgrl-relevamiento-general-de-riesgos-laborales">RGRL</Link>.
      </p>
      <p>
        En una empresa con varias sedes, SHIPSAFE lleva la inspección de cada matafuego con un QR:
        se escanea, se completa el control desde el celular y lo que está mal queda como desvío con
        responsable y fecha. Ver{" "}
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
