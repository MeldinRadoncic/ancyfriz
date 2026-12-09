import React from 'react';
import { FaCut, FaTint, FaBrush, FaSun, FaMale, FaUserTie } from 'react-icons/fa';
import Reveal from './Reveal';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';
import { homeServices } from '../../../AppData/HomeData';

const ICONS = { cut: FaCut, tint: FaTint, brush: FaBrush, sun: FaSun, male: FaMale, beard: FaUserTie };

// Services: editorial two-column layout. The heading stays in view on desktop,
// and the services are a numbered list with hairline rules.
const OurServices = () => (
  <section className='hp-section' aria-labelledby='services-title'>
    <div className='hp-container hp-services'>
      <Reveal className='hp-services__intro'>
        <p className='hp-eyebrow'>{SiteText.services.eyebrow}</p>
        <h2 id='services-title' className='hp-title-lg'>{SiteText.services.title}</h2>
        <p className='hp-lead'>{SiteText.services.lead}</p>
        <div className='hp-actions'>
          <a className='btn-hp btn-hp--primary' href={ContactData.contactPage}>{SiteText.services.cta}</a>
        </div>
      </Reveal>

      <ol className='hp-services__list'>
        {homeServices.map((service, index) => {
          const Icon = ICONS[service.icon];
          return (
            <li key={service.id} className='hp-services__row'>
              <Reveal delay={index * 0.06}>
                <article className='hp-service'>
                  <span className='hp-service__num' aria-hidden='true'>{String(index + 1).padStart(2, '0')}</span>
                  <div className='hp-service__body'>
                    <h3 className='hp-title-md'>{service.title}</h3>
                    <p className='hp-text'>{service.text}</p>
                  </div>
                  <span className='hp-service__icon' aria-hidden='true'><Icon size={20} /></span>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default OurServices;
