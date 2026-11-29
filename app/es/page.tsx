import type { Metadata } from "next";
import Link from "next/link";
import { EditorialPhoto } from "@/components/editorial-photo";
import { JsonLd } from "@/components/json-ld";
import { Icon } from "@/components/icon";
import { editorialPhotos } from "@/lib/content/editorial-photos";
import { localizedGeneralPath } from "@/lib/content/localized-general-guides";
import { exactGuidePath } from "@/lib/exact-guide-routes";
import type { ExactGuideKey } from "@/lib/exact-guide-slugs";
import { absoluteUrl } from "@/lib/site";
import { localizedHomeAlternates } from "@/components/localized-home";
import { sectionPath, toolUrl } from "@/lib/locale-paths";

export const metadata: Metadata = {
  title: "Vivir y trabajar en Alemania: guía práctica en español",
  description: "Organiza tu mudanza a Alemania, calcula cuánto ahorrar y consulta cómo hacer el Anmeldung, encontrar trabajo y alquilar vivienda. Guías en español con fuentes oficiales.",
  alternates: { canonical: absoluteUrl("/es"), languages: localizedHomeAlternates },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: absoluteUrl("/es"),
    title: "Vivir y trabajar en Alemania | GermanyBase",
    description: "Un punto de partida en español para resolver trámites, empleo y vida cotidiana en Alemania.",
    locale: "es_ES",
  },
};

type Resource = { key: ExactGuideKey; title: string; description: string };
type Cluster = { id: string; eyebrow: string; title: string; description: string; items: Resource[] };

const clusters: Cluster[] = [
  {
    id: "tramites",
    eyebrow: "01 · Trámites",
    title: "Documentación y primeros pasos",
    description: "Resuelve los trámites que pueden condicionar tu llegada. Comprueba siempre las condiciones de tu ciudad y situación personal.",
    items: [
      { key: "anmeldung", title: "Anmeldung: plazo y documentos", description: "Qué es el registro de domicilio, cómo prepararlo y qué verificar en el ayuntamiento." },
      { key: "rundfunk", title: "Rundfunkbeitrag: la tasa de radiodifusión", description: "Cómo funciona en una vivienda compartida y dónde comprobar tu caso." },
      { key: "health", title: "Seguro médico en Alemania", description: "Cómo orientarte entre situaciones de estudio, empleo y diferentes coberturas." },
    ],
  },
  {
    id: "trabajo",
    eyebrow: "02 · Trabajo",
    title: "Empleo, contratos y salario",
    description: "Empieza por identificar tu tipo de empleo. Los importes y los requisitos pueden cambiar y merecen una comprobación actualizada.",
    items: [
      { key: "minijob", title: "Minijob: límites y derechos", description: "Reglas del empleo de ingresos reducidos y aspectos que conviene revisar en el contrato." },
      { key: "midijob", title: "Midijob: en qué se diferencia", description: "Una explicación para comparar modalidades antes de aceptar una oferta." },
      { key: "leave", title: "Vacaciones pagadas", description: "Calcula el mínimo legal según tus días de trabajo por semana y revisa las excepciones." },
      { key: "minimumWage", title: "Salario mínimo", description: "Consulta el marco legal y aprende qué comprobar en una nómina o una oferta." },
    ],
  },
  {
    id: "vida-diaria",
    eyebrow: "03 · Vida diaria",
    title: "Vivienda, transporte y dinero",
    description: "Preguntas prácticas que suelen surgir al asentarte en Alemania: desde el contrato de alquiler hasta tus gastos mensuales.",
    items: [
      { key: "deposit", title: "Fianza del alquiler (Kaution)", description: "Qué revisar antes de pagar, con referencias a la normativa de arrendamientos." },
      { key: "deutschlandticket", title: "Deutschlandticket: qué incluye", description: "Cómo comprobar el precio, los transportes válidos y las condiciones del abono." },
      { key: "allowance", title: "Mínimo exento de impuestos", description: "Distingue ingresos brutos, base imponible y conceptos fiscales frecuentes." },
    ],
  },
];

const allGuides = clusters.flatMap((cluster) => cluster.items);

