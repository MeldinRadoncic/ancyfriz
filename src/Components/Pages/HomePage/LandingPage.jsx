import React from 'react';
import Meta from '../../Meta';
import SiteText from '../../../AppData/SiteText';
import { ReducedMotionProvider } from '../../Sections/Reveal';
import PageLayout from '../../Sections/PageLayout';
import HeroBanner, { Marquee } from './HeroBanner';
import OurServices from './OurServices';
import OurCommitment from './OurCommitment';
import Gallery from './Gallery';
import OurProducts from './OurProducts';
import AboutFounder from './AboutFounder';
import OurTestimonials from './OurTestimonials';
import CTA from './CTA';

const LandingPage = () => (
  <ReducedMotionProvider>
    <Meta title={SiteText.meta.title} description={SiteText.meta.description} />
    <PageLayout>
      <HeroBanner />
      <Marquee />
      <OurServices />
      <OurCommitment />
      <Gallery />
      <OurProducts />
      <AboutFounder />
      <OurTestimonials />
      <CTA />
    </PageLayout>
  </ReducedMotionProvider>
);

export default LandingPage;
