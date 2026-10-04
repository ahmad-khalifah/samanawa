// app/page.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Battery, Zap, Sun, ShieldCheck, Wrench, ZapOff } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* IMMERSIVE HERO SECTION */}
      {/* Changed mobile height to use natural padding (pt-32 pb-32) so content never overflows */}
      <section className="relative flex items-center justify-center pt-32 pb-32 md:min-h-[85vh] md:pt-20 md:pb-0">
        {/* Full Bleed Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/Gemini_Generated_Image_8gerx18gerx18ger.jpg" 
            alt="Samanawa Solar Engineers Installing Panels" 
            fill 
            className="object-cover object-center"
            priority 
          />
          {/* Deep Navy Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-brand-navy/30"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            {/* The Powering Nigeria badge has been removed here */}
            
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              ENGINEERED <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">
                FOR RELIABILITY.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-200 font-light mb-10 leading-relaxed max-w-2xl">
              Samanawa Nigeria Limited architects, deploys, and maintains tier-1 solar energy and power storage infrastructure. We build systems designed to outlast grid instability.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="bg-brand-green hover:bg-emerald-500 text-white px-8 py-4 font-bold rounded-md transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-green/30">
                Request a Quote <ArrowRight size={18} />
              </Link>
              <Link href="/products" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 font-bold rounded-md transition-all flex items-center justify-center">
                View Equipment
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* OVERLAPPING TRUST BANNER */}
      {/* The -mt-12 will now overlap the empty pb-32 space from the hero section instead of crushing the buttons */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-24">
        <div className="bg-white rounded-xl shadow-xl border border-gray-100 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 overflow-hidden">
          <div className="p-8 flex items-start gap-4 hover:bg-gray-50 transition-colors">
            <div className="bg-blue-50 p-3 rounded-lg text-brand-blue shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h3 className="font-bold text-brand-navy mb-1">Tier-1 Hardware</h3>
              <p className="text-sm text-gray-500">Only globally certified solar panels and inverters.</p>
            </div>
          </div>
          <div className="p-8 flex items-start gap-4 hover:bg-gray-50 transition-colors">
            <div className="bg-green-50 p-3 rounded-lg text-brand-green shrink-0">
              <Wrench size={24} />
            </div>
            <div>
              <h3 className="font-bold text-brand-navy mb-1">Precision Engineering</h3>
              <p className="text-sm text-gray-500">Strict adherence to electrical and mounting standards.</p>
            </div>
          </div>
          <div className="p-8 flex items-start gap-4 hover:bg-gray-50 transition-colors">
            <div className="bg-yellow-50 p-3 rounded-lg text-brand-gold shrink-0">
              <ZapOff size={24} />
            </div>
            <div>
              <h3 className="font-bold text-brand-navy mb-1">Grid Independence</h3>
              <p className="text-sm text-gray-500">Robust battery storage for zero-downtime failovers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* STRUCTURAL SYSTEM DIAGRAM */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-brand-navy mb-6">Complete power architecture.</h2>
            <p className="text-gray-600 text-lg">
              We do not just install panels; we engineer synchronized systems. From generation to storage, every component is mathematically matched for maximum efficiency.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Desktop connection line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
            
            {/* Step 1 */}
            <div className="bg-white p-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative">
              <div className="w-16 h-16 bg-brand-navy text-brand-gold rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                <Sun size={32} />
              </div>
              <span className="text-gray-400 font-bold text-sm tracking-widest uppercase mb-2 block">01 / Generation</span>
              <h3 className="text-2xl font-bold text-brand-navy mb-4">Solar Arrays</h3>
              <p className="text-gray-600 text-sm leading-relaxed">High-efficiency monocrystalline and TOPCon panels capturing maximum solar yield even in low-light conditions.</p>
            </div>
            
            {/* Step 2 */}
            <div className="bg-white p-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative">
              <div className="w-16 h-16 bg-brand-navy text-brand-green rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                <Zap size={32} />
              </div>
              <span className="text-gray-400 font-bold text-sm tracking-widest uppercase mb-2 block">02 / Conversion</span>
              <h3 className="text-2xl font-bold text-brand-navy mb-4">Smart Inverters</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Intelligent hybrid systems managing the seamless flow of power between solar arrays, battery storage, and the grid.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative">
              <div className="w-16 h-16 bg-brand-navy text-blue-400 rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                <Battery size={32} />
              </div>
              <span className="text-gray-400 font-bold text-sm tracking-widest uppercase mb-2 block">03 / Storage</span>
              <h3 className="text-2xl font-bold text-brand-navy mb-4">LiFePO4 Batteries</h3>
              <p className="text-gray-600 text-sm leading-relaxed">High-density Lithium Iron Phosphate storage ensuring zero downtime during prolonged grid outages.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BOLD CTA */}
      <section className="relative py-24 bg-brand-navy overflow-hidden mt-12">
        <div className="absolute inset-0 bg-engineering-grid opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
            Stop relying on unstable power.
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Contact our engineering team today for a technical consultation and site assessment in Kano or across Nigeria.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="bg-brand-gold hover:bg-yellow-400 text-brand-navy px-8 py-4 font-bold rounded-md transition-all shadow-lg">
              Initiate a Project
            </Link>
            <a href="tel:08029756403" className="bg-transparent border border-gray-400 hover:border-white hover:text-white text-gray-300 px-8 py-4 font-bold rounded-md transition-all">
              Call 08029756403
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}