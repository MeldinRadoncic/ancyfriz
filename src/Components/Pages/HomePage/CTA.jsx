import React from 'react';
import Reveal from '../../Sections/Reveal';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';

// Closing call to action: full-width dark section, like the other homepage sections.
const CTA = () => (
  <PageSection tone='ink' labelledBy='cta-title'>
    <Reveal className='hp-cta'>
      <SectionHeader
        reveal={false}
        spaced={false}
        className='hp-cta__copy'
        titleId='cta-title'
        eyebrow={SiteText.cta.eyebrow}
        title={SiteText.cta.title}
        lead={SiteText.cta.lead}
      />
      <div className='hp-actions'>
        <a className='btn-hp btn-hp--gold' href={ContactData.contactPage}>{SiteText.cta.book}</a>
        <a className='btn-hp btn-hp--light' href={ContactData.phoneHref} aria-label={SiteText.cta.phoneAria}>
          {SiteText.cta.call}
        </a>
      </div>
    </Reveal>
  </PageSection>
);

export default CTA;
