import React from 'react';
import { FaStar } from 'react-icons/fa';
import Reveal from './Reveal';
import Carousel from './Carousel';
import SiteText from '../../../AppData/SiteText';
import OurTestimonialsData from '../../../AppData/OurTestimonialsData';

const OurTestimonials = () => (
  <section className='hp-section' aria-labelledby='testimonials-title'>
    <div className='hp-container'>
      <Reveal className='hp-section-head'>
        <div className='carousel__head'>
          <div className='hp-stack'>
            <p className='hp-eyebrow'>{SiteText.testimonials.eyebrow}</p>
            <h2 id='testimonials-title' className='hp-title-lg'>{SiteText.testimonials.title}</h2>
          </div>
        </div>
      </Reveal>

      <Carousel label={SiteText.testimonials.title}>
        {OurTestimonialsData.map((testimonial) => (
          <figure key={testimonial.id} className='hp-quote-card'>
            <div className='hp-quote-card__stars' role='img' aria-label={SiteText.testimonials.stars}>
              {Array.from({ length: testimonial.stars }).map((_, i) => (
                <FaStar key={i} size={16} aria-hidden='true' />
              ))}
            </div>
            <blockquote>
              <p>“{testimonial.description}”</p>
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
    </div>
  </section>
);

export default OurTestimonials;
