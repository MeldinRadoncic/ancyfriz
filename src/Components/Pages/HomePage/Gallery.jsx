import React from 'react';
import Reveal from './Reveal';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';
import { homeGallery } from '../../../AppData/HomeData';

// Gallery: a static editorial grid (not a carousel), so every photo is seen at once.
const Gallery = () => (
  <section className='hp-section hp-section--cream' aria-labelledby='gallery-title'>
    <div className='hp-container'>
      <Reveal className='hp-section-head hp-split'>
        <div className='hp-split__intro'>
          <p className='hp-eyebrow'>{SiteText.gallery.eyebrow}</p>
          <h2 id='gallery-title' className='hp-title-lg'>{SiteText.gallery.title}</h2>
          <p className='hp-lead'>{SiteText.gallery.lead}</p>
        </div>
        <a
          className='hp-link hp-split__link'
          href={ContactData.instagram}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={SiteText.gallery.ctaAria}
        >
          {SiteText.gallery.cta} →
        </a>
      </Reveal>

      <ul className='hp-gallery-grid'>
        {homeGallery.map((item, index) => (
          <li key={item.id} className={`hp-gallery-grid__item hp-gallery-grid__item--${index + 1}`}>
            <Reveal delay={index * 0.08} className='hp-gallery-grid__reveal'>
              <figure className='hp-gallery-card'>
                <img src={item.src} alt={item.alt} width={1000} height={1250} loading='lazy' decoding='async' />
                <figcaption>{item.caption}</figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Gallery;
