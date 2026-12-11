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
  glass: 'rgba(255, 255, 255, 0.92)', // frosted info card on photos
  scrim: 'rgba(15, 17, 23, 0.4)', // backdrop behind the drawer
  ringEmerald: 'rgba(45, 90, 61, 0.15)', // status dot halo
  goldLine: 'rgba(212, 175, 55, 0.35)', // thin gold rule
  lightLine: 'rgba(245, 245, 245, 0.4)', // outline on dark backgrounds
  overlay: 'rgba(15, 17, 23, 0.94)', // full-screen photo zoom window
  danger: '#A4262C', // form error text on light backgrounds (7:1 on white)
};

export const fonts = {
  display: "'Cormorant Garamond', Georgia, serif",
  body: "'DM Sans', system-ui, sans-serif",
};

// Fluid sizes. The smallest value is 1rem (16px), so text never drops below 16px.
export const fontSize = {
  body: 'clamp(1rem, 0.95rem + 0.25vw, 1.125rem)',
  lead: 'clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)',
  eyebrow: 'clamp(1rem, 0.98rem + 0.15vw, 1.0625rem)', // never below 16px
  h3: 'clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)',
  h2: 'clamp(2.25rem, 1.5rem + 2.6vw, 4rem)',
  h1: 'clamp(2.5rem, 1.5rem + 3vw, 5rem)',
  navLink: 'clamp(1rem, 0.95rem + 0.3vw, 1.1875rem)',
  drawerLink: 'clamp(1.75rem, 1.5rem + 1vw, 2.25rem)',
  min: '1rem', // smallest text on any screen (16px)
  icon: '1.5rem',
  bodyLg: 'clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem)', // body text, lg and up
  leadLg: 'clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem)', // lead text, lg and up
  quote: 'clamp(1.25rem, 1.05rem + 0.6vw, 1.5rem)', // testimonial quote
  pullquote: 'clamp(1.5rem, 1.2rem + 1.2vw, 2.5rem)', // founder quote
  quoteMark: 'clamp(4rem, 3rem + 3vw, 6rem)',
  titleSm: 'clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)',
  stat: 'clamp(1.5rem, 1.2rem + 1vw, 2.25rem)',
  brand: 'clamp(1.75rem, 1.5rem + 0.8vw, 2.25rem)',
};

export const fontWeight = {
  medium: '500',
  semibold: '600',
  bold: '700',
};

export const tracking = {
  tight: '-0.015em',
  snug: '-0.01em',
  subtle: '0.01em',
  label: '0.14em',
  eyebrow: '0.18em',
};

export const lineHeight = {
  tight: '1.02',
  heading: '1.12',
  body: '1.65',
  title: '1.1',
  snug: '1.2',
  compact: '1.35',
  quote: '1.3',
  quoteLoose: '1.4',
  quoteMark: '0.6',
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
  hairline: '2px',
  xs: '4px',
};

// Fluid spacing used by cards and section heads
export const fluidSpace = {
  card: 'clamp(1.5rem, 2rem + 0.8vw, 2rem)',
  block: 'clamp(1.5rem, 2rem + 1vw, 2.5rem)',
  sectionHead: 'clamp(2rem, 3rem + 2vw, 4rem)',
  footerTop: 'clamp(3.5rem, 2.5rem + 3vw, 6rem)',
};

export const button = {
  padY: '0.9375rem',
  padX: '1.75rem',
};

export const sectionPadding = 'clamp(4.5rem, 3rem + 6vw, 9rem)';

export const nav = {
  heightMobile: '4.5rem',
  heightDesktop: '5.5rem',
};

export const size = {
  touch: '44px',
  control: '52px',
  controlLg: '56px',
  iconBox: '48px',
  dot: '10px',
  dotSm: '8px',
  rule: '28px',
  logo: '72px',
  logoLg: '96px',
  chip: '280px',
  chipOffset: '300px',
  narrow: '340px',
  frame: '460px',
  frameLg: '540px',
  founder: '420px',
  productSm: '340px',
  productMd: '360px',
  productLg: '380px',
  galleryRow: 'clamp(230px, 20vw, 300px)',
  stepLine: '28px',
  drawer: '420px',
  drawerInset: '88vw',
};

