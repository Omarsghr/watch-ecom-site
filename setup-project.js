#!/usr/bin/env node

/**
 * Luxury Watches E-Commerce Setup Script
 * This script creates all necessary directories and files
 */

const fs = require("fs");
const path = require("path");

const baseDir = process.cwd();
console.log("🚀 Setting up Luxury Watches E-Commerce Project...\n");

// Helper function to ensure directory exists
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✓ Created directory: ${path.relative(baseDir, dir)}`);
  }
}

// Helper function to write file
function writeFile(filePath, content) {
  const dir = path.dirname(filePath);
  ensureDir(dir);

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, content);
    console.log(`✓ Created file: ${path.relative(baseDir, filePath)}`);
  } else {
    console.log(`⊘ Skipped (exists): ${path.relative(baseDir, filePath)}`);
  }
}

// Create directories
console.log("📁 Creating directories...\n");
ensureDir(path.join(baseDir, "data"));
ensureDir(path.join(baseDir, "components"));
ensureDir(path.join(baseDir, "utils"));
ensureDir(path.join(baseDir, "public/watches"));

console.log("\n📝 Creating files...\n");

// Create watchesData.ts
const watchesDataContent = `export interface Watch {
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
    description: "ساعة بميناء أسود كلاسيكي وسوار جلد مريح. بسيطة، عملية، وتليق مع أي لبسة.",
    category: "Essential",
    imagePath: "/watches/essential-black.jpg",
    vibe: "البساطة المطلقة",
    modelNumber: 1,
  },
  {
    id: "minimalist-silver",
    name: "The Minimalist Silver",
    price: "150-250 MAD",
    description: "تصميم نقي جداً بهيكل فضي ووجه أبيض. خفيفة على اليد ومناسبة للطلبة والعمل اليومي.",
    category: "Essential",
    imagePath: "/watches/minimalist-silver.jpg",
    vibe: "عصرية ونظيفة",
    modelNumber: 2,
  },
  {
    id: "midnight-chrono",
    name: "The Midnight Chrono",
    price: "300-400 MAD",
    description: "ساعة بتصميم رياضي مع ميناء أسود وتفاصيل كرونوغراف دقيقة. تزيد لمسة من القوة لهيبتك.",
    category: "Chrono",
    imagePath: "/watches/midnight-chrono.jpg",
    vibe: "القوة والاحترافية",
    modelNumber: 3,
  },
  {
    id: "urban-blue",
    name: "The Urban Blue",
    price: "300-400 MAD",
    description: "نسخة بسوار ستانلس ستيل وميناء بلون أزرق داكن (Navy). اختيار مثالي للشباب اللي كيبغيو التميز.",
    category: "Chrono",
    imagePath: "/watches/urban-blue.jpg",
    vibe: "أناقة شبابية",
    modelNumber: 4,
  },
  {
    id: "royal-gold",
    name: "The Royal Gold",
    price: "450-500 MAD",
    description: "ساعة ذهبية بالكامل، تصميم مينيماليست كلاسيكي. مثالية للمناسبات والمظهر الفاخر.",
    category: "Premium",
    imagePath: "/watches/royal-gold.jpg",
    vibe: "التميز والنجاح",
    modelNumber: 5,
  },
  {
    id: "rose-gold-executive",
    name: "The Rose Gold Executive",
    price: "450-500 MAD",
    description: "ساعة بلمسة الذهب الوردي (Rose Gold) مع سوار جلد بني غامق. مزيج يجمع بين الكلاسيكية الفخمة والعصرية.",
    category: "Premium",
    imagePath: "/watches/rose-gold-executive.jpg",
    vibe: "الرقي والذوق الرفيع",
    modelNumber: 6,
  },
  {
    id: "master-carbon",
    name: "The Master Carbon",
    price: "450-500 MAD",
    description: "ساعة بتصميم عصري (Carbon-like finish) مع لمسات حديدية سوداء. أقوى موديل من ناحية المتانة والمظهر التقني.",
    category: "Premium",
    imagePath: "/watches/master-carbon.jpg",
    vibe: "التكنولوجيا والقوة",
    modelNumber: 7,
  },
];
`;

writeFile(path.join(baseDir, "data/watchesData.ts"), watchesDataContent);

// Create whatsappHelper.ts
const whatsappHelperContent = `/**
 * Generate WhatsApp message URL with pre-filled product information
 * @param watchName - Name of the watch
 * @param price - Price range
 * @returns WhatsApp Web URL with pre-filled message
 */
