import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./site.css";
import "./pages.css";
import "./motion.css";
import "./home-v5.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { Analytics } from "@vercel/analytics/next";
import MetaPixel from "@/components/MetaPixel";
import CapturaAtribucion from "@/components/CapturaAtribucion";
import { SITE } from "@/lib/constants";

// Tipografía del sistema (v3, 4/9/2026): la misma que el producto.
// Geist para el cuerpo, Plus Jakarta Sans para títulos, Geist Mono para
// etiquetas. Autoalojadas (sin pedidos a Google Fonts): src/app/fonts/.
// `--font-inter` y `--font-space-grotesk` se conservan como alias para que
// el resto de las páginas sigan resolviendo sus variables sin tocar código.
const geist = localFont({
  src: "./fonts/Geist.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMono.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  keywords: [
    "software SST",
    "software de gestión SST",
    "sistema de gestión SST",
    "SG-SST",
    "software seguridad y salud en el trabajo",
    "software HyS",
    "software HSE",
    "software de seguridad e higiene",
    "software seguridad e higiene laboral",
    "software seguridad e higiene laboral argentina",
    "software seguridad industrial",
    "software SRT",
    "sistema de gestión seguridad e higiene",
    "sistema de gestión SyH",
    "software SyH",
    "gestión SRT",
    "inspecciones de seguridad",
    "desvíos de seguridad",
    "cumplimiento normativo SRT",
    "software inspecciones planta",
    "digitalizar seguridad e higiene",
    "ley 19587",
    "decreto 351/79",
    "app de seguridad industrial",
    "software de seguridad e higiene laboral",
    "gestión de seguridad e higiene",
    "software para profesionales de seguridad e higiene",
  ],
  authors: [{ name: "Ship Software Team" }],
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/og-shipsafe.png",
        width: 1200,
        height: 630,
        alt: "SHIPSAFE, software de gestión SST (seguridad e higiene laboral)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/og-shipsafe.png"],
  },
  icons: {
    icon: "/icon-192.png",
    apple: "/apple-icon-180.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  // Verificación de dominio de Meta (Business Manager → Seguridad de la marca →
  // Dominios). Hace falta para que Meta pueda atribuir conversiones en iOS.
  // Alternativa más robusta si tenés acceso al DNS: un registro TXT con
  // facebook-domain-verification=<el mismo código>, que cubre también los
  // subdominios y no depende de que esta página se renderice.
  verification: {
    // Google Search Console. El código se carga como variable de entorno en
    // Vercel (GOOGLE_SITE_VERIFICATION) para no tener que tocar el código.
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: {
      "facebook-domain-verification": "m68q3sdlfaq6eejsup5pfltqr4jpmv",
      // Bing Webmaster Tools (16/11/2026). ChatGPT y Copilot buscan con Bing.
      // No sacarlo: Bing lo revisa para mantener la verificación.
      "msvalidate.01": "C412AC37F1C0351ECCBBD0D51000AB54",
      // Pedido por José el 22/12/2026 para verificar el perfil de empresa.
      // No sacarlo mientras la verificación siga activa.
      "business-profile-verification": "007shaUm0C901jxQblrXMJSPNMv3cLjZGcs9BkVQ9LM",
    },
  },
};

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: SITE.description,
  url: SITE.url,
  areaServed: ["Argentina", "Latinoamérica"],
  inLanguage: "es",
  // Piso público de la línea Profesional. Actualizar junto con PRICING en
  // constants.ts en cada ajuste semestral.
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "ARS",
    lowPrice: "90000",
    offerCount: "3",
    url: `${SITE.url}/precios`,
  },
  publisher: {
    "@type": "Organization",
    name: "Ship Software Team",
    url: "https://shipsoftware.team",
  },
};

// El FAQPage vive en la home (src/app/page.tsx), no acá: Google exige que el
// structured data de FAQ corresponda a contenido visible en esa misma página,
// y las FAQs solo se renderizan en la home.
const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ship Software Team",
  url: "https://shipsoftware.team",
  brand: {
    "@type": "Brand",
    name: SITE.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geist.variable} ${geistMono.variable} ${jakarta.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareAppSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="min-h-full">
        <GoogleAnalytics />
        <MetaPixel />
        <CapturaAtribucion />
        {children}
        {/* Vercel Web Analytics (16/11/2026): visitas, países y referentes sin depender de GA. */}
        <Analytics />
      </body>
    </html>
  );
}
