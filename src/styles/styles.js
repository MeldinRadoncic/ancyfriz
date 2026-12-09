// Design tokens: the single source of truth for colours, type, spacing,
// shadows, radii, navigation and motion. applyTokens() writes them to CSS
// custom properties, which globals.css uses for the semantic classes.

export const colors = {
  ink: '#0F1117',
  ink2: '#1A1D26',
  cream: '#F7F4EE',
  paper: '#FFFFFF',
  text: '#14161C',
  muted: '#5A5F6B',
  light: '#F5F5F5',
  lightMuted: '#C9CCD4',
  textOnDark: '#FFFFFF', // all text on dark sections (ink)
  gold: '#D4AF37', // dark backgrounds and decorative use only
  goldSoft: '#E9D9A6',
  goldText: '#7D6108', // gold text on light backgrounds (5.6:1 on cream)
  emerald: '#2D5A3D',
  border: '#E6E1D4',
};

export const fonts = {
  display: "'Cormorant Garamond', Georgia, serif",
  body: "'DM Sans', system-ui, sans-serif",
};

// Fluid sizes. The smallest value is 1rem (16px), so text never drops below 16px.
export const fontSize = {
  body: 'clamp(1rem, 0.95rem + 0.25vw, 1.125rem)',
  lead: 'clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)',
  eyebrow: 'clamp(0.8125rem, 0.78rem + 0.15vw, 0.9375rem)',
  h3: 'clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)',
  h2: 'clamp(2.25rem, 1.5rem + 2.6vw, 4rem)',
  h1: 'clamp(2.5rem, 1.5rem + 3vw, 5rem)',
  navLink: 'clamp(1rem, 0.95rem + 0.3vw, 1.1875rem)',
  drawerLink: 'clamp(1.75rem, 1.5rem + 1vw, 2.25rem)',
};

export const lineHeight = {
  tight: '1.02',
  heading: '1.12',
  body: '1.65',
};

// 8px grid
export const space = {
  1: '0.5rem',
  2: '1rem',
  3: '1.5rem',
  4: '2rem',
  5: '2.5rem',
  6: '3rem',
  8: '4rem',
  10: '5rem',
  12: '6rem',
  16: '8rem',
};

export const sectionPadding = 'clamp(4.5rem, 3rem + 6vw, 9rem)';

export const nav = {
  heightMobile: '4.5rem',
  heightDesktop: '5.5rem',
};

export const radius = {
  sm: '6px',
  md: '14px',
  lg: '24px',
  arch: '999px',
};

export const shadow = {
  soft: '0 1px 2px rgba(15, 17, 23, 0.05), 0 10px 30px rgba(15, 17, 23, 0.07)',
  elevated: '0 2px 6px rgba(15, 17, 23, 0.08), 0 28px 60px rgba(15, 17, 23, 0.16)',
  nav: '0 1px 0 rgba(15, 17, 23, 0.06), 0 10px 30px rgba(15, 17, 23, 0.08)',
};

export const motion = {
  duration: {
    fast: 0.25,
    base: 0.5,
    slow: 0.9,
  },
  ease: [0.16, 1, 0.3, 1],
};

// Writes every token to CSS custom properties on <html>.
export function applyTokens() {
  if (typeof document === 'undefined') return;
  const root = document.documentElement.style;
  const set = (name, value) => root.setProperty(name, value);

  Object.entries(colors).forEach(([key, value]) => set(`--c-${key}`, value));
  set('--f-display', fonts.display);
  set('--f-body', fonts.body);
  Object.entries(fontSize).forEach(([key, value]) => set(`--fs-${key}`, value));
  Object.entries(lineHeight).forEach(([key, value]) => set(`--lh-${key}`, value));
  Object.entries(space).forEach(([key, value]) => set(`--space-${key}`, value));
  set('--section-pad', sectionPadding);
  set('--nav-h', nav.heightMobile);
  set('--nav-h-lg', nav.heightDesktop);
  Object.entries(radius).forEach(([key, value]) => set(`--r-${key}`, value));
  Object.entries(shadow).forEach(([key, value]) => set(`--shadow-${key}`, value));
  set('--d-fast', `${motion.duration.fast}s`);
  set('--d-base', `${motion.duration.base}s`);
  set('--d-slow', `${motion.duration.slow}s`);
  set('--ease', `cubic-bezier(${motion.ease.join(', ')})`);
}
