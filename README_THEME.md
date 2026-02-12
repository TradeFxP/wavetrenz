# Theme Configuration Guide

## Color Scheme

### Primary Colors
- **Primary**: `#1b2159` - Used for all headings, titles, and important text
- **Secondary**: `#cb1337` - Used for icons, buttons, and accent elements

### Background Colors
- **White**: `#ffffff` - Main background color
- **Light Accent**: `rgba(239, 13, 51, 0.15)` - Light red background for sections
- **Overlay**: `rgba(27, 33, 89, 0.05)` - Light blue overlay

### Text Colors
- **Black**: `#000000` - Default text color
- **White**: `#ffffff` - Text on colored backgrounds

## Font Family
- **Heading**: Poppins (from Google Fonts)
- **Body**: Inter (from Google Fonts)

## How to Change Theme Colors

### Method 1: Update Tailwind Config
Edit `/tailwind.config.js` and change the color values in the `extend.colors` section.

### Method 2: Update Theme File
Edit `/src/theme/colors.js` to change colors in one central location.

### Method 3: Update CSS Variables
Edit `/src/index.css` to modify the custom CSS classes.

## Available CSS Classes

### Headings
- `.hero-title` - Main hero title with text shadow
- `.section-title` - Section headings
- `.section-subtitle` - Section subheadings

### Navigation
- `.nav-link` - Navigation links
- `.nav-link:hover` - Hover state
- `.nav-link.active` - Active state

### Buttons
- `.btn-primary` - Primary button (red background, white text)
- `.btn-outline` - Outline button (blue border, blue text)

### Icons
- `.icon-primary` - Red background icon
- `.icon-secondary` - Blue background icon

### Cards
- `.card` - White card with shadow
- `.card-title` - Card title
- `.card-accent` - Card with light red background

### Utility Classes
- `.step-number` - Step numbers
- `.advantage-text` - Advantage/feature text
- `.service-title` - Service titles
- `.tech-name` - Technology names
- `.industry-name` - Industry names

### Backgrounds
- `.bg-accent-light` - Light red background
- `.bg-overlay-light` - Light blue overlay

### Container
- `.container-custom` - Centered container with padding

## Tailwind Utility Classes

You can also use these Tailwind classes:

### Colors
- `text-primary` - Primary blue text
- `text-secondary` - Secondary red text
- `bg-primary` - Primary blue background
- `bg-secondary` - Secondary red background
- `bg-white` - White background
- `text-black` - Black text
- `text-white` - White text

### Backgrounds
- `bg-background-accent` - Light red background
- `bg-background-overlay` - Light blue overlay

## Example Usage

```jsx
// Hero Section
<h1 className="hero-title">Your Title</h1>

// Section Title
<h2 className="section-title">Section Title</h2>

// Buttons
<button className="btn-primary">Click Me</button>
<button className="btn-outline">Learn More</button>

// Icons
<div className="icon-primary">
  <svg>...</svg>
</div>

// Cards
<div className="card">
  <h3 className="card-title">Card Title</h3>
  <p className="text-black">Card content</p>
</div>

// Background Sections
<section className="bg-accent-light">
  <!-- Content -->
</section>
```

## Quick Color Reference

| Element | Color | Class |
|---------|-------|-------|
| Headings | #1b2159 | `.hero-title`, `.section-title`, `text-primary` |
| Icons/Buttons | #cb1337 | `.btn-primary`, `.icon-primary`, `bg-secondary` |
| Background | #ffffff | `bg-white` |
| Text | #000000 | `text-black` |
| Accent BG | rgba(239, 13, 51, 0.15) | `.bg-accent-light` |

## Notes
- All fonts are loaded from Google Fonts
- Text shadows are applied to main headings for better visibility
- The theme is fully responsive and works on all devices
- Colors can be changed globally from `tailwind.config.js` or `src/theme/colors.js`