export default function SpanishHome() {
  return (
    <div lang="es" data-no-translate>
      <section className="page-hero">
        <div className="shell">
          <div className="photo-layout">
            <div className="page-hero-copy">
              <span className="eyebrow">GermanyBase · en español</span>
              <h1>Vivir y trabajar en Alemania, paso a paso</h1>
              <p>
                Calcula cuánto necesitas para mudarte, averigua qué trámites te esperan y
                encuentra guías en español sobre alquiler, empleo y seguro médico.
              </p>
              <div className="hero-actions">
                <Link className="button button-primary button-large" href={toolUrl("es", "moving-budget")}>
                  Calcula tu presupuesto <Icon name="arrow" />
                </Link>
                <Link className="button button-secondary button-large" href={sectionPath("es","guides")}>
                  Ver todas las guías
                </Link>
              </div>
            </div>
            <EditorialPhoto photo={editorialPhotos.berlin} locale="es" aboveFold />
          </div>
        </div>
      </section>

      <section className="section shell section-compact" aria-labelledby="como-empezar">
        <div className="section-heading">
          <h2 id="como-empezar">Si estás preparando tu llegada a Alemania</h2>
        </div>
        <div className="action-card-grid">
          <Link className="action-card" href={localizedGeneralPath("es", "moving-to-germany")!}>
            <strong>¿Cuánto cuesta mudarse a Alemania?</strong>
            <small>Compara el presupuesto de una habitación compartida y un piso propio.</small>
            <Icon name="arrow" />
          </Link>
          <Link className="action-card" href={localizedGeneralPath("es", "jobs-without-german")!}>
            <strong>Trabajar en Alemania sin hablar alemán</strong>
            <small>Busca por puesto e idioma y comprueba qué nivel pide la empresa.</small>
            <Icon name="arrow" />
          </Link>
          <Link className="action-card" href={toolUrl("es", "first-30-days")}>
            <strong>Organiza tus primeros 30 días</strong>
            <small>Apunta qué trámites tienes pendientes y guarda tu progreso en este navegador.</small>
            <Icon name="arrow" />
          </Link>
        </div>
      </section>

      {clusters.map((cluster) => (
        <section className="section shell section-compact" id={cluster.id} key={cluster.id} aria-labelledby={cluster.id + "-titulo"}>
          <div className="section-heading">
            <div>
              <span className="eyebrow">{cluster.eyebrow}</span>
              <h2 id={cluster.id + "-titulo"}>{cluster.title}</h2>
            </div>
            <p>{cluster.description}</p>
          </div>
          <div className="action-card-grid">
            {cluster.items.map((item) => (
              <Link className="action-card" href={exactGuidePath("es", item.key)} key={item.key}>
                <strong>{item.title}</strong>
                <small>{item.description}</small>
                <Icon name="arrow" />
              </Link>
            ))}
          </div>
        </section>
      ))}

      <section className="section shell section-compact">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Herramientas prácticas</span>
            <h2>Compara opciones antes de decidir</h2>
          </div>
          <p>
            Puedes usar herramientas ya disponibles en GermanyBase para crear
            tu presupuesto o comparar ciudades. Revisa los supuestos antes de usar
            cualquier resultado para tomar decisiones importantes.
          </p>
        </div>
        <div className="action-card-grid">
          <Link className="action-card" href={toolUrl("es","cost-of-living")}>
            <strong>Calculadora de coste de vida</strong>
            <small>Estima un presupuesto mensual a partir de tus propios datos.</small>
            <Icon name="arrow" />
          </Link>
          <Link className="action-card" href={toolUrl("es","compare-cities")}>
            <strong>Comparador de ciudades</strong>
            <small>Explora diferencias prácticas entre localidades alemanas.</small>
            <Icon name="arrow" />
          </Link>
          <Link className="action-card" href={toolUrl("es","salary-calculator")}>
            <strong>Calculadora de salario</strong>
            <small>Explora una estimación orientativa de salario bruto y neto.</small>
            <Icon name="arrow" />
          </Link>
        </div>
      </section>

      <section className="section shell section-compact">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Comprobar la información</span>
            <h2>Fuentes oficiales y límites de esta web</h2>
          </div>
          <p>
            GermanyBase es un proyecto independiente, no un organismo público.
            Las normas fiscales, laborales, sanitarias y de residencia pueden
            variar. Consulta las fuentes originales y busca asesoramiento
            profesional cuando corresponda.
          </p>
        </div>
        <div className="action-card-grid">
          <a className="action-card" href="https://verwaltung.bund.de/" target="_blank" rel="noopener noreferrer">
            <strong>Portal de la administración alemana</strong>
            <small>Trámites y servicios públicos.</small>
            <Icon name="external" />
          </a>
          <a className="action-card" href="https://www.make-it-in-germany.com/" target="_blank" rel="noopener noreferrer">
            <strong>Make it in Germany</strong>
            <small>Información oficial para personas que quieren trabajar y establecerse en Alemania.</small>
            <Icon name="external" />
          </a>
        </div>
        <div className="center-action">
          <Link className="button button-primary button-large" href={sectionPath("es", "guides")}>
            Explorar todas las guías en español <Icon name="arrow" />
          </Link>
        </div>
      </section>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "GermanyBase: vivir y trabajar en Alemania en español",
        url: absoluteUrl("/es"),
        inLanguage: "es-ES",
        description: "Guías prácticas en español para vivir y trabajar en Alemania.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: allGuides.map((guide, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: guide.title,
            url: absoluteUrl(exactGuidePath("es", guide.key)),
          })),
        },
      }} />
    </div>
  );
}
