import React from 'react';
import Reveal from '../../Sections/Reveal';
import PageSection from '../../Sections/PageSection';
import SectionHeader from '../../Sections/SectionHeader';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';
import { homeGallery } from '../../../AppData/HomeData';

// Gallery: a static editorial grid (not a carousel), so every photo is seen at once.
const Gallery = () => (
  <PageSection tone='cream' labelledBy='gallery-title'>
    <SectionHeader
      layout='split'
      titleId='gallery-title'
      eyebrow={SiteText.gallery.eyebrow}
      title={SiteText.gallery.title}
      lead={SiteText.gallery.lead}
      actions={(
        <a
          className='hp-link hp-split__link'
          href={ContactData.instagram}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={SiteText.gallery.ctaAria}
        >
          {SiteText.gallery.cta} →
        </a>
      )}
    />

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
  </PageSection>
);

export default Gallery;
