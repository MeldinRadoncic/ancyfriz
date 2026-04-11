/**
 * Global Typography Configuration
 *
 * This is the SINGLE SOURCE OF TRUTH for all typography across the entire project.
 *
 * All typography definitions (headings, paragraphs, links, buttons, etc.) are
 * centralized here to ensure consistency and make global changes easy.
 *
 * Usage:
 * - In Tailwind: Import and apply classes
 * - In CSS: Reference via CSS variables
 * - In Components: Use Tailwind classes or CSS variables
 */

// Font Families
export const FONTS = {
  display: "'Cormorant Garamond', serif",      // Luxury headings
  sans: "'DM Sans', sans-serif",                // Body text
  accent: "'Poppins', sans-serif",              // Buttons & accents
};

// Typography Scale - Base sizes (mobile first)
// Tailwind Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
export const FONT_SIZES = {
  // Heading Sizes - Mobile (default, < 640px)
  h1_mobile: '2.5rem',    // 40px
  h2_mobile: '2rem',      // 32px
  h3_mobile: '1.5rem',    // 24px
  h4_mobile: '1.25rem',   // 20px
  h5_mobile: '1.125rem',  // 18px
  h6_mobile: '1rem',      // 16px

  // Heading Sizes - Small (sm: 640px+)
  h1_sm: '3rem',          // 48px
  h2_sm: '2.25rem',       // 36px
  h3_sm: '1.875rem',      // 30px
  h4_sm: '1.375rem',      // 22px
  h5_sm: '1.125rem',      // 18px
  h6_sm: '1rem',          // 16px

  // Heading Sizes - Medium (md: 768px+)
  h1_md: '3.5rem',        // 56px
  h2_md: '2.5rem',        // 40px
  h3_md: '2rem',          // 32px
  h4_md: '1.5rem',        // 24px
  h5_md: '1.25rem',       // 20px
  h6_md: '1.125rem',      // 18px

  // Heading Sizes - Large (lg: 1024px+)
  h1_lg: '4rem',          // 64px
  h2_lg: '2.8rem',        // 45px
  h3_lg: '2.2rem',        // 35px
  h4_lg: '1.8rem',        // 29px
  h5_lg: '1.5rem',        // 24px
  h6_lg: '1.25rem',       // 20px

  // Heading Sizes - Extra Large (xl: 1280px+)
  h1_xl: '4.5rem',        // 72px
  h2_xl: '3rem',          // 48px
  h3_xl: '2.5rem',        // 40px
  h4_xl: '2rem',          // 32px
  h5_xl: '1.75rem',       // 28px
  h6_xl: '1.5rem',        // 24px

  // Heading Sizes - 2X Large (2xl: 1536px+)
  h1_2xl: '5rem',         // 80px
  h2_2xl: '3.5rem',       // 56px
  h3_2xl: '2.75rem',      // 44px
  h4_2xl: '2.25rem',      // 36px
  h5_2xl: '1.875rem',     // 30px
  h6_2xl: '1.625rem',     // 26px

  // Body Text Sizes - Mobile
  body_mobile: '1rem',        // 16px
  paragraph_mobile: '1rem',   // 16px

  // Body Text Sizes - Small (sm: 640px+)
  body_sm: '1.0625rem',       // 17px
  paragraph_sm: '1.0625rem',  // 17px

  // Body Text Sizes - Medium (md: 768px+)
  body_md: '1.125rem',        // 18px
  paragraph_md: '1.125rem',   // 18px

  // Body Text Sizes - Large (lg: 1024px+)
  body_lg: '1.1rem',          // 18px
  paragraph_lg: '1.2rem',     // 19px

  // Body Text Sizes - Extra Large (xl: 1280px+)
  body_xl: '1.125rem',        // 18px
  paragraph_xl: '1.25rem',    // 20px

  // Body Text Sizes - 2X Large (2xl: 1536px+)
  body_2xl: '1.1875rem',      // 19px
  paragraph_2xl: '1.3rem',    // 21px

  // Small Text (consistent across all breakpoints)
  small: '0.875rem',        // 14px
  smaller: '0.75rem',       // 12px

  // Button Text
  button: '1.125rem',       // 18px
  button_sm: '1rem',        // 16px

  // Link Text
  link: '1rem',             // 16px (inherits from parent)
};

// Font Weights
export const FONT_WEIGHTS = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
};

// Line Heights
export const LINE_HEIGHTS = {
  tight: 1.2,      // For headings
  normal: 1.5,     // For buttons
  relaxed: 1.6,    // For body text
  loose: 1.8,      // For paragraphs
  extra: 2,        // For multi-line text
};

// Letter Spacing
export const LETTER_SPACING = {
  tight: '-0.5px',
  normal: '0px',
  wide: '0.5px',
  wider: '1px',
  widest: '2px',
};

