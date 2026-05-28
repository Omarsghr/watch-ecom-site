# LUXE Design System - Quick Reference Card

## 🎨 Color Palette

```css
--luxury-black: #1a1a1a /* Primary background */ --luxury-gold: #d4af37
  /* Accent & CTAs */ --luxury-white: #ffffff /* Primary text */
  --luxury-charcoal: #2a2a2a /* Secondary background */
  --luxury-platinum: #e5e4e2 /* Secondary text */;
```

## 📏 Spacing Scale

```css
--space-xs: 8px --space-sm: 16px --space-md: 24px --space-lg: 40px
  --space-xl: 64px --space-2xl: 96px --space-3xl: 128px;
```

## 🔤 Typography Classes

| Class                   | Usage                    |
| ----------------------- | ------------------------ |
| `.text-luxury-accent`   | Gold accent text         |
| `.text-luxury-subtitle` | Uppercase subtitle style |
| `.product-title`        | Product card titles      |
| `.product-price`        | Gold price display       |

## 📦 Layout Components

### Container & Sections

```tsx
<section className="luxury-section">        {/* 128px padding */}
  <div className="luxury-container">        {/* Max-width 1400px */}
    <div className="luxury-grid luxury-grid-3">  {/* 3-column grid */}
```

### Grid Options

- `.luxury-grid-2` - 2 columns (min 300px)
- `.luxury-grid-3` - 3 columns (min 280px)
- `.luxury-grid-4` - 4 columns (min 250px)

## 🎴 Card Components

### Product Card

```tsx
<div className="product-card">
  <div className="product-card-image">
    <img src="..." />
  </div>
  <div className="product-card-content">
    <p className="text-luxury-subtitle">Category</p>
    <h3 className="product-title">Name</h3>
    <span className="product-price">$45,000</span>
  </div>
</div>
```

### Luxury Card

```tsx
<div className="luxury-card">{/* Content */}</div>
```

## 🔘 Button Variants

```tsx
<button className="btn-luxury-primary">Primary</button>  {/* Gold filled */}
<button className="btn-luxury">Secondary</button>        {/* Gold outline */}
<button className="btn-luxury-ghost">Tertiary</button>   {/* Subtle */}
```

## 🎭 Animations

```tsx
<div className="animate-luxury-fade-in">              {/* Fade in up */}
<div className="animate-luxury-fade-in animate-delay-200">  {/* With delay */}
<h1 className="luxury-shimmer">LUXE</h1>             {/* Gold shimmer */}
<div className="luxury-parallax">                     {/* 3D tilt hover */}
```

## 🌫️ Effects

```tsx
<div className="luxury-backdrop">              {/* Glassmorphism */}
<div className="shadow-luxury-xl">             {/* Premium shadow */}
<div className="shadow-gold-glow">             {/* Gold glow */}
<div className="shadow-luxury-layered">        {/* Multi-layer depth */}
```

## 📐 Dividers

```tsx
<div className="luxury-divider"></div>         {/* Horizontal gold gradient */}
<div className="luxury-divider-vertical"></div> {/* Vertical gold gradient */}
```

## 🧭 Navigation

```tsx
<nav className="luxury-nav">
  <a href="#" className="luxury-nav-link">
    Link
  </a>
</nav>
```

## 📝 Forms

```tsx
<input type="email" className="luxury-input" placeholder="Email" />
```

## 🎯 Hero Section

```tsx
<section className="luxury-hero">
  <div className="luxury-hero-content">
    <p className="text-luxury-subtitle">Subtitle</p>
    <h1 className="luxury-shimmer">LUXE</h1>
    <p>Description</p>
    <button className="btn-luxury-primary">CTA</button>
  </div>
</section>
```

## 🛠️ Utility Classes

### Flexbox

```tsx
.flex .flex-col .items-center .justify-center .justify-between
.gap-sm .gap-md .gap-lg .gap-xl
```

### Spacing

```tsx
.mb-sm .mb-md .mb-lg .mb-xl
.mt-sm .mt-md .mt-lg .mt-xl
```

### Text Alignment

```tsx
.text-center .text-left .text-right
```

### Opacity

```tsx
.opacity-50 .opacity-70 .opacity-90
```

## 📱 Responsive Breakpoint

```css
@media (max-width: 768px) {
  /* Mobile adjustments applied automatically */
}
```

## ⚡ Quick Tips

1. **Always use spacing variables** - Don't use arbitrary values
2. **Maintain hierarchy** - h1 → h2 → h3 structure
3. **Test hover states** - All interactive elements have premium effects
4. **Use semantic HTML** - Buttons for actions, links for navigation
5. **Generous spacing** - When in doubt, add more space

## 🎨 Common Patterns

### Feature Grid

```tsx
<div className="luxury-grid luxury-grid-4">
  <div className="luxury-card text-center">
    <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🔒</div>
    <h4>Title</h4>
    <p>Description</p>
  </div>
</div>
```

### Two-Column Layout

```tsx
<div className="luxury-grid luxury-grid-2" style={{ alignItems: "center" }}>
  <div>{/* Text content */}</div>
  <div className="luxury-card">{/* Image/visual */}</div>
</div>
```

### Newsletter Section

```tsx
<div className="luxury-card text-center">
  <h2>Join Our Circle</h2>
  <div className="flex gap-md">
    <input type="email" className="luxury-input" />
    <button className="btn-luxury-primary">Subscribe</button>
  </div>
</div>
```

---

**Need more details?** See `LUXURY_DESIGN_GUIDE.md` for comprehensive documentation.
