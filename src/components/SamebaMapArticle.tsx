import Image from 'next/image';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import I18nProvider from '@/components/I18nProvider';
import { mapGuides, samebaPhoto } from '@/lib/sameba-map-content';
import { localizedPath } from '@/lib/locale-routing';
import type { MapLocale } from '@/lib/sameba-map-routing';

const paths = [
  ['/', '/nearby/metekhi-church/', '', ''],
  ['', '', ''],
  ['/', '', ''],
  ['/nearby/rike-park/', '/nearby/bridge-of-peace/', ''],
  ['', '', ''],
];

const sources = [
  [['Georgia Travel · Sameba', 'https://georgia.travel/holy-trinity-cathedral'], ['Georgia Travel · Old Tbilisi', 'https://georgia.travel/strolling-through-the-old-city-of-tbilisi']],
  [['Georgia Travel · Botanical Garden', 'https://georgia.travel/the-botanical-garden']],
  [['Georgia Travel · Tbilisi Sea', 'https://georgia.travel/tbilisi-sea'], ['Gino Aqua Park', 'https://ginoaquapark.ge/en/tickets/']],
  [['Gabriadze Theatre', 'https://gabriadze.com/'], ['Tbilisi Transport Company', 'https://ttc.com.ge/en']],
  [['Georgia Travel · Jvari', 'https://georgia.travel/jvari-monastery'], ['Georgia Travel · Saguramo museum', 'https://georgia.travel/ilia-chavchavadze-museum'], ['Georgia Travel · Zedazeni', 'https://georgia.travel/zedazeni-monastery']],
];

const accents = [
  'border-amber-700 dark:border-amber-400',
  'border-emerald-700 dark:border-emerald-400',
  'border-sky-700 dark:border-sky-400',
  'border-purple-700 dark:border-purple-400',
  'border-rose-700 dark:border-rose-400',
];

const linkClass = 'text-amber-800 underline underline-offset-4 dark:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4';

export default function SamebaMapArticle({ lang }: { lang: MapLocale }) {
  const guide = mapGuides[lang];
  const [routesLabel, tipsLabel, faqLabel, sourcesLabel, sketchLabel, cityLabel, lakeLabel, hillsLabel] = guide.labels;

  return (
    <I18nProvider initialLanguage={lang}>
      <main lang={lang} className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        <Header />
        <article className="mx-auto max-w-4xl px-4 pt-28 pb-16 sm:px-6 sm:pt-36">
          <header className="mb-10">
            <h1 className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{guide.title}</h1>
            <p className="text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">{guide.intro}</p>
          </header>
          <Image src={samebaPhoto} alt={guide.photoAlt} width={1024} height={683} className="mb-8 max-h-[32rem] h-auto w-full rounded-2xl object-contain" />
          <nav aria-label={routesLabel} className="mb-12 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
            <h2 className="mb-4 text-xl font-semibold">{sketchLabel}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {guide.routes.map(([title, , , stops], index) => (
                <li key={title} className={`min-w-0 border-s-2 border-dashed ps-3 ${accents[index]}`}>
                  <a href={`#route-${index + 1}`} className={`${linkClass} font-semibold`}>{guide.topics[index]}</a>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">{index === 2 ? lakeLabel : index === 4 ? hillsLabel : cityLabel}</p>
                  <p className="mt-1 text-sm leading-relaxed">{stops.map(([name]) => name).join(' → ')}</p>
                </li>
              ))}
            </ul>
          </nav>
          <section aria-label={routesLabel} className="space-y-10">
            {guide.routes.map(([title, time, advice, stops], index) => (
              <section key={title} id={`route-${index + 1}`} className={`scroll-mt-24 rounded-2xl border border-s-4 border-neutral-200 dark:border-neutral-800 p-4 sm:p-6 ${accents[index]}`}>
                <h2 className="text-2xl font-semibold">{title}</h2>
                <p className="mt-3 font-medium">{time}</p>
                <p className="mt-2 leading-relaxed text-neutral-700 dark:text-neutral-300">{advice}</p>
                <ol className="mt-5 list-decimal space-y-4 ps-6">
                  {stops.map(([name, details], stopIndex) => {
                    const path = paths[index][stopIndex];
                    return (
                      <li key={name}>
                        <h3 className="font-semibold">{path ? <a href={localizedPath(lang, path)} className={linkClass}>{name}</a> : name}</h3>
                        <p className="mt-1 leading-relaxed text-neutral-700 dark:text-neutral-300">{details}</p>
                      </li>
                    );
                  })}
                </ol>
                <ul aria-label={sourcesLabel} className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {sources[index].map(([name, href]) => <li key={href}><a className={linkClass} href={href}>{name}</a></li>)}
                </ul>
              </section>
            ))}
          </section>
          <section className="mt-12">
            <h2 className="mb-4 text-2xl font-semibold">{tipsLabel}</h2>
            <ul className="space-y-3 leading-relaxed text-neutral-700 dark:text-neutral-300">{guide.tips.map(tip => <li key={tip}>{tip}</li>)}</ul>
            <ul aria-label={sourcesLabel} className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <li><a className={linkClass} href="https://www.evisa.gov.ge/GeoVisa/en/Home/FAQ">e-Visa Georgia</a></li>
              <li><a className={linkClass} href="https://ttc.com.ge/en">Tbilisi Transport Company</a></li>
              <li><a className={linkClass} href="https://112.gov.ge/?lang=en&amp;page_id=1715">112 Georgia</a></li>
            </ul>
          </section>
          <section className="mt-12">
            <h2 className="mb-4 text-2xl font-semibold">{faqLabel}</h2>
            <dl className="space-y-5">
              {guide.faq.map(([question, answer]) => (
                <div key={question}>
                  <dt className="font-semibold">{question}</dt>
                  <dd className="mt-1 leading-relaxed text-neutral-700 dark:text-neutral-300">{answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        </article>
        <Footer />
      </main>
    </I18nProvider>
  );
}
