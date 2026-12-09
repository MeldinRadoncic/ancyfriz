import React from 'react';
import CTASection from '../Sections/CTASection';

// The closing call to action shown on every page, between the page content and the footer.
// The hp-page wrapper gives it the same colour roles as the homepage sections.
const SiteCTA = () => (
  <div className='hp-page'>
    <CTASection />
  </div>
);

export default SiteCTA;
