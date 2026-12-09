import React from 'react';

// One paragraph component for homepage and section text. Each variant maps to a
// semantic class in globals.css, which sets size, weight and colour from the tokens.
const VARIANT_CLASS = {
  body: 'hp-text',
  lead: 'hp-lead',
  eyebrow: 'hp-eyebrow',
  quote: 'hp-quote',
  pullquote: 'hp-pullquote',
  strong: 'hp-strong',
  muted: 'hp-muted',
};

const Paragraph = ({ variant = 'body', className = '', children }) => (
  <p className={[VARIANT_CLASS[variant], className].filter(Boolean).join(' ')}>{children}</p>
);

export default Paragraph;
