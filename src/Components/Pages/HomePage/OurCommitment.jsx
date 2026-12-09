import React from 'react';
import Heading from '../../Sections/Heading';
import Reveal from '../../Sections/Reveal';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';

const OurCommitment = () => (
  <PageSection tone='ink' labelledBy='commitment-title'>
    <SectionHeader
      titleId='commitment-title'
      eyebrow={SiteText.commitment.eyebrow}
      title={SiteText.commitment.title}
      lead={SiteText.commitment.lead}
    />

    <ol className='hp-steps'>
      {SiteText.commitment.steps.map((step, index) => (
        <li key={step.title} className='hp-step'>
          <Reveal delay={index * 0.12}>
            <span className='hp-step__dot' aria-hidden='true'>{index + 1}</span>
            <Heading level={3}>{step.title}</Heading>
            <p className='hp-text'>{step.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>

    <div className='hp-actions'>
      <a className='btn-hp btn-hp--gold' href={ContactData.contactPage}>{SiteText.commitment.cta}</a>
    </div>
  </PageSection>
);

export default OurCommitment;
