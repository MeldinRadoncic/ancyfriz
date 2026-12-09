import React from 'react';
import Reveal from '../../Sections/Reveal';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import SiteText from '../../../AppData/SiteText';

const AboutFounder = () => (
  <PageSection tone='cream' labelledBy='founder-title' innerClassName='hp-founder'>
    <Reveal className='hp-founder__portrait'>
      <div className='hp-founder__frame'>
        <img
          src='/images/AnidaPage/anidaimamovicsalon.webp'
          alt={SiteText.founder.alt}
          width={511}
          height={650}
          loading='lazy'
          decoding='async'
        />
      </div>
    </Reveal>

    <SectionHeader
      delay={0.12}
      spaced={false}
      titleId='founder-title'
      eyebrow={SiteText.founder.eyebrow}
      title={SiteText.founder.title}
      actions={(
        <div className='hp-actions'>
          <a className='btn-hp btn-hp--primary' href='/anidaimamovic'>{SiteText.founder.cta}</a>
        </div>
      )}
    >
      <p className='hp-founder__quote'>“{SiteText.founder.quote}”</p>
      <p className='hp-founder__sign'>{SiteText.founder.name}</p>
      <p className='hp-founder__role'>{SiteText.founder.role}</p>
    </SectionHeader>
  </PageSection>
);

export default AboutFounder;
