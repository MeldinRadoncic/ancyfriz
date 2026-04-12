import React from 'react';
import Slider from 'react-slick';

import OurTestimonialsData from '../../../AppData/OurTestimonialsData';
import Section from '../../Section';
import SecondaryTitle from '../../Titles/SecondaryTitle';
import ThirdTitle from '../../Titles/ThirdTitle';
import RatingStars from '../../RatingStarts';

const OurTestimonials = () => {
  // Slick carousel settings
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    dots: true,
    arrows: false,
    customPaging: (i) => (
      <div className='w-3 h-3 bg-accent-gold/50 rounded-full hover:bg-accent-gold transition-colors'></div>
    ),
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <Section className="bg-bg-cream py-12 sm:py-16 md:py-20 lg:py-20">
      <div className='max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-16'>

        {/* Header */}
        <div className='text-center mb-12 sm:mb-14 md:mb-16'>
          <span className='text-accent-gold text-xs sm:text-sm uppercase font-semibold tracking-widest'>Client Reviews</span>
          <SecondaryTitle
            title='What Our Clients Say'
            className='text-text-primary'
            animation='fade-up'
          />
          <div className='luxury-divider mx-auto'></div>
        </div>

        {/* Testimonials Slider */}
        <div className='px-2 sm:px-4 md:px-12 lg:px-24 lg:w-3/4 mx-auto w-full overflow-hidden'>
          <Slider {...settings}>
            {OurTestimonialsData.map(testimonial => (
              <div key={testimonial.id} className="text-center py-8 sm:py-10 md:py-12 px-3 sm:px-6 md:px-10 w-full">

                {/* Quote Mark */}
                <p className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-accent-gold/20 mb-3 sm:mb-4'>"</p>

                {/* Testimonial Text */}
                <p className="paragraph text-text-secondary text-sm sm:text-base md:text-lg lg:text-lg mb-6 sm:mb-8 italic font-medium leading-relaxed">
                  "{testimonial.description}"
                </p>

                {/* Stars */}
                <div className='mb-4 sm:mb-6 flex justify-center'>
                  <RatingStars rating={testimonial.stars} />
                </div>

                {/* Client Name */}
                <ThirdTitle
                  title={testimonial.name}
                  className="text-accent-gold font-serif text-lg sm:text-xl md:text-2xl"
                />

                {/* Client Title */}
                <p className="text-text-secondary font-light mt-1 sm:mt-2 text-xs sm:text-sm md:text-base">{testimonial.title}</p>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </Section>
  );
};

export default OurTestimonials;