// Heading Typography Configuration
export const HEADINGS = {
  h1: {
    fontFamily: FONTS.display,
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.tight,
    lineHeight: LINE_HEIGHTS.tight,
    mobile: {
      fontSize: FONT_SIZES.h1_mobile,
    },
    tablet: {
      fontSize: FONT_SIZES.h1_tablet,
    },
    desktop: {
      fontSize: FONT_SIZES.h1_desktop,
    },
  },
  h2: {
    fontFamily: FONTS.display,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.tight,
    lineHeight: LINE_HEIGHTS.tight,
    mobile: {
      fontSize: FONT_SIZES.h2_mobile,
    },
    tablet: {
      fontSize: FONT_SIZES.h2_tablet,
    },
    desktop: {
      fontSize: FONT_SIZES.h2_desktop,
    },
  },
  h3: {
    fontFamily: FONTS.display,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.tight,
    lineHeight: LINE_HEIGHTS.tight,
    mobile: {
      fontSize: FONT_SIZES.h3_mobile,
    },
    tablet: {
      fontSize: FONT_SIZES.h3_tablet,
    },
    desktop: {
      fontSize: FONT_SIZES.h3_desktop,
    },
  },
  h4: {
    fontFamily: FONTS.display,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.normal,
    lineHeight: LINE_HEIGHTS.tight,
    mobile: {
      fontSize: FONT_SIZES.h4_mobile,
    },
    tablet: {
      fontSize: FONT_SIZES.h4_tablet,
    },
    desktop: {
      fontSize: FONT_SIZES.h4_desktop,
    },
  },
  h5: {
    fontFamily: FONTS.display,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.normal,
    lineHeight: LINE_HEIGHTS.normal,
    mobile: {
      fontSize: FONT_SIZES.h5_mobile,
    },
    tablet: {
      fontSize: FONT_SIZES.h5_tablet,
    },
    desktop: {
      fontSize: FONT_SIZES.h5_desktop,
    },
  },
  h6: {
    fontFamily: FONTS.display,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.normal,
    lineHeight: LINE_HEIGHTS.normal,
    mobile: {
      fontSize: FONT_SIZES.h6_mobile,
    },
    tablet: {
      fontSize: FONT_SIZES.h6_tablet,
    },
    desktop: {
      fontSize: FONT_SIZES.h6_desktop,
    },
  },
};

// Body Text Configuration
export const BODY_TEXT = {
  body: {
    fontFamily: FONTS.sans,
    fontWeight: FONT_WEIGHTS.normal,
    lineHeight: LINE_HEIGHTS.relaxed,
    mobile: {
      fontSize: FONT_SIZES.body_mobile,
    },
    tablet: {
      fontSize: FONT_SIZES.body_tablet,
    },
    desktop: {
      fontSize: FONT_SIZES.body_desktop,
    },
  },
  paragraph: {
    fontFamily: FONTS.sans,
    fontWeight: FONT_WEIGHTS.normal,
    lineHeight: LINE_HEIGHTS.loose,
    mobile: {
      fontSize: FONT_SIZES.paragraph_mobile,
    },
    tablet: {
      fontSize: FONT_SIZES.paragraph_tablet,
    },
    desktop: {
      fontSize: FONT_SIZES.paragraph_desktop,
    },
  },
  small: {
    fontFamily: FONTS.sans,
    fontWeight: FONT_WEIGHTS.normal,
    lineHeight: LINE_HEIGHTS.normal,
    fontSize: FONT_SIZES.small,
  },
  smaller: {
    fontFamily: FONTS.sans,
    fontWeight: FONT_WEIGHTS.normal,
    lineHeight: LINE_HEIGHTS.tight,
    fontSize: FONT_SIZES.smaller,
  },
};

// Button Typography Configuration
export const BUTTON_TEXT = {
  primary: {
    fontFamily: FONTS.accent,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: LINE_HEIGHTS.normal,
    fontSize: FONT_SIZES.button,
    letterSpacing: LETTER_SPACING.normal,
  },
  secondary: {
    fontFamily: FONTS.accent,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: LINE_HEIGHTS.normal,
    fontSize: FONT_SIZES.button,
    letterSpacing: LETTER_SPACING.normal,
  },
  small: {
    fontFamily: FONTS.accent,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: LINE_HEIGHTS.normal,
    fontSize: FONT_SIZES.button_sm,
    letterSpacing: LETTER_SPACING.normal,
  },
};

// Link Typography Configuration
export const LINK_TEXT = {
  default: {
    fontFamily: FONTS.sans,
    fontWeight: FONT_WEIGHTS.normal,
    lineHeight: LINE_HEIGHTS.normal,
    fontSize: FONT_SIZES.link,
    textDecoration: 'none',
  },
  bold: {
    fontFamily: FONTS.sans,
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: LINE_HEIGHTS.normal,
    fontSize: FONT_SIZES.link,
    textDecoration: 'none',
  },
  accent: {
    fontFamily: FONTS.accent,
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: LINE_HEIGHTS.normal,
    fontSize: FONT_SIZES.link,
    textDecoration: 'none',
  },
};

// Export all configurations as a single object
export const TYPOGRAPHY_CONFIG = {
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  LINE_HEIGHTS,
  LETTER_SPACING,
  HEADINGS,
  BODY_TEXT,
  BUTTON_TEXT,
  LINK_TEXT,
};

export default TYPOGRAPHY_CONFIG;
