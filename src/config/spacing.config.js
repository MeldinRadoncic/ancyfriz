/**
 * Centralized Spacing Configuration
 *
 * All spacing (padding, margins, gaps) for the entire website is defined here.
 * This ensures consistent spacing across all devices and pages.
 *
 * Changes made here will automatically apply to the entire website.
 * No need to modify inline styles or individual CSS files.
 */

const spacingConfig = {
  // ==================== BASE SPACING SCALE ====================
  // All other spacing values are based on this scale
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '2.5rem', // 40px
  '3xl': '3rem',   // 48px
  '4xl': '4rem',   // 64px
  '5xl': '5rem',   // 80px

  // ==================== NAVBAR SPACING ====================
  navbar: {
    paddingMobile: '0.375rem',    // py-1.5 (6px)
    paddingTablet: '0.75rem',     // py-3 (12px)
    paddingDesktop: '1rem',       // py-4 (16px)
    marginBottom: '0rem',         // No margin, flush at top
  },

  // ==================== HERO SECTION SPACING ====================
  hero: {
    // Hero container padding
    paddingTopMobile: '1.5rem',    // py-6
    paddingTopSmall: '3rem',       // py-12
    paddingTopMedium: '5rem',      // py-20
    paddingTopLarge: '8rem',       // py-32

    paddingBottomMobile: '1.5rem',
    paddingBottomSmall: '3rem',
    paddingBottomMedium: '5rem',
    paddingBottomLarge: '8rem',

    // Hero content spacing (title, description, buttons)
    spacing: {
      mobile: '1rem',      // space-y-4
      small: '1.5rem',     // space-y-6
      medium: '2rem',      // space-y-8
      desktop: '2rem',
    },

    // Title spacing
    titleMarginBottom: {
      mobile: '0.5rem',    // mb-2
      small: '0.75rem',    // mb-3
      medium: '1rem',      // mb-4
    },

    // Divider spacing
    dividerMarginTop: {
      mobile: '0.25rem',
      small: '0.375rem',
      medium: '0.5rem',
    },
    dividerMarginBottom: {
      mobile: '0.5rem',
      small: '0.75rem',
      medium: '0.75rem',
    },

    // Button spacing
    buttonContainerGap: {
      mobile: '0.75rem',   // gap-3
      small: '1rem',       // gap-4
      medium: '1rem',
    },
    buttonPaddingX: {
      mobile: '1.5rem',    // px-6
      small: '2rem',       // px-8
      medium: '2rem',
    },
    buttonPaddingY: {
      mobile: '0.625rem',  // py-2.5
      small: '0.75rem',    // py-3
      medium: '0.75rem',
    },
    buttonMarginTop: {
      mobile: '0rem',      // pt-0
      small: '0.5rem',     // pt-2
      medium: '1rem',
    },
  },

  // ==================== SECTION SPACING ====================
  section: {
    paddingY: {
      mobile: '2rem',      // py-8
      small: '3rem',       // py-12
      medium: '4rem',      // py-16
      large: '6rem',       // py-24
      xl: '8rem',          // py-32
      '2xl': '10rem',      // py-40
    },
    paddingX: {
      mobile: '1rem',      // px-4
      small: '1.5rem',     // px-6
      medium: '3rem',      // px-12
      large: '4rem',       // px-16
      xl: '6rem',          // px-24
      '2xl': '8rem',       // px-32
    },
    marginBottom: {
      mobile: '2rem',
      small: '2rem',
      medium: '3rem',
      large: '4rem',
    },
  },

  // ==================== HEADING SPACING ====================
  heading: {
    marginBottom: {
      mobile: '1rem',
      small: '1.25rem',
      medium: '1.5rem',
      large: '2rem',
    },
    marginTop: {
      mobile: '0rem',
      small: '0rem',
      medium: '0.5rem',
      large: '1rem',
    },
  },

  // ==================== PARAGRAPH SPACING ====================
  paragraph: {
    marginBottom: {
      mobile: '1rem',
      small: '1.25rem',
      medium: '1.5rem',
      large: '1.5rem',
    },
    marginTop: {
      mobile: '0.5rem',
      small: '0.75rem',
      medium: '1rem',
      large: '1rem',
    },
  },

  // ==================== CARD SPACING ====================
  card: {
    padding: {
      mobile: '1.5rem',
      small: '2rem',
      medium: '2rem',
      large: '2rem',
    },
    marginBottom: {
      mobile: '1.5rem',
      small: '2rem',
      medium: '2rem',
      large: '2.5rem',
    },
    gap: {
      mobile: '1rem',
      small: '1.5rem',
      medium: '1.5rem',
      large: '2rem',
    },
  },

  // ==================== FOOTER SPACING ====================
  footer: {
    paddingY: {
      mobile: '2rem',
      small: '3rem',
      medium: '4rem',
      large: '4rem',
    },
    gapY: {
      mobile: '1.5rem',
      small: '2rem',
      medium: '3rem',
      large: '3rem',
    },
    gapX: {
      mobile: '1rem',
      small: '1.5rem',
      medium: '3rem',
      large: '3rem',
    },
  },

  // ==================== ELEMENT SPACING ====================
  element: {
    // Gap between grid items
    gridGap: {
      mobile: '1rem',
      small: '1.5rem',
      medium: '2rem',
      large: '3rem',
    },
    // Gap between flex items
    flexGap: {
      mobile: '0.75rem',
      small: '1rem',
      medium: '1.5rem',
      large: '2rem',
    },
  },

  // ==================== MOBILE-ONLY ADJUSTMENTS ====================
  mobile: {
    horizontalPadding: '1rem',      // px-4
    verticalPadding: '0.5rem',      // py-2
    sectionGap: '0.75rem',          // Tight spacing on mobile
  },

  // ==================== TABLET ADJUSTMENTS ====================
  tablet: {
    horizontalPadding: '1.5rem',    // px-6
    verticalPadding: '1rem',        // py-4
    sectionGap: '1rem',
  },

  // ==================== DESKTOP ADJUSTMENTS ====================
  desktop: {
    horizontalPadding: '2rem',      // px-8
    verticalPadding: '1.5rem',      // py-6
    sectionGap: '1.5rem',
  },
};

export default spacingConfig;
