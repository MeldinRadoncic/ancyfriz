import React from 'react';
import Heading from './Heading';
import Reveal from './Reveal';

// Shared heading block for homepage sections: eyebrow, title, lead, then optional
// extra content and actions. layout="split" puts the actions beside the text on lg.
const SectionHeader = ({
  eyebrow,
  title,
  titleId,
  lead,
  layout = 'stack',
  spaced = true,
  reveal = true,
  delay = 0,
  className = '',
  children,
  actions = null,
}) => {
  const Wrap = reveal ? Reveal : 'div';
  const wrapProps = reveal ? { delay } : {};
  const wrapClass = [
    spaced ? 'hp-section-head' : '',
    layout === 'split' ? 'hp-split' : 'hp-stack',
    className,
  ].filter(Boolean).join(' ');

  const text = (
    <>
      {eyebrow && <p className='hp-eyebrow'>{eyebrow}</p>}
      {title && <Heading level={2} id={titleId}>{title}</Heading>}
      {lead && <p className='hp-lead'>{lead}</p>}
      {children}
    </>
  );

  if (layout === 'split') {
    return (
      <Wrap className={wrapClass} {...wrapProps}>
        <div className='hp-split__intro'>{text}</div>
        {actions}
      </Wrap>
    );
  }

  return (
    <Wrap className={wrapClass} {...wrapProps}>
      {text}
      {actions}
    </Wrap>
  );
};

export default SectionHeader;
