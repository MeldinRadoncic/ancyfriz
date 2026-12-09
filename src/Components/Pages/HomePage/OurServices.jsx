import React from 'react';
import Heading from '../../Sections/Heading';
import Paragraph from '../../Sections/Paragraph';
import Button from '../../Sections/Button';
import { FaCut, FaTint, FaBrush, FaSun, FaMale, FaUserTie } from 'react-icons/fa';
import Reveal from '../../Sections/Reveal';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';
import { homeServices } from '../../../AppData/HomeData';

const ICONS = { cut: FaCut, tint: FaTint, brush: FaBrush, sun: FaSun, male: FaMale, beard: FaUserTie };

// Services: editorial two-column layout. The heading stays in view on desktop,
// and the services are a numbered list with hairline rules.
const OurServices = () => (
  <PageSection labelledBy='services-title' innerClassName='hp-services'>
    <SectionHeader
      className='hp-services__intro'
      spaced={false}
      titleId='services-title'
      eyebrow={SiteText.services.eyebrow}
      title={SiteText.services.title}
      lead={SiteText.services.lead}
      actions={(
        <div className='hp-actions'>
          <Button variant='primary' href={ContactData.contactPage}>{SiteText.services.cta}</Button>
        </div>
      )}
    />

    <ol className='hp-services__list'>
      {homeServices.map((service, index) => {
        const Icon = ICONS[service.icon];
        return (
          <li key={service.id} className='hp-services__row'>
            <Reveal delay={index * 0.06}>
              <article className='hp-service'>
                <span className='hp-service__num' aria-hidden='true'>{String(index + 1).padStart(2, '0')}</span>
                <div className='hp-service__body'>
                  <Heading level={3}>{service.title}</Heading>
                  <Paragraph>{service.text}</Paragraph>
                </div>
                <span className='hp-service__icon' aria-hidden='true'><Icon size={20} /></span>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ol>
  </PageSection>
);

export default OurServices;
