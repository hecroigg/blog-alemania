import { EditorialTable } from "@/components/editorial-table";
import { EditorialPhoto, photoOpenGraph } from "@/components/editorial-photo";
import { editorialPhotos, practicalGuidePhotos } from "@/lib/content/editorial-photos";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/commercial";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { RelatedResources } from "@/components/related-resources";
import {
  getLocalizedPracticalGuide,
  practicalGuideKeyFromSlug,
  practicalGuidePath,
  practicalGuideStaticParams,
  type PracticalGuideKey,
} from "@/lib/content/guides/practical-systems-localized";
import { localeLabels, searchLocales } from "@/lib/platform-data";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { hubUrl, sectionPath } from "@/lib/locale-paths";

type SearchLocale = "en"|"es"|"de"|"fr";
const toId=(value:string)=>value.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");

const ui: Record<SearchLocale,{home:string;guides:string;read:string;updated:string;reviewed:string;onPage:string;first:string;questions:string;sources:string;languages:string;note:string;method:string;officialNote:string}> = {
  en:{home:"Home",guides:"Guides",read:"minute read",updated:"Last updated",reviewed:"Reviewed by",onPage:"On this page",first:"What to know first",questions:"Common questions",sources:"Official and primary sources",languages:"Read this guide in another language",note:"GermanyBase practical note",method:"We turn official rules into a practical sequence, keep changing rules clearly dated, and separate general guidance from cases that depend on your employer, insurer, city or personal situation.",officialNote:"Official or primary source used to verify this section."},
  es:{home:"Inicio",guides:"Guías",read:"min de lectura",updated:"Actualizado",reviewed:"Revisado por",onPage:"En esta página",first:"Lo que debes saber primero",questions:"Preguntas frecuentes",sources:"Fuentes oficiales y primarias",languages:"Leer esta guía en otro idioma",note:"Nota práctica de GermanyBase",method:"Convertimos las reglas oficiales en una secuencia práctica, fechamos claramente lo que puede cambiar y separamos la orientación general de los casos que dependen de tu empresa, aseguradora, ciudad o situación personal.",officialNote:"Fuente oficial o primaria utilizada para verificar esta sección."},
  de:{home:"Startseite",guides:"Ratgeber",read:"Min. Lesezeit",updated:"Aktualisiert",reviewed:"Geprüft von",onPage:"Auf dieser Seite",first:"Das Wichtigste zuerst",questions:"Häufige Fragen",sources:"Offizielle und primäre Quellen",languages:"Diesen Ratgeber in einer anderen Sprache lesen",note:"GermanyBase Praxishinweis",method:"Wir übersetzen offizielle Regeln in einen praktischen Ablauf, kennzeichnen veränderliche Regeln mit Datum und trennen allgemeine Hinweise von Fällen, die von Arbeitgeber, Krankenkasse, Stadt oder persönlicher Situation abhängen.",officialNote:"Offizielle oder primäre Quelle zur Prüfung dieses Abschnitts."},
  fr:{home:"Accueil",guides:"Guides",read:"min de lecture",updated:"Mis à jour",reviewed:"Relu par",onPage:"Sur cette page",first:"À retenir",questions:"Questions fréquentes",sources:"Sources officielles et primaires",languages:"Lire ce guide dans une autre langue",note:"Note pratique GermanyBase",method:"Nous transformons les règles officielles en étapes pratiques, datons clairement ce qui peut évoluer et séparons les conseils généraux des cas qui dépendent de votre employeur, assureur, ville ou situation personnelle.",officialNote:"Source officielle ou primaire utilisée pour vérifier cette section."},
};

function languageUrls(key: PracticalGuideKey) {
  return Object.fromEntries([...searchLocales.map(locale=>[locale,absoluteUrl(practicalGuidePath(locale,key))]),["x-default",absoluteUrl(practicalGuidePath("en",key))]]);
}

export function localizedPracticalGuideMetadata(locale: SearchLocale, slug:string): Metadata | null {
  const key=practicalGuideKeyFromSlug(locale,slug);
  if(!key) return null;
  const guide=getLocalizedPracticalGuide(locale,key);
  const canonical=absoluteUrl(practicalGuidePath(locale,key));
  const photo = editorialPhotos[practicalGuidePhotos[key]];
  return {title:guide.title,description:guide.description,alternates:{canonical,languages:languageUrls(key)},robots:locale === "fr" ? {index:false,follow:true} : undefined,openGraph:{type:"article",title:guide.title,description:guide.description,url:canonical,locale,modifiedTime:guide.updated,images:[photoOpenGraph(photo, locale)]},twitter:{card:"summary",title:guide.title,description:guide.description}};
}

export { practicalGuideStaticParams };

