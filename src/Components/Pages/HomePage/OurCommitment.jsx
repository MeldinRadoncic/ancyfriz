import React from 'react';
import Reveal from './Reveal';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';

const OurCommitment = () => (
  <section className='hp-section hp-section--ink' aria-labelledby='commitment-title'>
    <div className='hp-container'>
      <Reveal className='hp-stack hp-section-head'>
        <p className='hp-eyebrow'>{SiteText.commitment.eyebrow}</p>
        <h2 id='commitment-title' className='hp-title-lg'>{SiteText.commitment.title}</h2>
        <p className='hp-lead'>{SiteText.commitment.lead}</p>
      </Reveal>

      <ol className='hp-steps'>
        {SiteText.commitment.steps.map((step, index) => (
          <li key={step.title} className='hp-step'>
            <Reveal delay={index * 0.12}>
              <span className='hp-step__dot' aria-hidden='true'>{index + 1}</span>
              <h3 className='hp-title-md'>{step.title}</h3>
              <p className='hp-text'>{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <div className='hp-actions'>
        <a className='btn-hp btn-hp--gold' href={ContactData.contactPage}>{SiteText.commitment.cta}</a>
      </div>
    </div>
  </section>
);

export default OurCommitment;
