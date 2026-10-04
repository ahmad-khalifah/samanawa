// app/products/page.tsx
"use client";
import { useState } from "react";
import Image from "next/image";
import { products, ProductCategory } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";
import { Settings2, MessageCircle, ShieldCheck, Zap, Truck } from "lucide-react";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'All'>('All');
  const categories = ['All', 'Solar Panels', 'Inverters', 'Batteries', 'Energy Storage', 'Water Pumping', 'Solar Lighting', 'Solar Surveillance'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const whatsappNumber = "2348029756403";

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* IMMERSIVE HERO SECTION */}
      <section className="relative flex items-center justify-center pt-28 pb-12 md:min-h-[45vh] md:pt-20 md:pb-0">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/Gemini_Generated_Image_8gerx18gerx18ger.jpg" 
            alt="Samanawa Equipment & Systems" 
            fill 
            className="object-cover object-center"
            priority 
          />
          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-brand-navy/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4">
              EQUIPMENT & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">
                SYSTEMS.
              </span>
            </h1>
            <p className="text-sm md:text-lg text-gray-200 font-light leading-relaxed max-w-xl">
              Verified technical specifications for our supported hardware. We source tier-1 equipment to guarantee system reliability and longevity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PRODUCTS CATALOGUE SECTION */}
      <section className="py-8 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Swipeable Filters */}
          <div className="flex overflow-x-auto pb-4 mb-6 gap-2 border-b border-gray-200 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="flex items-center gap-1.5 pr-1 text-gray-500 font-medium shrink-0 text-sm">
              <Settings2 size={16} />
              <span>Filter:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as ProductCategory | 'All')}
                className={`shrink-0 px-4 py-1.5 rounded-sm text-xs font-medium transition-colors ${
                  activeCategory === cat 
                    ? 'bg-brand-navy text-white shadow-sm' 
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid - Dense E-commerce Layout */}
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            <AnimatePresence>
              {filteredProducts.map((product) => {
                const message = `Hello Samanawa, I would like to make an inquiry about the ${product.brand} ${product.name}.`;
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    key={product.id}
                    className="bg-white border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow"
                  >
                    {/* Image Area - Reduced height for compact mobile view */}
                    <div className="relative h-32 sm:h-48 bg-white p-3 flex items-center justify-center border-b border-gray-100">
                      <div className="relative w-full h-full">
                        <Image 
                          src={product.image} 
                          alt={product.name} 
                          fill 
                          className="object-contain group-hover:scale-105 transition-transform duration-300" 
                        />
                      </div>
                    </div>
                    
                    {/* Text & Specs Area */}
                    <div className="p-3 sm:p-4 flex flex-col flex-grow">
                      <p className="text-[9px] sm:text-[10px] font-bold text-brand-green uppercase tracking-wider mb-1 line-clamp-1">{product.brand}</p>
                      <h3 className="text-xs sm:text-sm font-bold text-brand-navy mb-2 line-clamp-2">{product.name}</h3>
                      
                      {/* Compact Specifications */}
                      <div className="space-y-1 mb-4 flex-grow text-[10px] sm:text-xs text-gray-500">
                        {product.power && (
                          <div className="flex justify-between">
                            <span className="truncate pr-1">Power:</span>
                            <span className="font-semibold text-brand-navy">{product.power}</span>
                          </div>
                        )}
                        {product.technology && (
                          <div className="flex justify-between">
                            <span className="truncate pr-1">Tech:</span>
                            <span className="font-semibold text-brand-navy truncate max-w-[60%] text-right">{product.technology}</span>
                          </div>
                        )}
                      </div>

                      {/* WhatsApp CTA Button */}
                      <a 
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full mt-auto flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1ebd57] text-white py-2 sm:py-2.5 px-2 rounded-sm text-[11px] sm:text-xs font-bold transition-colors"
                      >
                        <MessageCircle size={14} />
                        <span className="truncate">WhatsApp Inquiry</span>
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* TRUST GUARANTEES - Moved to the bottom */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="bg-blue-50 p-3 rounded-lg text-brand-blue shrink-0">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-brand-navy mb-1 text-sm md:text-base">Authentic Hardware</h3>
                <p className="text-xs md:text-sm text-gray-500">Directly sourced tier-1 components.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="bg-green-50 p-3 rounded-lg text-brand-green shrink-0">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="font-bold text-brand-navy mb-1 text-sm md:text-base">High Performance</h3>
                <p className="text-xs md:text-sm text-gray-500">Engineered for maximum efficiency.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="bg-yellow-50 p-3 rounded-lg text-brand-gold shrink-0">
                <Truck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-brand-navy mb-1 text-sm md:text-base">Nationwide Logistics</h3>
                <p className="text-xs md:text-sm text-gray-500">Secure delivery to your project site.</p>
              </div>
            </div>
          </div>

          {/* Missing Product Inquiry Banner */}
          <div className="mt-8 md:mt-12 bg-brand-navy p-6 sm:p-10 rounded-xl shadow-xl text-center flex flex-col items-center relative overflow-hidden">
            <div className="absolute inset-0 bg-engineering-grid opacity-10"></div>
            <div className="relative z-10 flex flex-col items-center">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Couldn't find a specific product?</h3>
              <p className="text-gray-300 text-sm sm:text-base mb-6 max-w-lg">
                Our inventory includes specialized components not listed in the public catalogue. Chat with us directly to make a specific inquiry.
              </p>
              <a 
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Samanawa, I am looking for a specific product that isn't listed on the website. Can you help me?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebd57] text-white px-6 py-3 rounded-md font-bold transition-colors shadow-lg shadow-green-900/20"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}