export const layout = {
  container: '1320px',
  text: '640px',
  measure: '56ch',
  heroCols: '1.05fr 0.95fr',
  servicesCols: '5fr 7fr',
  founderCols: '0.9fr 1.1fr',
  hoursCols: 'minmax(7.5rem, auto) auto',
  navGap: 'clamp(1.25rem, 1rem + 1.2vw, 2.75rem)',
  locationCols: '1fr 1fr',
};

export const ratio = {
  portrait: '4 / 5',
  landscape: '4 / 3',
  square: '1 / 1',
  founder: '511 / 650',
  map: '4 / 3',
};

export const zIndex = {
  raised: '2',
  backdrop: '55',
  drawer: '58',
  nav: '60',
  lightbox: '70',
};

export const blur = {
  glass: '10px',
};

export const opacity = {
  disabled: '0.4',
};

export const border = {
  width: '1px',
};

export const focus = {
  width: '2px',
  offset: '3px',
};

export const underline = {
  offset: '4px',
  offsetLg: '6px',
};

export const gradient = {
  soft: 'linear-gradient(180deg, #F7F4EE, #FFFFFF)',
};

export const radius = {
  sm: '6px',
  md: '14px',
  lg: '24px',
  arch: '240px', // top corners of the arch-shaped photo frames
  pill: '999px',
  circle: '50%',
};

export const shadow = {
  soft: '0 1px 2px rgba(15, 17, 23, 0.05), 0 10px 30px rgba(15, 17, 23, 0.07)',
  elevated: '0 2px 6px rgba(15, 17, 23, 0.08), 0 28px 60px rgba(15, 17, 23, 0.16)',
  nav: '0 1px 0 rgba(15, 17, 23, 0.06), 0 10px 30px rgba(15, 17, 23, 0.08)',
  ring: '0 0 0 6px rgba(45, 90, 61, 0.15)',
};

export const motion = {
  duration: {
    fast: 0.25,
    base: 0.5,
    slow: 0.9,
  },
  marquee: '38s',
  revealOffset: 24, // px a block travels up when it reveals
  revealMargin: '-60px', // viewport margin before a reveal starts
  stagger: 0.12, // seconds between items that reveal one after another
  distance: {
    nudge: '4px',
    lift: '-2px',
    liftSm: '-4px',
    liftCard: '-6px',
  },
  scale: {
    zoom: '1.04',
    zoomCard: '1.05',
    zoomArch: '1.08',
    press: '0.985',
  },
  ease: [0.16, 1, 0.3, 1],
};

// Writes every token to CSS custom properties on <html>. camelCase keys become
// kebab-case names, e.g. controlLg -> --size-control-lg.
const kebab = (key) => key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

export function applyTokens() {
  if (typeof document === 'undefined') return;
  const root = document.documentElement.style;
  const set = (name, value) => root.setProperty(name, value);
  const group = (prefix, object) =>
    Object.entries(object).forEach(([key, value]) => set(`--${prefix}-${kebab(key)}`, value));

  group('c', colors);
  set('--f-display', fonts.display);
  set('--f-body', fonts.body);
  group('fs', fontSize);
  group('fw', fontWeight);
  group('tracking', tracking);
  group('lh', lineHeight);
  group('space', space);
  group('space-fluid', fluidSpace);
  group('btn', button);
  set('--section-pad', sectionPadding);
  set('--nav-h', nav.heightMobile);
  set('--nav-h-lg', nav.heightDesktop);
  group('size', size);
  group('layout', layout);
  group('ratio', ratio);
  group('z', zIndex);
  group('blur', blur);
  group('opacity', opacity);
  group('focus', focus);
  group('underline', underline);
  group('gradient', gradient);
  group('border', border);
  group('r', radius);
  group('shadow', shadow);
  set('--d-fast', `${motion.duration.fast}s`);
  set('--d-base', `${motion.duration.base}s`);
  set('--d-slow', `${motion.duration.slow}s`);
  set('--ease', `cubic-bezier(${motion.ease.join(', ')})`);
  set('--motion-marquee', motion.marquee);
  group('motion', motion.distance);
  group('motion', motion.scale);
}
