import React from 'react';
import Reveal from './Reveal';
import Carousel from './Carousel';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';
import OurProductsData from '../../../AppData/OurProductsData';

const OurProducts = () => (
  <section className='hp-section' aria-labelledby='products-title'>
    <div className='hp-container'>
      <Reveal className='hp-section-head'>
        <div className='carousel__head'>
          <div className='hp-stack'>
            <p className='hp-eyebrow'>{SiteText.products.eyebrow}</p>
            <h2 id='products-title' className='hp-title-lg'>{SiteText.products.title}</h2>
            <p className='hp-lead'>{SiteText.products.lead}</p>
          </div>
        </div>
      </Reveal>

      <Carousel label={SiteText.products.title}>
        {OurProductsData.map((product) => (
          <figure key={product.id} className='hp-product-card'>
            <div className='hp-product-card__media'>
              <img src={product.img} alt={product.alt || product.title} width={1000} height={1000} loading='lazy' decoding='async' />
            </div>
            <figcaption>{product.title}</figcaption>
          </figure>
        ))}
      </Carousel>

      <div className='hp-actions'>
        <a className='btn-hp btn-hp--outline' href={ContactData.contactPage}>{SiteText.products.cta}</a>
      </div>
    </div>
  </section>
);

export default OurProducts;
