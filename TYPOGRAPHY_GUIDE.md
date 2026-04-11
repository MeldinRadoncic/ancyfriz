# 📝 Centralized Typography System Guide

## Overview

This document explains how to use the **centralized typography configuration system** for the Ancy Friz website.

All typography (headings, paragraphs, links, buttons, etc.) is now controlled from **ONE SINGLE FILE**, making it easy to maintain consistency and make global changes.

---

## 📁 File Structure

### Configuration Files (Read these to understand the system):

1. **`src/config/typography.config.js`** - Main typography configuration
   - Defines all font families, sizes, weights, line heights
   - Organized by type (headings, body text, buttons, links)
   - JavaScript object structure for easy importing

2. **`src/styles/typography.css`** - CSS variables and styles
   - Converts config.js into CSS variables
   - Defines all heading and text styles
   - Responsive breakpoints for mobile, tablet, desktop
   - Ready to use in components

3. **`TYPOGRAPHY_GUIDE.md`** - This file
   - Instructions for using the system
   - Examples and common changes

---

## 🎨 How Typography is Organized

### Typography Types:

1. **Headings (H1-H6)**
   - Font: Cormorant Garamond (luxury serif)
   - Sizes: Responsive (mobile → tablet → desktop)
   - Used for: Page titles, section headers

2. **Body Text**
   - Font: DM Sans (modern sans-serif)
   - Sizes: Responsive across breakpoints
   - Used for: Main content, paragraphs

3. **Button Text**
   - Font: Poppins (clean, contemporary)
   - Size: Large and prominent
   - Used for: CTA buttons, action buttons

4. **Link Text**
   - Font: DM Sans
   - Weight: Normal or Semibold
   - Used for: Navigation links, text links

5. **Accent Text**
   - Font: Cormorant Garamond or Poppins
   - Used for: Special emphasis, highlights

---

## 🔧 How to Make Changes

### Method 1: CSS Variables (Recommended for Quick Changes)

Edit `/src/styles/typography.css` to change any CSS variable:

#### Example 1: Change paragraph size on large screens
```css
/* In: /src/styles/typography.css */
/* In the @media (min-width: 1024px) section: */

:root {
  --paragraph-size: 1.3rem;  /* Changed from 1.2rem to 1.3rem */
}
```
✅ **Effect**: All paragraphs on desktop will automatically become larger

---

#### Example 2: Change heading size on mobile
```css
/* In: /src/styles/typography.css */
/* In the :root section: */

:root {
  --h1-size: 2rem;  /* Changed from 2.5rem to 2rem */
}
```
✅ **Effect**: All H1 headings on mobile will become smaller

---

#### Example 3: Change link size on all screens
```css
/* In: /src/styles/typography.css */

:root {
  --link-text-size: 1.1rem;  /* Changed from 1rem */
}
```
✅ **Effect**: All links across the entire website become larger

---

#### Example 4: Change button text weight
```css
/* In: /src/styles/typography.css */

:root {
  --button-font-weight: 600;  /* Changed from 700 to 600 */
}
```
✅ **Effect**: All button text becomes slightly lighter

---

### Method 2: JavaScript Config (For Programmatic Access)

Import the config in your components if needed:

```jsx
import TYPOGRAPHY_CONFIG from '../config/typography.config.js';

export default function MyComponent() {
  const h1Size = TYPOGRAPHY_CONFIG.FONT_SIZES.h1_desktop;
  const heading = TYPOGRAPHY_CONFIG.HEADINGS.h1;
  
  return <h1>{content}</h1>;
}
```

---

## 📋 Common Changes Explained

### Change 1: Make all text larger on desktop

```css
/* /src/styles/typography.css */

@media (min-width: 1024px) {
  :root {
    --h1-size: 4.5rem;          /* was 4rem */
    --h2-size: 3rem;            /* was 2.8rem */
    --body-size: 1.2rem;        /* was 1.1rem */
    --paragraph-size: 1.3rem;   /* was 1.2rem */
  }
}
```
✅ All text scales up proportionally on desktop

---

### Change 2: Make mobile text smaller for better fit

```css
/* /src/styles/typography.css */

:root {
  --h1-size: 2rem;           /* was 2.5rem */
  --h2-size: 1.5rem;         /* was 2rem */
  --paragraph-size: 0.95rem; /* was 1rem */
}
```
✅ All text becomes more compact on mobile devices

---

### Change 3: Change link style to bold

```css
/* /src/styles/typography.css */

:root {
  --link-font-weight: 600;  /* was 400 (normal) */
}
```
✅ All links become bolder throughout the site

---

### Change 4: Change button font to display font

```css
/* /src/styles/typography.css */

:root {
  --button-font-family: var(--font-display);  /* was var(--font-accent) */
}
```
✅ All buttons now use the luxury serif font

---

## 🔍 Where Typography is Used

### H1 Tags
- Page main titles
- Hero section headings
- Used in: MainTitle component

### H2 Tags
- Section titles
- Used in: SecondaryTitle component, section headers

### H3 Tags
- Subsection titles
- Used in: ThirdTitle component, card titles

### Paragraphs
- Body content
- Main text blocks
- Used in: `.paragraph` class

### Links
- Navigation links (Navbar, Footer)
- Text links within content
- Used in: `<a>` tags globally

### Button Text
- CTA buttons
- Action buttons
- Used in: `.btn-primary`, `.btn-secondary`, `.btn-tertiary`

---

## 📱 Responsive Breakpoints

The system uses three main breakpoints:

```
Mobile (default):    < 640px
Tablet:             640px - 1023px  
Desktop:            ≥ 1024px
```

Each breakpoint can have different typography sizes:

