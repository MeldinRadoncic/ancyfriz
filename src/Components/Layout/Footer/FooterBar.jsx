import React from 'react';

const year = new Date().getFullYear();

// Bottom strip of the footer: copyright and privacy link.
const FooterBar = () => (
  <div className='site-footer-bar'>
    <div className='site-footer-bar__inner'>
      <p className='site-footer-bar__copy'>&copy; {year} Ancy Friz. Sva prava zadržana.</p>
      <a className='site-footer__link' href='/privacy-policy'>Politika privatnosti</a>
    </div>
  </div>
);

export default FooterBar;