export const generateWhatsAppLink = (
  watchName: string,
  price: string
): string => {
  const message = encodeURIComponent(
    \`مرحبا، أنا مهتم بساعة: *\${watchName}* (\${price})\\nهل يمكنك تزويدي بمزيد من المعلومات؟\`
  );
  return \`https://wa.me/?text=\${message}\`;
};

/**
 * Open WhatsApp with pre-filled message (for mobile)
 * @param watchName - Name of the watch
 * @param price - Price range
 */
export const openWhatsApp = (watchName: string, price: string): void => {
  const message = encodeURIComponent(
    \`مرحبا، أنا مهتم بساعة: *\${watchName}* (\${price})\\nهل يمكنك تزويدي بمزيد من المعلومات؟\`
  );
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const url = isMobile
    ? \`whatsapp://send?text=\${message}\`
    : \`https://web.whatsapp.com/send?text=\${message}\`;

  window.open(url, "_blank");
};
`;

writeFile(path.join(baseDir, "utils/whatsappHelper.ts"), whatsappHelperContent);

// Create ProductCard.tsx
const productCardContent = `"use client";

import React from "react";
import { motion } from "framer-motion";
import { Watch } from "@/data/watchesData";
import { openWhatsApp } from "@/utils/whatsappHelper";

interface ProductCardProps {
  watch: Watch;
  index: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ watch, index }) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: index * 0.1,
      },
    },
  };

  const hoverVariants = {
    hover: {
      y: -4,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  const handleWhatsAppClick = () => {
    openWhatsApp(watch.name, watch.price);
  };

  const getCategoryColor = (category: string): string => {
    switch (category) {
      case "Essential":
        return "text-zinc-400";
      case "Chrono":
        return "text-blue-400";
      case "Premium":
        return "text-amber-500";
      default:
        return "text-zinc-400";
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      variants={containerVariants}
      viewport={{ once: true, margin: "-50px" }}
      className="group relative"
    >
      <motion.div
        variants={hoverVariants}
        className="h-full bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between backdrop-blur-sm transition-all duration-300 hover:border-zinc-700 hover:shadow-2xl hover:shadow-zinc-950"
      >
        {/* Header Section */}
        <div>
          {/* Category & Model Badge */}
          <div className="flex items-center justify-between mb-8">
            <span
              className={\`text-xs font-light tracking-widest uppercase \${getCategoryColor(
                watch.category
              )}\`}
            >
              {watch.category}
            </span>
            <span className="text-xs text-zinc-500 font-light">
              Model {watch.modelNumber}
            </span>
          </div>

          {/* Watch Name */}
          <h3 className="text-2xl font-light text-white mb-2 leading-tight">
            {watch.name}
          </h3>

          {/* Price */}
          <div className="mb-6 pb-6 border-b border-zinc-800">
            <p className="text-lg font-light text-amber-500 tracking-wide">
              {watch.price}
            </p>
          </div>

          {/* Description */}
          <p className="text-sm text-zinc-400 font-light leading-relaxed mb-4 line-clamp-3">
            {watch.description}
          </p>

          {/* Vibe Tag */}
          <div className="mb-8">
            <p className="text-xs uppercase tracking-widest text-zinc-500 font-light mb-2">
              الإحساس
            </p>
            <p className="text-sm text-zinc-300 font-light italic">
              {watch.vibe}
            </p>
          </div>
        </div>

        {/* Image Placeholder */}
        <div className="w-full h-48 bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl mb-8 flex items-center justify-center overflow-hidden relative group/image">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300" />
          <div className="text-center">
            <svg
              className="w-16 h-16 text-zinc-700 mx-auto mb-2 group-hover/image:text-zinc-600 transition-colors"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-xs text-zinc-600 font-light">
              {watch.name}
            </p>
          </div>
        </div>

        {/* WhatsApp Button */}
        <motion.button
          onClick={handleWhatsAppClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-light text-sm uppercase tracking-wider rounded-xl transition-all duration-300 relative overflow-hidden group/btn"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.116-4.922 5.144-4.922 8.604 0 2.643.822 5.236 2.37 7.465l-2.52 7.59a.75.75 0 00.933.927l7.591-2.52a9.871 9.871 0 005.029 1.378h.005c5.592 0 10.14-4.547 10.14-10.14 0-2.708-.997-5.25-2.779-7.21a10.131 10.131 0 00-7.139-2.962" />
            </svg>
            اطلب عبر WhatsApp
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover/btn:opacity-100 transform -skew-x-12 group-hover/btn:translate-x-full transition-all duration-500" />
        </motion.button>

        {/* Divider Line */}
        <div className="mt-4 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />

        {/* Footer Info */}
        <div className="mt-4 text-center">
          <p className="text-xs text-zinc-500 font-light tracking-wide">
            ساعة فاخرة من {watch.category} Collection
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
`;

writeFile(path.join(baseDir, "components/ProductCard.tsx"), productCardContent);

// Create WatchList.tsx
const watchListContent = `"use client";

import React from "react";
import { motion } from "framer-motion";
import { watchesData } from "@/data/watchesData";
import { ProductCard } from "./ProductCard";

export const WatchList: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const getGridColSpan = (index: number): string => {
    const pattern = [1, 1, 1, 1, 1, 1, 1];
    return pattern[index % pattern.length] === 1 ? "col-span-1" : "col-span-2";
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter mb-6">
            Luxury Watches
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 font-light max-w-2xl leading-relaxed">
            تجربة الفخامة في كل لحظة. مجموعة حصرية من الساعات المصممة بعناية فائقة
            لتعكس ذوقك الرفيع.
          </p>

          {/* Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-px bg-gradient-to-r from-amber-500 via-zinc-600 to-transparent w-32 mt-8"
          />
        </motion.div>
      </section>

      {/* Category Filter Info */}
      <section className="px-4 md:px-8 lg:px-16 mb-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Essential",
                description: "البساطة والأناقة الكلاسيكية",
                color: "text-zinc-400",
              },
              {
                title: "Chrono",
                description: "الأناقة الحضرية والقوة",
                color: "text-blue-400",
              },
              {
                title: "Premium",
                description: "الفخامة والتميز المطلق",
                color: "text-amber-500",
              },
            ].map((cat, idx) => (
              <div key={idx} className="text-center">
                <h3 className={\`text-sm uppercase tracking-widest font-light mb-2 \${cat.color}\`}>
                  {cat.title}
                </h3>
                <p className="text-zinc-500 text-sm font-light">
                  {cat.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Layout */}
      <section className="px-4 md:px-8 lg:px-16 py-12 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
          >
            {watchesData.map((watch, index) => (
              <div
                key={watch.id}
                className={\`\${getGridColSpan(index)}\`}
              >
                <ProductCard watch={watch} index={index} />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer CTA Section */}
      <section className="px-4 md:px-8 lg:px-16 py-16 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              اختر ساعتك المفضلة
            </h2>
            <p className="text-zinc-400 font-light mb-8">
              تواصل معنا عبر WhatsApp للحصول على عرض خاص أو للاستفسار عن المزيد
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto mt-12">
              {[
                { number: "7", label: "موديلات حصرية" },
                { number: "100%", label: "ضمان الجودة" },
                { number: "24/7", label: "دعم العملاء" },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="text-center"
                >
                  <p className="text-2xl font-light text-amber-500">
                    {stat.number}
                  </p>
                  <p className="text-xs text-zinc-500 font-light mt-2">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
`;

writeFile(path.join(baseDir, "components/WatchList.tsx"), watchListContent);

console.log("\n✅ Setup completed successfully!\n");
console.log("📌 Next steps:");
console.log("   1. npm install");
console.log("   2. npm run dev");
console.log("   3. Open http://localhost:3000 in your browser\n");
