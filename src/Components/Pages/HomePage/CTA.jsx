import React from 'react';
import Reveal from '../../Sections/Reveal';
import Button from '../../Sections/Button';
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
        <Button variant='gold' href={ContactData.contactPage}>{SiteText.cta.book}</Button>
        <Button variant='light' href={ContactData.phoneHref} ariaLabel={SiteText.cta.phoneAria}>
          {SiteText.cta.call}
        </Button>
      </div>
    </Reveal>
  </PageSection>
);

export default CTA;
