import React from 'react';

// One button for every page. Renders a link when href is given, otherwise a button.
// Styling comes only from the btn-hp semantic classes, which read styles.js tokens.
const VARIANT_CLASS = {
  primary: 'btn-hp--primary',
  gold: 'btn-hp--gold',
  outline: 'btn-hp--outline',
  light: 'btn-hp--light',
  round: 'btn-hp--round',
};

const Button = ({ variant = 'primary', href, icon, ariaLabel, className = '', children, ...rest }) => {
  const classes = ['btn-hp', VARIANT_CLASS[variant], className].filter(Boolean).join(' ');
  const content = (
    <>
      {children}
      {icon && <span className='btn-hp__icon' aria-hidden='true'>{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a className={classes} href={href} aria-label={ariaLabel} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type='button' className={classes} aria-label={ariaLabel} {...rest}>
      {content}
    </button>
  );
};

export default Button;
