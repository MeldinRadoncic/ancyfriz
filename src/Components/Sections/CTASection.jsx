import React from 'react';
import Reveal from './Reveal';
import Button from './Button';
import PageSection from './PageSection';
import SectionHeader from './SectionHeader';
import SiteText from '../../AppData/SiteText';
import ContactData from '../../AppData/ContactData';

// Closing call to action. Works on any page with no props: it uses the default
// text and contact links from AppData. A page can override any of them.
const CTASection = ({
  titleId = 'cta-title',
  eyebrow = SiteText.cta.eyebrow,
  title = SiteText.cta.title,
  lead = SiteText.cta.lead,
  primary = { label: SiteText.cta.book, href: ContactData.contactPage },
  secondary = { label: SiteText.cta.call, href: ContactData.phoneHref, ariaLabel: SiteText.cta.phoneAria },
}) => (
  <PageSection tone='ink' labelledBy={titleId}>
    <Reveal className='hp-cta'>
      <SectionHeader
        reveal={false}
        spaced={false}
        className='hp-cta__copy'
        titleId={titleId}
        eyebrow={eyebrow}
        title={title}
        lead={lead}
      />
      <div className='hp-actions'>
        <Button variant='gold' href={primary.href}>{primary.label}</Button>
        <Button variant='light' href={secondary.href} ariaLabel={secondary.ariaLabel}>
          {secondary.label}
        </Button>
      </div>
    </Reveal>
  </PageSection>
);

export default CTASection;
