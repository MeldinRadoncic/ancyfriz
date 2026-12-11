import React from 'react';
import Reveal from '../../Sections/Reveal';
import Paragraph from '../../Sections/Paragraph';
import Button from '../../Sections/Button';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import { SiteText } from '../../../AppData/Data';

const AboutFounder = () => (
  <PageSection tone='cream' labelledBy='founder-title' innerClassName='hp-founder'>
    <Reveal className='hp-founder__portrait'>
      <div className='hp-founder__frame'>
        <img
          src='/images/AboutPage/anida-vlasnica-frizerski-salon-sarajevo.webp'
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
          <Button variant='primary' href='/anida'>{SiteText.founder.cta}</Button>
        </div>
      )}
    >
      <Paragraph variant='pullquote'>“{SiteText.founder.quote}”</Paragraph>
      <Paragraph variant='strong'>{SiteText.founder.name}</Paragraph>
      <Paragraph variant='muted'>{SiteText.founder.role}</Paragraph>
    </SectionHeader>
  </PageSection>
);

export default AboutFounder;
