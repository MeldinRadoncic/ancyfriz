import React from 'react';

// Every page section uses this wrapper. The tone picks the colour roles
// defined in globals.css (light, cream or dark ink); components never set colours.
const TONE_CLASS = {
  light: '',
  cream: 'hp-section--cream',
  ink: 'hp-section--ink',
};

const PageSection = ({ labelledBy, tone = 'light', className = '', innerClassName = '', children }) => (
  <section
    className={['hp-section', TONE_CLASS[tone], className].filter(Boolean).join(' ')}
    aria-labelledby={labelledBy}
  >
    <div className={['hp-container', innerClassName].filter(Boolean).join(' ')}>
      {children}
    </div>
  </section>
);

export default PageSection;
