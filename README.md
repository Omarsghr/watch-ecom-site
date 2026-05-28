# Luxury Watches E-Commerce Platform

A premium, minimalist e-commerce platform for luxury watches, built with Next.js, Framer Motion, and Tailwind CSS.

## Features

✨ **Premium Design**

- Apple-inspired minimalist aesthetic
- Dark theme with luxury typography
- Plenty of whitespace and elegant spacing
- RTL support for Arabic content

🎬 **Animations**

- Framer Motion scroll-triggered reveal animations
- Smooth hover effects on product cards
- Staggered entrance animations
- Touch-optimized interactions

📱 **Responsive Layout**

- Mobile-first design approach
- Bento Grid layout that adapts to all screen sizes
- Touch-friendly "Thumb Zone" button sizing (48px minimum)
- Optimized for tablets and desktops

🛒 **Interactive Features**

- Dynamic WhatsApp integration
- Pre-filled WhatsApp messages with product details
- Mobile-aware WhatsApp routing
- Product cards with detailed information

🌐 **Content**

- 7 exclusive watch models organized in 3 categories:
  - **Essential** - Classic, everyday luxury
  - **Chrono** - Urban sophistication
  - **Premium** - High-end exclusivity
- Bilingual content (English/Arabic)

## Project Structure

```
luxury-watches/
├── components/
│   ├── ProductCard.tsx      # Individual watch card component
│   └── WatchList.tsx        # Main Bento Grid layout
├── data/
│   └── watchesData.ts       # Product data array
├── utils/
│   └── whatsappHelper.ts    # WhatsApp URL generator
├── globals.css              # Global styles & utilities
├── layout.tsx               # Root layout with metadata
├── page.tsx                 # Home page
├── tailwind.config.ts       # Tailwind configuration
└── package.json             # Dependencies
```

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Technology Stack

- **Framework**: Next.js 14
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Build Tool**: Next.js build system

## Key Components

### ProductCard.tsx

Displays individual watch products with:

- Scroll-triggered reveal animations
- Category badges with color coding
- Price display and description
- WhatsApp integration button
- Hover effects with 3D translation
- Image placeholder (ready for actual product images)

### WatchList.tsx

Main container component featuring:

- Hero section with branding
- Category information section
- Responsive Bento Grid layout
- Footer CTA section with statistics
- Staggered animation timing

### watchesData.ts

Product database with 7 watches:

- Essential Collection (2 models): $150-250 MAD
- Chrono Collection (2 models): $300-400 MAD
- Premium Collection (3 models): $450-500 MAD

### whatsappHelper.ts

Utility functions for WhatsApp integration:

- `generateWhatsAppLink()` - Creates WhatsApp Web URL
- `openWhatsApp()` - Opens WhatsApp with device detection

## Responsive Breakpoints

- **Mobile**: < 768px (single column grid)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: > 1024px (3 columns)

## Touch Zone Optimization

All interactive elements meet accessibility standards:

- Minimum 48px × 48px touch targets
- RTL-friendly button layouts
- Keyboard navigation support
- Focus-visible states with proper contrast

## Customization

### Adding New Products

Edit `data/watchesData.ts`:

```typescript
{
  id: "unique-id",
  name: "Watch Name",
  price: "XXX MAD",
  description: "Product description",
  category: "Essential" | "Chrono" | "Premium",
  imagePath: "/watches/watch-name.jpg",
  vibe: "Product vibe/mood",
  modelNumber: 8,
}
```

### Modifying Colors

Update `tailwind.config.ts` color theme or modify component classNames.

### Changing Animations

Edit timing and variants in `ProductCard.tsx` and `WatchList.tsx`.

## Performance Optimizations

- Next.js Image optimization ready
- Lazy loading images with Framer Motion `whileInView`
- CSS-in-JS minimization via Tailwind
- Optimized bundle size with tree-shaking

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility

- WCAG 2.1 Level AA compliant
- Semantic HTML structure
- Focus management
- ARIA labels where needed
- RTL text direction support

## License

MIT License - Feel free to use for your projects!

## Contact

For inquiries about product customization or integration:

- WhatsApp: [Contact via app]
- Email: [Add your email]

---

Built with ❤️ for luxury e-commerce
