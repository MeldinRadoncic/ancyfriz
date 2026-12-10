import React from 'react';
import Heading from '../../Sections/Heading';
import Paragraph from '../../Sections/Paragraph';
import Button from '../../Sections/Button';
import Reveal from '../../Sections/Reveal';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import { SiteText } from '../../../AppData/Data';
import { ContactData } from '../../../AppData/Data';
import { motion } from '../../../styles/styles';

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
          <Reveal delay={index * motion.stagger}>
            <span className='hp-step__dot' aria-hidden='true'>{index + 1}</span>
            <Heading level={3}>{step.title}</Heading>
            <Paragraph>{step.text}</Paragraph>
          </Reveal>
        </li>
      ))}
    </ol>

    <div className='hp-actions'>
      <Button variant='gold' href={ContactData.contactPage}>{SiteText.commitment.cta}</Button>
    </div>
  </PageSection>
);

export default OurCommitment;
