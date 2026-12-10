import React from 'react';
import Meta from '../../Meta';
import PageLayout from '../../Sections/PageLayout';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import Heading from '../../Sections/Heading';
import Paragraph from '../../Sections/Paragraph';
import Reveal, { ReducedMotionProvider } from '../../Sections/Reveal';
import { motion } from '../../../styles/styles';

// Page-only copy lives in this file. Photos are placeholders from the salon's own work
// and will be replaced with new images later.
const HERO_IMAGE = '/images/ServicesPage/sisanje-duga-i-kratka-kosa-zene-ancy-friz-sarajevo.webp';

const SERVICES = [
  {
    id: 'zensko-sisanje',
    title: 'Šišanje za žene',
    text: 'Od kratkih do dugih frizura. Prvo savjetujemo, pa biramo oblik koji prati vaše lice i tip kose.',
    tags: ['Slojevi', 'Stepenaste frizure', 'Paž', 'Šiške'],
    image: '/images/ServicesPage/frizer-sekcionira-balayage-kosu-ancy-friz-sarajevo.webp',
    alt: 'Frizer sekcionira kosu klijentice češljem prije šišanja u salonu Ancy Friz u Sarajevu',
    width: 900,
    height: 1125,
  },
  {
    id: 'musko-sisanje',
    title: 'Šišanje za muškarce',
    text: 'Precizno muško šišanje s čistim završetkom. Savjetujemo o obliku i o tome kako frizuru održavati kod kuće.',
    tags: ['Klasično', 'Moderno', 'Brada'],
    image: '/images/ServicesPage/musko-sisanje-ancy-friz-sarajevo.webp',
    alt: 'Muško šišanje u salonu Ancy Friz u Sarajevu',
    width: 1000,
    height: 1506,
  },
  {
    id: 'balayage',
    title: 'Balayage',
    text: 'Prirodni preljevi boje koji daju dubinu i svjetlost. Nijansu prilagođavamo tonu kože i stanju kose.',
    tags: ['Topli tonovi', 'Preljevi', 'Osvijetljeni vrhovi'],
    image: '/images/ServicesPage/balayage-zlatno-plava-kosa-puna-volumena-ancy-friz-sarajevo.webp',
    alt: 'Balayage zlatno-plave kose s prirodnim valovima i punim volumenom u salonu Ancy Friz u Sarajevu',
    width: 900,
    height: 1125,
  },
  {
    id: 'farbanje',
    title: 'Farbanje kose',
    text: 'Pune nijanse, od toplih bakrenih do hladnih plavih tonova. Prvo analiziramo kosu, pa tek onda biramo boju.',
    tags: ['Puno farbanje', 'Bakreni tonovi', 'Nijansiranje'],
    image: '/images/ServicesPage/farbanje-mijesanje-boje-na-radnom-stolu-ancy-friz-sarajevo.webp',
    alt: 'Frizerka miješa boju za farbanje kose na radnom stolu s tubama i kistovima u salonu Ancy Friz u Sarajevu',
    width: 900,
    height: 1125,
  },
  {
    id: 'pletenice',
    title: 'Pletenice i upletanje',
    text: 'Pletenice, kitke i svečane frizure za posebne prilike, prilagođene vašoj kosi i događaju.',
    tags: ['Pletenice', 'Svečane frizure', 'Upletanje'],
    image: '/images/ServicesPage/pletenice-upletanje-ancy-friz-sarajevo.webp',
    alt: 'Upletena frizura s pletenicom za svečani događaj u salonu Ancy Friz u Sarajevu',
    width: 900,
    height: 1106,
  },
  {
    id: 'njega',
    title: 'Njega i tretmani kose',
    text: 'Tretmani za obnovu i sjaj kose. Koristimo profesionalne proizvode koje salon koristi u svakodnevnom radu.',
    tags: ['Obnova', 'Sjaj', 'Profesionalni proizvodi'],
    image: '/images/ServicesPage/njega-kose-ancy-friz-sarajevo.webp',
    alt: 'Profesionalni tretman za njegu kose koji koristi frizerski salon Ancy Friz',
    width: 1000,
    height: 1000,
  },
];

const TRENDS = [
  'Stepenaste i slojevite frizure',
  'Paž i kraće varijante',
  'Šiške koje uokviruju lice',
  'Balayage i topli tonovi',
  'Pletenice i kitke',
];

const ServicesPage = () => (
  <ReducedMotionProvider>
    <Meta
      title="Usluge – šišanje, balayage i farbanje kose u Sarajevu"
      description="Šišanje, balayage, farbanje i upletanje za žene i muškarce u frizerskom salonu Ancy Friz u Sarajevu. Savjetujemo prije svake usluge i biramo frizuru zajedno."
    />
    <PageLayout>
      <PageSection tone='light' labelledBy='services-hero-title'>
        <div className='hp-intro-split'>
          <Reveal className='hp-stack'>
            <Paragraph variant='eyebrow'>Usluge · Sarajevo</Paragraph>
            <Heading level={1} id='services-hero-title'>Frizura za svaki dan i za posebne prilike.</Heading>
            <Paragraph variant='lead'>
              Šišanje, balayage, farbanje i upletanje za žene i muškarce. Svaku uslugu počinjemo savjetovanjem.
            </Paragraph>
          </Reveal>
          <div className='hp-media'>
            <img
              src={HERO_IMAGE}
              alt='Žena s dugom, valovitom frizurom u toplom svjetlu, Ancy Friz Sarajevo'
              width={900}
              height={1125}
              loading='eager'
              decoding='async'
            />
          </div>
        </div>
      </PageSection>

      <PageSection tone='cream' labelledBy='services-list-title'>
        <SectionHeader
          titleId='services-list-title'
          eyebrow='Šta radimo'
          title='Usluge u salonu Ancy Friz'
          lead='Sve usluge su prilagođene vašoj kosi, tipu lica i načinu života.'
        />

        <ol className='hp-feature-list'>
          {SERVICES.map((service, index) => (
            <li key={service.id}>
              <Reveal>
                <article className={`hp-feature${index % 2 === 1 ? ' hp-feature--reverse' : ''}`}>
                  <div className='hp-media'>
                    <img
                      src={service.image}
                      alt={service.alt}
                      width={service.width}
                      height={service.height}
                      loading='lazy'
                      decoding='async'
                    />
                  </div>
                  <div className='hp-feature__body'>
                    <Heading level={2} size='md'>{service.title}</Heading>
                    <Paragraph>{service.text}</Paragraph>
                    <ul className='hp-feature__tags' aria-label={`Frizure i tretmani: ${service.title}`}>
                      {service.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection tone='ink' labelledBy='services-trends-title'>
        <SectionHeader
          titleId='services-trends-title'
          eyebrow='Trendovi'
          title='Frizure koje su trenutno u trendu'
          lead='Trendovi se mijenjaju, a savjetovanje ostaje isto: prvo vaša kosa, pa tek onda frizura.'
        />
        <ol className='hp-steps'>
          {TRENDS.map((trend, index) => (
            <li key={trend} className='hp-step'>
              <Reveal delay={index * motion.stagger}>
                <span className='hp-step__dot' aria-hidden='true'>{index + 1}</span>
                <Paragraph variant='strong'>{trend}</Paragraph>
              </Reveal>
            </li>
          ))}
        </ol>
      </PageSection>
    </PageLayout>
  </ReducedMotionProvider>
);

export default ServicesPage;
