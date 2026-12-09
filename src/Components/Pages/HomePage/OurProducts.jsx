import React from 'react';
import PageSection from '../../Sections/PageSection';
import Button from '../../Sections/Button';
import SectionHeader from '../../Sections/SectionHeader';
import Carousel from '../../Sections/Carousel';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';
import OurProductsData from '../../../AppData/OurProductsData';

const OurProducts = () => (
  <PageSection labelledBy='products-title'>
    <SectionHeader
      titleId='products-title'
      eyebrow={SiteText.products.eyebrow}
      title={SiteText.products.title}
      lead={SiteText.products.lead}
    />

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
      <Button variant='outline' href={ContactData.contactPage}>{SiteText.products.cta}</Button>
    </div>
  </PageSection>
);

export default OurProducts;
