# 🎯 Typography Quick Reference Card

## 🚀 Most Common Changes

### Change 1: Make H1 bigger on desktop
```css
/* In: src/styles/typography.css */
/* Find @media (min-width: 1024px) section */

@media (min-width: 1024px) {
  :root {
    --h1-size: 4.5rem;  /* ← Change this */
  }
}
```

### Change 2: Make paragraph text larger
```css
/* In: src/styles/typography.css */
/* Find @media (min-width: 1024px) section */

@media (min-width: 1024px) {
  :root {
    --paragraph-size: 1.3rem;  /* ← Change this */
  }
}
```

### Change 3: Make button text bold
```css
/* In: src/styles/typography.css */
/* In :root section */

:root {
  --button-font-weight: 700;  /* ← Change this (already 700) */
}
```

### Change 4: Change link color/style
```css
/* In: src/styles/typography.css */

:root {
  --link-font-weight: 600;  /* Make bold */
}
```

---

## 📊 Typography Sizes (Quick Reference)

### Headings
```
H1:  2.5rem (mobile) → 3.5rem (tablet) → 4rem (desktop)
H2:  2rem   (mobile) → 2.5rem (tablet) → 2.8rem (desktop)
H3:  1.5rem (mobile) → 2rem (tablet)   → 2.2rem (desktop)
H4:  1.25rem (mobile) → 1.5rem (tablet) → 1.8rem (desktop)
H5:  1.125rem (mobile) → 1.25rem (tablet) → 1.5rem (desktop)
H6:  1rem (mobile) → 1.125rem (tablet) → 1.25rem (desktop)
```

### Body Text
```
Body:      1rem (mobile) → 1.125rem (tablet) → 1.1rem (desktop)
Paragraph: 1rem (mobile) → 1.125rem (tablet) → 1.2rem (desktop)
Small:     0.875rem (all screens)
Smaller:   0.75rem (all screens)
Button:    1.125rem (all screens)
Link:      1rem (all screens)
```

---

## 🔧 CSS Variables (Most Used)

```css
/* Sizes */
--h1-size, --h2-size, --h3-size, --h4-size, --h5-size, --h6-size
--body-size, --paragraph-size, --button-text-size, --link-text-size

/* Families */
--font-display (Cormorant Garamond - headings)
--font-sans (DM Sans - body)
--font-accent (Poppins - buttons)

/* Weights */
--font-weight-normal (400)
--font-weight-semibold (600)
--font-weight-bold (700)

/* Line Heights */
--line-height-tight (1.2 - headings)
--line-height-normal (1.5 - buttons)
--line-height-relaxed (1.6 - body)
--line-height-loose (1.8 - paragraphs)
```

---

## 📱 Responsive Breakpoints

```
Mobile:   < 640px     (default sizes in :root)
Tablet:   640px+      (@media (min-width: 640px))
Desktop:  1024px+     (@media (min-width: 1024px))
```

---

## ✅ Elements Already Styled

| Element | File | Status |
|---------|------|--------|
| `<h1>` to `<h6>` | typography.css | ✅ Styled |
| `<p>` | typography.css | ✅ Styled |
| `<a>` | typography.css | ✅ Styled |
| `<button>` | typography.css | ✅ Styled |
| `.paragraph` | typography.css | ✅ Styled |
| `.btn-primary` | typography.css | ✅ Styled |
| `.btn-secondary` | typography.css | ✅ Styled |
| `MainTitle` | Uses typography.css | ✅ Styled |
| `SecondaryTitle` | Uses typography.css | ✅ Styled |
| `ThirdTitle` | Uses typography.css | ✅ Styled |

---

## 🎨 Font Families

```
Display (Headings):  Cormorant Garamond, serif
Sans (Body):         DM Sans, sans-serif
Accent (Buttons):    Poppins, sans-serif
```

---

## 💡 Pro Tips

### Tip 1: Change sizes in breakpoints
```css
/* Mobile (small text) */
:root {
  --h1-size: 2.5rem;
}

/* Tablet (bigger text) */
@media (min-width: 640px) {
  :root {
    --h1-size: 3.5rem;
  }
}

/* Desktop (biggest text) */
@media (min-width: 1024px) {
  :root {
    --h1-size: 4rem;
  }
}
```

### Tip 2: Use responsive utilities
```jsx
<h1 className="text-responsive-h1">Title</h1>
<p className="text-responsive-paragraph">Content</p>
```

### Tip 3: Check in DevTools
Right-click → Inspect → Look for `--variable-name` in Styles tab

### Tip 4: Test all breakpoints
Use Chrome DevTools responsive mode (Ctrl+Shift+M)

---

## 🚨 Common Mistakes to Avoid

❌ **DON'T**: Hardcode sizes in components
```jsx
<h1 style={{ fontSize: '48px' }}>Title</h1>  // ❌ Bad
```

✅ **DO**: Use semantic HTML
```jsx
<h1>Title</h1>  // ✅ Good - uses typography system
```

❌ **DON'T**: Define typography in multiple places
```css
h1 { font-size: 48px; }  // ❌ Bad - duplicate
```

✅ **DO**: Change in one place (typography.css)
```css
--h1-size: 48px;  // ✅ Good - single source
```

---

## 📂 File Locations

| What | Where |
|------|-------|
| Configuration | `src/config/typography.config.js` |
| CSS Variables | `src/styles/typography.css` ← **EDIT THIS** |
| Full Guide | `TYPOGRAPHY_GUIDE.md` |
| System Overview | `TYPOGRAPHY_SYSTEM_SUMMARY.md` |
| Implementation Status | `TYPOGRAPHY_IMPLEMENTATION_CHECKLIST.md` |

---

## 🎯 5-Second Summary

1. **All typography is in one file**: `src/styles/typography.css`
2. **Change a CSS variable**: `--h1-size: 4.5rem;`
3. **Save the file**: Ctrl+S
4. **Refresh browser**: Entire site updates!
5. **That's it!** 🎉

---

## ❓ Quick FAQ

**Q: Where do I change heading sizes?**
A: `src/styles/typography.css` - look for `--h1-size`, `--h2-size`, etc.

**Q: How do I change paragraph size on mobile only?**
A: Edit `--paragraph-size` in `:root` section (before @media queries)

**Q: How do I change paragraph size on desktop only?**
A: Edit `--paragraph-size` in `@media (min-width: 1024px)` section

**Q: Can I change font families?**
A: Yes! Edit `--font-display`, `--font-sans`, or `--font-accent` in `:root`

**Q: How many places do I edit to change all H1s?**
A: Just ONE! Edit `--h1-size` and it affects the entire website.

**Q: What if a change doesn't work?**
A: Check that you edited `src/styles/typography.css` and saved the file.

---

## 🚀 Get Started Now

1. Open: `src/styles/typography.css`
2. Find: `--h1-size: 2.5rem;` (around line 15)
3. Change to: `--h1-size: 2.8rem;`
4. Save: Ctrl+S
5. Refresh browser
6. See H1 size change across entire website! ✨

---

**Everything is centralized. One file. Easy changes. Global impact.** 💪
