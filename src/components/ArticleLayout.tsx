import Link from "next/link";
import { SITE, ARTICLES } from "@/lib/constants";
import SiteShell from "@/components/site/SiteShell";
import DemoLink from "@/components/site/DemoLink";
import Icon from "@/components/site/Icon";

/** Datos de cabecera de un artículo, venga de ARTICLES o del blog en Supabase. */
export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  relatedSlugs?: string[];
}

/** JSON-LD seguro dentro de un <script>: un "</script>" en un título no puede cortarlo. */
function jsonLd(dato: unknown): string {
  return JSON.stringify(dato).replace(/</g, "\\u003c");
}

interface ArticleLayoutProps {
  /** Artículo estático: se busca en ARTICLES. */
  slug?: string;
  /** Artículo del blog: los datos vienen armados desde Supabase. */
  meta?: ArticleMeta;
  /** Ruta pública del artículo. Por defecto `/${slug}`; los del blog viven en `/blog/${slug}`. */
  path?: string;
  /** Cuerpo en HTML (blog). Si viene, reemplaza a children. */
  html?: string;
  /** Miga intermedia, para los artículos del blog. */
  parent?: { label: string; href: string };
  /** Texto del rótulo sobre el título. */
  eyebrow?: string;
  children?: React.ReactNode;
  /**
   * FAQs del artículo, para emitir structured data FAQPage. Pasarlas SOLO si
   * las mismas preguntas y respuestas están visibles en el cuerpo del
   * artículo: Google exige que el structured data corresponda a contenido
   * visible en la página.
   */
  faqs?: { question: string; answer: string }[];
  /**
   * Artículo con plantilla descargable (25/11/2026). Muestra arriba un paso
   * siguiente corto para quien la usaría en varias sedes, porque el 77 % de
   * las visitas no pasa de la primera pantalla y el CTA del final no se ve.
   * Mide: clics en DemoLink con section "plantilla-<slug>".
   */
  plantilla?: boolean;
  /** Bloque que va arriba del cuerpo (por ejemplo, el video del proceso). */
  antes?: React.ReactNode;
  /** Otros artículos del blog a enlazar al final, además de los recursos fijos. */
  relatedBlog?: { slug: string; title: string; description: string }[];
}

/**
 * Plantilla de los artículos (recursos SEO) con el sistema visual v3:
 * migas, cabecera de documento, prosa (.prose) y cierre con CTA a la demo.
 * El cuerpo de cada artículo es HTML semántico sin clases; .prose lo estiliza.
 */
export default function ArticleLayout({
  slug,
  meta,
  path,
  html,
  parent,
  eyebrow = "Recurso",
  children,
  faqs,
  plantilla = false,
  antes,
  relatedBlog = [],
}: ArticleLayoutProps) {
  const article: ArticleMeta = meta ?? ARTICLES.find((a) => a.slug === slug)!;
  const url = `${SITE.url}${path ?? `/${article.slug}`}`;
  const related = [
    // En el orden de relatedSlugs (el primero es el más importante) y sin repetidos.
    ...[...new Set(article.relatedSlugs ?? [])]
      .map((s) => ARTICLES.find((a) => a.slug === s))
      .filter((a): a is (typeof ARTICLES)[number] => Boolean(a))
      .map((a) => ({
      href: `/${a.slug}`,
      k: "Recurso",
      title: a.title,
      description: a.description,
    })),
    ...relatedBlog.map((a) => ({ href: `/blog/${a.slug}`, k: "Blog", title: a.title, description: a.description })),
  ];

  const faqSchema = faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: { "@type": "Organization", name: "Ship Software Team", url: "https://shipsoftware.team" },
    publisher: { "@type": "Organization", name: "Ship Software Team", url: "https://shipsoftware.team" },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
      ...(parent ? [{ "@type": "ListItem", position: 2, name: parent.label, item: `${SITE.url}${parent.href}` }] : []),
      { "@type": "ListItem", position: parent ? 3 : 2, name: article.title, item: url },
    ],
  };

  const published = new Date(article.datePublished).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />}

      <main id="main" className="page">
        <div className="narrow">
          <nav className="crumbs" aria-label="Migas de pan">
            <Link href="/">
              <Icon name="back" />
              Inicio
            </Link>
            {parent && (
              <>
                <span className="sep">/</span>
                <Link href={parent.href}>{parent.label}</Link>
              </>
            )}
            <span className="sep">/</span>
            <span className="here">{article.title}</span>
          </nav>

          <header className="doc-head">
            <div className="eyebrow">{eyebrow}</div>
            <h1>{article.title}</h1>
            <p className="lede">{article.description}</p>
            <div className="doc-meta">
              <span>
                Publicado el <b><time dateTime={article.datePublished}>{published}</time></b>
              </span>
              <span>
                Por <b><Link href="/equipo">Ship Software Team</Link></b>
              </span>
            </div>
          </header>

          {plantilla && (
            <aside
              style={{
                border: "1px solid var(--line-2)",
                borderRadius: "var(--r-sm)",
                background: "var(--accent-soft)",
                padding: "14px 16px",
                margin: "0 0 24px",
                display: "grid",
                gap: "10px",
              }}
            >
              <p style={{ margin: 0, fontSize: "15px", color: "var(--text)" }}>
                <b>¿La usan en varias sedes o frentes?</b> Esta misma planilla se completa desde el
                celular escaneando el QR del equipo o del sector, y lo que no está bien queda con
                responsable y fecha, sin pasarlo después a ningún lado.
              </p>
              <div>
                <DemoLink section={`plantilla-${article.slug}`} className="btn btn-secondary">
                  Ver cómo funciona en 30 minutos
                </DemoLink>
              </div>
            </aside>
          )}

          {antes}

          {html !== undefined ? (
            <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <article className="prose">{children}</article>
          )}

          <aside className="article-cta">
            <div className="eyebrow">Siguiente paso</div>
            <h2>
              Mirá cómo queda esto <em>en tu operación.</em>
            </h2>
            <p>Treinta minutos con tus frentes, tu flota y tus vencimientos. Te mostramos el flujo completo con un caso tuyo y te vas con el número.</p>
            <div className="hero-cta">
              <DemoLink section={`articulo-${article.slug}`} className="btn btn-primary" />
              <Link href="/#plataforma" className="btn btn-secondary">
                Ver la plataforma
              </Link>
            </div>
          </aside>

          {related.length > 0 && (
            <section className="related" aria-labelledby="related-h">
              <h2 id="related-h">Artículos relacionados</h2>
              <div className="cards">
                {related.map((r) => (
                  <Link key={r.href} href={r.href} className="card">
                    <div className="k">{r.k}</div>
                    <h3>{r.title}</h3>
                    <p>{r.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </SiteShell>
  );
}