export function LocalizedPracticalGuidePage({locale,slug}:{locale:SearchLocale;slug:string}) {
  const key=practicalGuideKeyFromSlug(locale,slug);
  if(!key) notFound();
  const guide=getLocalizedPracticalGuide(locale,key);
  const t=ui[locale];
  const canonical=absoluteUrl(practicalGuidePath(locale,key));
  const photo = editorialPhotos[practicalGuidePhotos[key]];
  const editorialLocale = locale === "fr" ? "en" : locale;
  const authorPath = hubUrl(editorialLocale, "about")!;
  const articleSchema={"@context":"https://schema.org","@type":"Article",headline:guide.title,description:guide.description,dateModified:guide.updated,inLanguage:locale,author:{"@type":"Organization",name:"GermanyBase Editorial",url:absoluteUrl(authorPath)},publisher:{"@type":"Organization",name:siteConfig.name},mainEntityOfPage:canonical,image:absoluteUrl(photo.src),citation:guide.sources.map(source=>source.url)};
  return <article lang={locale}>
    <header className="article-hero"><div className="shell">
      <Breadcrumbs items={[{label:t.home,href:"/"+locale},{label:t.guides,href:sectionPath(locale==="fr"?"en":locale,"guides")},{label:guide.title}]}/>
      <div className="photo-layout">
        <div>
          <span className="eyebrow">{guide.eyebrow}</span>
          <h1>{guide.title}</h1>
          <p className="article-summary">{guide.summary}</p>
          <div className="article-meta"><span><Icon name="clock" size={16}/> {guide.readingMinutes} {t.read}</span><span><Icon name="check" size={16}/> {t.updated}: <time dateTime={guide.updated}>{new Intl.DateTimeFormat(locale,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(`${guide.updated}T12:00:00Z`))}</time></span><span>{t.reviewed} <Link href={authorPath}>GermanyBase Editorial</Link></span></div>
        </div>
        <EditorialPhoto photo={photo} locale={locale} aboveFold />
      </div>
    </div></header>
    <div className="shell article-layout">
      <nav className="toc" aria-label={t.onPage}><strong>{t.onPage}</strong><ol>{guide.sections.map(section=><li key={section.heading}><a href={`#${toId(section.heading)}`}>{section.heading}</a></li>)}<li><a href="#faqs">{t.questions}</a></li><li><a href="#sources">{t.sources}</a></li></ol></nav>
      <div className="article-body">
        <section className="key-takeaways"><h2>{t.first}</h2><ul>{guide.takeaways.map(item=><li key={item}><Icon name="check" size={17}/><span>{item}</span></li>)}</ul></section>
        <aside className="editorial-note"><div className="editorial-note-head"><span>{t.note}</span><small>{t.updated}: {new Intl.DateTimeFormat(locale,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(`${guide.updated}T12:00:00Z`))} · {guide.sources.length} {t.sources.toLowerCase()}</small></div><p>{t.method}</p><p className="editorial-note-method"><Link href={hubUrl(editorialLocale, "how-we-research")!}>{t.reviewed} GermanyBase Editorial</Link></p></aside>
        <AdSlot placement="article-intro"/>
        {guide.sections.map((section,index)=><section className="article-section" id={toId(section.heading)} key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(p=><p key={p}>{p}</p>)}{section.table&&<EditorialTable {...section.table}/>}{section.bullets&&<ul>{section.bullets.map(b=><li key={b}>{b}</li>)}</ul>}{section.resources&&<div className="resource-grid">{section.resources.map(resource=><a href={resource.url} target="_blank" rel="noreferrer" key={resource.url}><span><strong data-no-translate>{resource.label}</strong><small>{locale === "en" ? resource.note : t.officialNote}</small></span><Icon name="external" size={17}/></a>)}</div>}{section.callout&&<aside className={`callout callout-${section.callout.tone||"note"}`}><strong>{section.callout.title}</strong><p>{section.callout.text}</p></aside>}{index===1&&<AdSlot placement="article-body"/>}</section>)}
        <section className="faq-section" id="faqs"><h2>{t.questions}</h2>{guide.faqs.map(faq=><details className="faq-item" key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
        <section className="sources-section" id="sources"><h2>{t.sources}</h2><ul className="source-list">{guide.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noreferrer"><span><strong>{source.name}</strong><small>{locale === "en" ? source.note : t.officialNote}</small></span><Icon name="external" size={17}/></a></li>)}</ul></section>
        {locale !== "fr" && <RelatedResources locale={locale} category={guide.category} currentPath={practicalGuidePath(locale, key)}/>}
      <nav className="locale-alternates" aria-label={t.languages}><strong>{t.languages}</strong><div>{searchLocales.map(item=><Link href={practicalGuidePath(item,key)} hrefLang={item} lang={item} aria-current={item===locale?"page":undefined} key={item}>{localeLabels[item].flag} {localeLabels[item].label}</Link>)}</div></nav>
      </div>
      <aside className="article-side"><div className="source-stamp"><Icon name="shield" size={20}/><strong>{t.note}</strong><p>{locale === "en" ? guide.sources[0]?.note : t.officialNote}</p></div><AdSlot placement="sidebar"/></aside>
    </div>
    <JsonLd data={articleSchema}/>
  </article>;
}
