import React from 'react';
import { FaStar } from 'react-icons/fa';
import PageSection from '../../Sections/PageSection';
import Paragraph from '../../Sections/Paragraph';
import SectionHeader from '../../Sections/SectionHeader';
import Carousel from '../../Sections/Carousel';
import SiteText from '../../../AppData/SiteText';
import OurTestimonialsData from '../../../AppData/OurTestimonialsData';

const OurTestimonials = () => (
  <PageSection labelledBy='testimonials-title'>
    <SectionHeader
      titleId='testimonials-title'
      eyebrow={SiteText.testimonials.eyebrow}
      title={SiteText.testimonials.title}
    />

    <Carousel label={SiteText.testimonials.title}>
      {OurTestimonialsData.map((testimonial) => (
        <figure key={testimonial.id} className='hp-quote-card'>
          <div className='hp-quote-card__stars' role='img' aria-label={SiteText.testimonials.stars}>
            {Array.from({ length: testimonial.stars }).map((_, i) => (
              <FaStar key={i} size={16} aria-hidden='true' />
            ))}
          </div>
          <blockquote>
            <Paragraph variant='quote'>“{testimonial.description}”</Paragraph>
          </blockquote>
          <figcaption>
            <footer>
              <cite>{testimonial.name}</cite>
              <small>{testimonial.title}</small>
            </footer>
          </figcaption>
        </figure>
      ))}
    </Carousel>
  </PageSection>
);

export default OurTestimonials;
