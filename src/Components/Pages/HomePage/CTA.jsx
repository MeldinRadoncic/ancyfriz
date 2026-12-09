import React from 'react';
import Reveal from './Reveal';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';

// Closing call to action: full-width dark section, like the other homepage sections.
const CTA = () => (
  <section className='hp-section hp-section--ink' aria-labelledby='cta-title'>
    <div className='hp-container'>
      <Reveal className='hp-cta'>
        <div className='hp-cta__copy'>
          <p className='hp-eyebrow'>{SiteText.cta.eyebrow}</p>
          <h2 id='cta-title' className='hp-title-lg'>{SiteText.cta.title}</h2>
          <p className='hp-lead'>{SiteText.cta.lead}</p>
        </div>
        <div className='hp-actions'>
          <a className='btn-hp btn-hp--gold' href={ContactData.contactPage}>{SiteText.cta.book}</a>
          <a className='btn-hp btn-hp--light' href={ContactData.phoneHref} aria-label={SiteText.cta.phoneAria}>
            {SiteText.cta.call}
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default CTA;
