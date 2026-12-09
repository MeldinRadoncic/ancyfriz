import React from 'react';

// Page wrapper. Every page built from Sections/ must sit inside this element,
// so the shared colour roles and spacing apply and the legacy stylesheet is kept out.
const PageLayout = ({ children }) => (
  <main className='hp-page'>{children}</main>
);

export default PageLayout;
