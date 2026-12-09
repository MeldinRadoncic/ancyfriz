import React from 'react';
import Reveal from './Reveal';
import SiteText from '../../../AppData/SiteText';

const AboutFounder = () => (
  <section className='hp-section hp-section--cream' aria-labelledby='founder-title'>
    <div className='hp-container hp-founder'>
      <Reveal className='hp-founder__portrait'>
        <div className='hp-founder__frame'>
          <img
            src='/images/AnidaPage/anidaimamovicsalon.webp'
            alt={SiteText.founder.alt}
            width={511}
            height={650}
            loading='lazy'
            decoding='async'
          />
        </div>
      </Reveal>

      <Reveal delay={0.12} className='hp-stack'>
        <p className='hp-eyebrow'>{SiteText.founder.eyebrow}</p>
        <h2 id='founder-title' className='hp-title-lg'>{SiteText.founder.title}</h2>
        <p className='hp-founder__quote'>“{SiteText.founder.quote}”</p>
        <p className='hp-founder__sign'>{SiteText.founder.name}</p>
        <p className='hp-founder__role'>{SiteText.founder.role}</p>
        <div className='hp-actions'>
          <a className='btn-hp btn-hp--primary' href='/anidaimamovic'>
            {SiteText.founder.cta}
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default AboutFounder;
