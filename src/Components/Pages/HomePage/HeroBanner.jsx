import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from '../../Sections/Reveal';
import Heading from '../../Sections/Heading';
import ContactData from '../../../AppData/ContactData';
import SiteText from '../../../AppData/SiteText';
import { homeHeroImage } from '../../../AppData/HomeData';

const HeroBanner = () => {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section className='hp-hero' aria-labelledby='hero-title'>
      <div className='hp-container hp-hero__grid'>
        <Reveal className='hp-stack hp-hero__copy'>
          <p className='hp-eyebrow'>{SiteText.hero.eyebrow}</p>
          <Heading level={1} id='hero-title' className='hp-hero__title'>
            <span>{SiteText.hero.title1}</span>
            <em>{SiteText.hero.title2}</em>
          </Heading>
          <p className='hp-lead'>{SiteText.hero.lead}</p>
          <div className='hp-actions'>
            <a className='btn-hp btn-hp--primary' href={ContactData.contactPage}>
              {SiteText.hero.cta}
              <span className='btn-hp__icon' aria-hidden='true'>→</span>
            </a>
            <a className='btn-hp btn-hp--outline' href={ContactData.phoneHref} aria-label={SiteText.cta.phoneAria}>
              {SiteText.hero.call}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15} className='hp-hero__media'>
          <div className='hp-hero__frame' ref={frameRef}>
            <motion.img
              src={homeHeroImage.src}
              alt={SiteText.hero.alt}
              width={homeHeroImage.width}
              height={homeHeroImage.height}
              fetchpriority='high'
              decoding='async'
              style={{ y: imageY }}
            />
          </div>
          <div className='hp-hero__chip'>
            <span className='hp-hero__chip-dot' aria-hidden='true' />
            <span>
              <strong>{SiteText.hero.chipTitle}</strong>
              {SiteText.hero.chipText}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export const Marquee = () => (
  <div className='hp-marquee' aria-hidden='true'>
    <div className='hp-marquee__track'>
      {[0, 1].map((group) => (
        <div className='hp-marquee__group' key={group}>
          {SiteText.marquee.map((word) => (
            <span className='hp-marquee__item' key={`${group}-${word}`}>{word}</span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default HeroBanner;
