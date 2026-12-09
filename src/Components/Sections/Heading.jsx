import React from 'react';

// One heading component for every level. The level sets the semantic tag (h1 to h6);
// the size sets the look, using the hp-title-* classes from globals.css.
// Size defaults to the level: h1 is xl, h2 is lg, h3 to h6 are md.
const DEFAULT_SIZE = { 1: 'xl', 2: 'lg', 3: 'md', 4: 'md', 5: 'md', 6: 'md' };

const Heading = ({ level = 2, size, id, className = '', children }) => {
  const Tag = `h${level}`;
  const sizeKey = size || DEFAULT_SIZE[level];
  const classes = [`hp-title-${sizeKey}`, className].filter(Boolean).join(' ');
  return <Tag id={id} className={classes}>{children}</Tag>;
};

export default Heading;
