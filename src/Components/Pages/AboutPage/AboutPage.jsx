import React from 'react';
import Meta from '../../Meta';
import PageLayout from '../../Sections/PageLayout';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import Heading from '../../Sections/Heading';
import Paragraph from '../../Sections/Paragraph';
import Button from '../../Sections/Button';
import Reveal, { ReducedMotionProvider } from '../../Sections/Reveal';
import { SiteText } from '../../../AppData/Data';
import { motion } from '../../../styles/styles';

// The page shows the founder by first name only.
const FOUNDER_FIRST_NAME = SiteText.founder.name.split(' ')[0];

// Page-only copy lives in this file. Shared facts (founder, contact, hours) come from Data.js.
const STORY = [
  'Naša priča počela je jednom idejom: da svaki klijent napusti salon zadovoljan, a ne samo ošišan.',
  'Svaka usluga počinje savjetovanjem, kako bismo zajedno odabrali frizuru koja odražava vašu ličnost. Naši frizeri rade šišanje, farbanje, balayage, stiliziranje i njegu kose, uz najnovije tehnike.',
  'Bilo da dolazite na brzo šišanje ili na potpunu promjenu stila, cilj nam je rezultat koji vam zaista pristaje.',
];

const PRINCIPLES = [
  {
    title: 'Savjetovanje',
    text: 'Prije svake usluge razgovaramo o vašoj kosi, navikama i željama, pa tek onda biramo tehniku.',
  },
  {
    title: 'Proizvodi',
    text: 'Koristimo proizvode za njegu kose koje smo sami odabrali, jer vjerujemo u njihov kvalitet.',
  },
  {
    title: 'Personalizirani pristup',
    text: 'Svaka frizura prilagođena je vašem licu, tipu kose i načinu života.',
  },
];

const AboutPage = () => (
  <ReducedMotionProvider>
    <Meta
      title="O nama – Ancy Friz frizerski salon za žene i muškarce"
      description="Upoznajte Ancy Friz, frizerski salon u Sarajevu za žene i muškarce. Precizni rezovi, balayage i njega kose uz savjetovanje prije svake usluge."
    />
    <PageLayout>
      <PageSection tone='light' labelledBy='about-hero-title'>
        <div className='hp-about-hero'>
          <Reveal className='hp-stack'>
            <Paragraph variant='eyebrow'>O nama · Sarajevo</Paragraph>
            <Heading level={1} id='about-hero-title'>Frizura koja pristaje vama.</Heading>
            <Paragraph variant='lead'>
              Ancy Friz je frizerski salon na Dolac Malti, gdje svaka usluga počinje razgovorom o vama, vašoj kosi i vašem stilu.
            </Paragraph>
          </Reveal>
          <div className='hp-about-media'>
            <img
              src='/images/AboutPage/frizerski-salon-ancy-friz-sarajevo.webp'
              alt='Unutrašnjost frizerskog salona Ancy Friz u Sarajevu, na Dolac Malti, s foteljama za šišanje'
              width={750}
              height={1000}
              loading='eager'
              decoding='async'
            />
          </div>
        </div>
      </PageSection>

      <PageSection tone='cream' labelledBy='about-story-title'>
        <Reveal className='hp-stack'>
          <Paragraph variant='eyebrow'>Ko smo mi</Paragraph>
          <Heading level={2} id='about-story-title'>Naša priča je povjerenje, ne trend.</Heading>
        </Reveal>
        {STORY.map((paragraph, index) => (
          <Reveal key={paragraph.slice(0, 24)} delay={index * motion.stagger}>
            <Paragraph>{paragraph}</Paragraph>
          </Reveal>
        ))}
      </PageSection>

      <PageSection tone='ink' labelledBy='about-founder-title' innerClassName='hp-founder'>
        <Reveal className='hp-founder__portrait'>
          <div className='hp-founder__frame'>
            <img
              src='/images/AboutPage/anida-vlasnica-frizerski-salon-sarajevo.webp'
              alt={`${FOUNDER_FIRST_NAME}, vlasnica i frizerka salona Ancy Friz u Sarajevu`}
              width={511}
              height={650}
              loading='lazy'
              decoding='async'
            />
          </div>
        </Reveal>
        <Reveal delay={motion.stagger} className='hp-stack'>
          <Paragraph variant='eyebrow'>{SiteText.founder.role}</Paragraph>
          <Heading level={2} id='about-founder-title'>{SiteText.founder.title}</Heading>
          <Paragraph variant='pullquote'>“{SiteText.founder.quote}”</Paragraph>
          <Paragraph variant='strong'>{FOUNDER_FIRST_NAME}</Paragraph>
          <div className='hp-actions'>
            <Button variant='light' href='/anidaimamovic'>{SiteText.founder.cta}</Button>
          </div>
        </Reveal>
      </PageSection>

      <PageSection tone='light' labelledBy='about-principles-title'>
        <SectionHeader
          titleId='about-principles-title'
          eyebrow='Naš pristup'
          title='Ono u čemu smo dosljedni.'
          layout='split'
          actions={(
            <div className='hp-about-media'>
              <img
                src='/images/AboutPage/proizvodi-za-njegu-kose-ancy-friz.webp'
                alt='Profesionalni proizvodi za njegu kose koje koristi frizerski salon Ancy Friz u Sarajevu'
                width={1200}
                height={900}
                loading='lazy'
                decoding='async'
              />
            </div>
          )}
        />

        <ol className='hp-steps'>
          {PRINCIPLES.map((item, index) => (
            <li key={item.title} className='hp-step'>
              <Reveal delay={index * motion.stagger}>
                <span className='hp-step__dot' aria-hidden='true'>{index + 1}</span>
                <Heading level={3}>{item.title}</Heading>
                <Paragraph>{item.text}</Paragraph>
              </Reveal>
            </li>
          ))}
        </ol>
      </PageSection>
    </PageLayout>
  </ReducedMotionProvider>
);

export default AboutPage;