```css
/* Mobile (default) */
:root {
  --h1-size: 2.5rem;
  --paragraph-size: 1rem;
}

/* Tablet */
@media (min-width: 640px) {
  :root {
    --h1-size: 3.5rem;
    --paragraph-size: 1.125rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  :root {
    --h1-size: 4rem;
    --paragraph-size: 1.2rem;
  }
}
```

---

## ✅ Typography Checklist

Use this checklist when adding new text elements:

- [ ] Use `<h1>` - `<h6>` for headings (not styled divs)
- [ ] Use `<p>` tags or `.paragraph` class for body text
- [ ] Use `<a>` tags for links (not buttons styled as links)
- [ ] Use `.btn-primary`, `.btn-secondary` for buttons
- [ ] Check responsive appearance on mobile, tablet, desktop
- [ ] Verify text is readable with good contrast
- [ ] Ensure spacing follows the design system
- [ ] Test that changes only affect intended elements

---

## 🎯 Best Practices

### DO ✅

1. **Use semantic HTML**
   ```jsx
   <h1>Main Title</h1>     // ✅ Good
   <h2>Section Title</h2>  // ✅ Good
   <p>Content</p>          // ✅ Good
   ```

2. **Use CSS variables for consistency**
   ```css
   font-size: var(--h1-size);  // ✅ References typography system
   ```

3. **Make changes in typography.css**
   ```css
   /* ✅ Change here affects entire site */
   --h1-size: 4rem;
   ```

4. **Test responsive designs**
   - Check mobile (320px, 375px)
   - Check tablet (640px, 768px)
   - Check desktop (1024px, 1440px)

### DON'T ❌

1. **Don't hardcode font sizes in components**
   ```jsx
   <h1 style={{ fontSize: '48px' }}>Title</h1>  // ❌ Bad
   ```

2. **Don't define typography in multiple places**
   ```css
   h1 { font-size: 48px; }  // ❌ Duplicate definition
   ```

3. **Don't forget responsive design**
   ```css
   h1 { font-size: 48px; }  // ❌ Same on mobile & desktop
   ```

4. **Don't override with inline styles**
   ```jsx
   <p style={{ fontSize: '20px' }}>Text</p>  // ❌ Breaks consistency
   ```

---

## 🚀 Adding New Typography Styles

If you need a new text style, follow these steps:

### Step 1: Add to typography.css

```css
/* /src/styles/typography.css */

:root {
  --custom-text-size: 1rem;
  --custom-font-family: var(--font-sans);
  --custom-font-weight: var(--font-weight-medium);
  --custom-line-height: var(--line-height-normal);
}
```

### Step 2: Create a CSS class

```css
.text-custom {
  font-family: var(--custom-font-family);
  font-size: var(--custom-text-size);
  font-weight: var(--custom-font-weight);
  line-height: var(--custom-line-height);
}
```

### Step 3: Use in components

```jsx
<p className="text-custom">My custom text</p>
```

### Step 4: Add responsive version if needed

```css
@media (min-width: 1024px) {
  :root {
    --custom-text-size: 1.2rem;
  }
}
```

---

## 📊 Typography Quick Reference

| Element | Font | Mobile | Tablet | Desktop | Weight |
|---------|------|--------|--------|---------|--------|
| H1 | Cormorant | 2.5rem | 3.5rem | 4rem | Bold |
| H2 | Cormorant | 2rem | 2.5rem | 2.8rem | Semibold |
| H3 | Cormorant | 1.5rem | 2rem | 2.2rem | Semibold |
| H4 | Cormorant | 1.25rem | 1.5rem | 1.8rem | Semibold |
| Body | DM Sans | 1rem | 1.125rem | 1.1rem | Normal |
| Paragraph | DM Sans | 1rem | 1.125rem | 1.2rem | Normal |
| Button | Poppins | - | - | 1.125rem | Bold |
| Link | DM Sans | 1rem | 1rem | 1rem | Normal |

---

## 🔗 File Dependencies

```
Typography System Structure:

src/config/typography.config.js
    ↓
    Defines all typography configuration
    ↓
src/styles/typography.css
    ↓
    Converts config to CSS variables
    ↓
src/App.css
    ↓
    Imports typography.css
    ↓
All Components
    ↓
    Use CSS variables and classes
```

---

## 💡 Tips & Tricks

### Tip 1: Preview changes quickly
Edit a CSS variable and save - the page will hot-reload with your changes!

### Tip 2: Use Chrome DevTools
- Right-click → Inspect
- Check Styles tab to see which variable is applied
- Edit in DevTools to preview before making permanent changes

### Tip 3: Test all breakpoints
Use Chrome DevTools responsive mode (Ctrl+Shift+M) to test:
- Mobile: 375px
- Tablet: 768px
- Desktop: 1440px

### Tip 4: Document your custom styles
If you add custom typography styles, document them in this file!

---

## ❓ FAQ

**Q: Can I override typography in a specific component?**
A: Yes, but sparingly. Use Tailwind utility classes or local CSS modules for component-specific overrides. Always reference the CSS variables!

**Q: What if I need different typography for a specific page?**
A: Create a CSS variable override in a page-specific CSS module that extends the base variables.

**Q: How do I make typography changes responsive?**
A: Define the variable in `:root` for mobile, then override in `@media` queries for larger screens.

**Q: Can I add new font families?**
A: Yes! Add them to the `FONTS` object in `typography.config.js`, then define corresponding CSS variables in `typography.css`.

---

## 📞 Support

If you need to:
- **Change a global font size** → Edit `typography.css`
- **Add a new text style** → Update both `typography.config.js` and `typography.css`
- **Test responsive design** → Use Chrome DevTools responsive mode
- **Check current usage** → Search for CSS class names in components

---

**Last Updated**: April 11, 2026
**Version**: 1.0 - Initial Centralized System
**Status**: ✅ Active & Maintained
