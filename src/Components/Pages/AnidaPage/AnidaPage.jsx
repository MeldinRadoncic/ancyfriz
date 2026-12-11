import React from 'react';
import Meta from '../../Meta';
import PageLayout from '../../Sections/PageLayout';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import Heading from '../../Sections/Heading';
import Paragraph from '../../Sections/Paragraph';
import Button from '../../Sections/Button';
import Reveal, { ReducedMotionProvider } from '../../Sections/Reveal';

// Founder page at /anida. The page shows the founder by first name only.
// Page-only copy and photo live in this file.
const PORTRAIT = {
  src: '/images/AboutPage/anida-vlasnica-frizerski-salon-sarajevo.webp',
  alt: 'Anida, vlasnica i frizerka frizerskog salona Ancy Friz u Sarajevu',
  width: 511,
  height: 650,
};

const STORY = [
  'Kao mala sam znala da ću se baviti ovim poslom. Jedva sam čekala da mogu ostvariti svoj san i imati svoj salon.',
  'Kada sam završila srednju školu, upisala sam frizersku akademiju i od tada sam u ovom poslu.',
  'Volim svoj posao i trudim se da svaki dan budem bolja i da svojim klijentima pružim najbolje.',
];

const AnidaPage = () => (
  <ReducedMotionProvider>
    <Meta
      title='Anida – vlasnica frizerskog salona Ancy Friz u Sarajevu'
      description='Upoznajte Anidu, vlasnicu frizerskog salona Ancy Friz u Sarajevu. Savjetuje vas prije svake usluge i bira frizuru zajedno s vama.'
    />
    <PageLayout>
      <PageSection tone='light' labelledBy='anida-hero-title'>
        <div className='hp-intro-split'>
          <Reveal className='hp-stack'>
            <Paragraph variant='eyebrow'>O nama · Vlasnica</Paragraph>
            <Heading level={1} id='anida-hero-title'>Ja sam Anida.</Heading>
            <Paragraph variant='lead'>
              Svaki rez radim lično, jer dobra frizura je ona koja dobro pristaje životu koji živite.
            </Paragraph>
          </Reveal>
          <div className='hp-media'>
            <img
              src={PORTRAIT.src}
              alt={PORTRAIT.alt}
              width={PORTRAIT.width}
              height={PORTRAIT.height}
              loading='eager'
              decoding='async'
            />
          </div>
        </div>
      </PageSection>

      <PageSection tone='cream' labelledBy='anida-story-title'>
        <SectionHeader
          titleId='anida-story-title'
          eyebrow='Moja priča'
          title='Od djetinjstva do vlastitog salona.'
        />
        <Reveal className='hp-stack'>
          {STORY.map((text) => (
            <Paragraph key={text} variant='body'>{text}</Paragraph>
          ))}
        </Reveal>
      </PageSection>

      <PageSection tone='ink' labelledBy='anida-cta-title'>
        <Reveal className='hp-stack'>
          <Heading level={2} id='anida-cta-title'>Želite termin kod mene?</Heading>
          <Paragraph variant='lead'>
            Savjetujem vas prije svake usluge i biramo frizuru zajedno.
          </Paragraph>
          <div className='hp-actions'>
            <Button variant='gold' href='/kontakt' ariaLabel='Zakažite termin u salonu Ancy Friz'>
              Zakaži termin
            </Button>
          </div>
        </Reveal>
      </PageSection>
    </PageLayout>
  </ReducedMotionProvider>
);

export default AnidaPage;
