// app/about/page.tsx
"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Lightbulb, ShieldCheck, Users, Clock, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* IMMERSIVE HERO SECTION */}
      <section className="relative flex items-center justify-center pt-32 pb-32 md:min-h-[65vh] md:pt-20 md:pb-0">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/IMG_8896.JPG" 
            alt="Samanawa Solar Installation Site" 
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
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
              ABOUT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">
                SAMANAWA.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 font-light mb-8 leading-relaxed max-w-2xl">
              Based in Kano, Nigeria, we are an engineering firm dedicated to closing the energy deficit through rigorous, sustainable, and mathematically precise power infrastructure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* OVERLAPPING STATS BANNER */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-24">
        <div className="bg-white rounded-xl shadow-xl border border-gray-100 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 overflow-hidden">
          <div className="p-8 flex items-start gap-4 hover:bg-gray-50 transition-colors">
            <div className="bg-blue-50 p-3 rounded-lg text-brand-blue shrink-0">
              <Users size={24} />
            </div>
            <div>
              <h3 className="font-bold text-brand-navy mb-1">Expert Engineering</h3>
              <p className="text-sm text-gray-500">Seasoned technical leadership.</p>
            </div>
          </div>
          <div className="p-8 flex items-start gap-4 hover:bg-gray-50 transition-colors">
            <div className="bg-green-50 p-3 rounded-lg text-brand-green shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h3 className="font-bold text-brand-navy mb-1">Tier-1 Standard</h3>
              <p className="text-sm text-gray-500">Only premium certified hardware.</p>
            </div>
          </div>
          <div className="p-8 flex items-start gap-4 hover:bg-gray-50 transition-colors">
            <div className="bg-yellow-50 p-3 rounded-lg text-brand-gold shrink-0">
              <Clock size={24} />
            </div>
            <div>
              <h3 className="font-bold text-brand-navy mb-1">Long-Term Reliability</h3>
              <p className="text-sm text-gray-500">Built to withstand grid instability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-12 bg-gray-50 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            
            <div className="bg-white p-10 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Target size={120} />
              </div>
              <div className="w-14 h-14 bg-brand-navy text-brand-green rounded-xl flex items-center justify-center mb-8 relative z-10">
                <Target size={28} />
              </div>
              <h3 className="text-2xl font-bold text-brand-navy mb-4 relative z-10">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed relative z-10">
                To design, deploy, and maintain resilient power architectures that eliminate operational downtime for homes and businesses across Nigeria. We believe that reliable energy is not a luxury, but the baseline for economic growth.
              </p>
            </div>

            <div className="bg-white p-10 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Lightbulb size={120} />
              </div>
              <div className="w-14 h-14 bg-brand-navy text-brand-gold rounded-xl flex items-center justify-center mb-8 relative z-10">
                <Lightbulb size={28} />
              </div>
              <h3 className="text-2xl font-bold text-brand-navy mb-4 relative z-10">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed relative z-10">
                To be the most trusted name in Nigerian renewable energy infrastructure, recognized not just for the equipment we supply, but for the rigorous engineering standards and post-installation support we provide.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}