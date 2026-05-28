# Luxury Watches E-Commerce - Installation Guide

## Quick Start (Windows)

### Option 1: Using Batch Script

```cmd
cd "c:\watch ecom site"
create-dirs.bat
npm install
npm run dev
```

### Option 2: Manual Setup

```cmd
mkdir data
mkdir components
mkdir utils
mkdir public\watches
```

Then run:

```cmd
npm install
npm run dev
```

---

## Project Setup Instructions

### Step 1: Create Directory Structure

Create these folders in `c:\watch ecom site`:

- `data/`
- `components/`
- `utils/`
- `public/watches/`

### Step 2: Create Files

#### `data/watchesData.ts`

```typescript
export interface Watch {
  id: string;
  name: string;
  price: string;
  description: string;
  category: "Essential" | "Chrono" | "Premium";
  imagePath: string;
  vibe: string;
  modelNumber: number;
}

export const watchesData: Watch[] = [
  {
    id: "essential-black",
    name: "The Essential Black",
    price: "150-250 MAD",
    description:
      "ساعة بميناء أسود كلاسيكي وسوار جلد مريح. بسيطة، عملية، وتليق مع أي لبسة.",
    category: "Essential",
    imagePath: "/watches/essential-black.jpg",
    vibe: "البساطة المطلقة",
    modelNumber: 1,
  },
  {
    id: "minimalist-silver",
    name: "The Minimalist Silver",
    price: "150-250 MAD",
    description:
      "تصميم نقي جداً بهيكل فضي ووجه أبيض. خفيفة على اليد ومناسبة للطلبة والعمل اليومي.",
    category: "Essential",
    imagePath: "/watches/minimalist-silver.jpg",
    vibe: "عصرية ونظيفة",
    modelNumber: 2,
  },
  {
    id: "midnight-chrono",
    name: "The Midnight Chrono",
    price: "300-400 MAD",
    description:
      "ساعة بتصميم رياضي مع ميناء أسود وتفاصيل كرونوغراف دقيقة. تزيد لمسة من القوة لهيبتك.",
    category: "Chrono",
    imagePath: "/watches/midnight-chrono.jpg",
    vibe: "القوة والاحترافية",
    modelNumber: 3,
  },
  {
    id: "urban-blue",
    name: "The Urban Blue",
    price: "300-400 MAD",
    description:
      "نسخة بسوار ستانلس ستيل وميناء بلون أزرق داكن (Navy). اختيار مثالي للشباب اللي كيبغيو التميز.",
    category: "Chrono",
    imagePath: "/watches/urban-blue.jpg",
    vibe: "أناقة شبابية",
    modelNumber: 4,
  },
  {
    id: "royal-gold",
    name: "The Royal Gold",
    price: "450-500 MAD",
    description:
      "ساعة ذهبية بالكامل، تصميم مينيماليست كلاسيكي. مثالية للمناسبات والمظهر الفاخر.",
    category: "Premium",
    imagePath: "/watches/royal-gold.jpg",
    vibe: "التميز والنجاح",
    modelNumber: 5,
  },
  {
    id: "rose-gold-executive",
    name: "The Rose Gold Executive",
    price: "450-500 MAD",
    description:
      "ساعة بلمسة الذهب الوردي (Rose Gold) مع سوار جلد بني غامق. مزيج يجمع بين الكلاسيكية الفخمة والعصرية.",
    category: "Premium",
    imagePath: "/watches/rose-gold-executive.jpg",
    vibe: "الرقي والذوق الرفيع",
    modelNumber: 6,
  },
  {
    id: "master-carbon",
    name: "The Master Carbon",
    price: "450-500 MAD",
    description:
      "ساعة بتصميم عصري (Carbon-like finish) مع لمسات حديدية سوداء. أقوى موديل من ناحية المتانة والمظهر التقني.",
    category: "Premium",
    imagePath: "/watches/master-carbon.jpg",
    vibe: "التكنولوجيا والقوة",
    modelNumber: 7,
  },
];
```

#### `utils/whatsappHelper.ts`

```typescript
export const generateWhatsAppLink = (
  watchName: string,
  price: string,
): string => {
  const message = encodeURIComponent(
    `مرحبا، أنا مهتم بساعة: *${watchName}* (${price})\nهل يمكنك تزويدي بمزيد من المعلومات؟`,
  );
  return `https://wa.me/?text=${message}`;
};

export const openWhatsApp = (watchName: string, price: string): void => {
  const message = encodeURIComponent(
    `مرحبا، أنا مهتم بساعة: *${watchName}* (${price})\nهل يمكنك تزويدي بمزيد من المعلومات؟`,
  );
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const url = isMobile
    ? `whatsapp://send?text=${message}`
    : `https://web.whatsapp.com/send?text=${message}`;

  window.open(url, "_blank");
};
```

#### `components/ProductCard.tsx`

See the full code in the project files section below.

#### `components/WatchList.tsx`

See the full code in the project files section below.

---

## Installation Steps

```bash
# 1. Navigate to project directory
cd "c:\watch ecom site"

# 2. Create directories (Windows)
create-dirs.bat

# 3. Install dependencies
npm install

# 4. Run development server
npm run dev

# 5. Open browser
# Go to http://localhost:3000
```

## Key Features Implemented

✅ **Framer Motion Animations**

- Scroll-triggered reveal animations
- Staggered entrance effects
- Hover transformations
- Smooth transitions

✅ **WhatsApp Integration**

- Dynamic product title insertion
- Mobile device detection
- Pre-filled Arabic messages
- One-click contact

✅ **Bento Grid Layout**

- Responsive 1, 2, or 3 column layout
- Mobile-first design
- Touch-optimized spacing

✅ **Apple-Inspired Design**

- Minimalist aesthetic
- Luxury typography
- Dark theme (pure black)
- Generous whitespace

✅ **RTL Support**

- Arabic text support
- Right-to-left layout
- Proper text direction

✅ **Touch Optimization**

- 48px minimum touch targets
- Thumb-zone navigation
- Mobile-friendly buttons

---

## File Structure After Setup

```
c:\watch ecom site\
├── data\
│   └── watchesData.ts
├── components\
│   ├── ProductCard.tsx
│   └── WatchList.tsx
├── utils\
│   └── whatsappHelper.ts
├── public\
│   └── watches\
├── page.tsx
├── layout.tsx
├── globals.css
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
├── package.json
├── create-dirs.bat
├── setup.js
└── README.md
```

---

## Customization

### Adding New Watch Models

Edit `data/watchesData.ts` and add to the array:

```typescript
{
  id: "new-watch-id",
  name: "Watch Name",
  price: "XXX MAD",
  description: "Arabic description",
  category: "Essential" | "Chrono" | "Premium",
  imagePath: "/watches/new-watch.jpg",
  vibe: "الإحساس والمشاعر",
  modelNumber: 8,
}
```

### Modifying Colors

Edit `tailwind.config.ts` or modify component classNames for different brand colors.

### Changing Animation Speed

Edit `ProductCard.tsx` and `WatchList.tsx` transition durations.

---

## Troubleshooting

**Issue: Dependencies not installing**

```bash
npm install --legacy-peer-deps
```

**Issue: Port 3000 already in use**

```bash
npm run dev -- -p 3001
```

**Issue: TypeScript errors**

```bash
npm run build
```

---

## Next Steps

1. Add actual product images to `public/watches/`
2. Configure WhatsApp Business number
3. Deploy to Vercel or your hosting provider
4. Add product reviews/ratings
5. Integrate payment gateway

Happy coding! 🚀
