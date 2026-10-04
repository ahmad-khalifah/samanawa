// app/leadership/page.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Briefcase, Users } from "lucide-react";

export default function LeadershipPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* SOLID HERO SECTION - Drastically reduced padding for mobile */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-48 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 bg-engineering-grid opacity-10"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            {/* Title shrunk slightly on mobile, paragraph completely removed */}
            <h1 className="text-3xl md:text-6xl font-black text-white leading-none">
              EXECUTIVE <br />
              <span className="text-brand-green">
                LEADERSHIP.
              </span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* OVERLAPPING PROFILE CARD - Reduced image height and tightened text */}
      <section className="relative z-20 -mt-10 md:-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
        >
          <div className="flex flex-col md:grid md:grid-cols-12">
            
            {/* Image Section - Reduced to h-56 on mobile so it doesn't push text off screen */}
            <div className="md:col-span-5 relative h-56 md:h-auto bg-gray-200">
              <Image 
                src="/b7196fb9-2390-49d6-a960-8cd1c14b6dba.JPG" 
                alt="Muhammad Auwal Bature" 
                fill 
                className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-500" 
              />
            </div>

            {/* Bio Section - Tightened padding (p-5) and condensed bio */}
            <div className="md:col-span-7 p-5 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <h2 className="text-2xl md:text-4xl font-bold text-brand-navy mb-1">Muhammad Auwal Bature</h2>
              <p className="text-brand-green font-bold tracking-wider text-[10px] md:text-sm uppercase mb-4">Managing Director</p>
              
              <div className="text-gray-600 mb-5 text-sm md:text-lg leading-relaxed">
                <p>
                  Bringing seasoned business experience to resolving Nigeria's energy deficits. Holding the traditional title of <strong className="text-brand-navy font-bold">Matawallen Sarkin Dawaki Babba Gaya</strong>, his leadership prioritizes rigorous technical standards, sustainable system design, and genuine resilience against grid instability.
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-gray-400 font-bold text-[10px] md:text-xs uppercase mb-1">Vision</span>
                  <span className="text-brand-navy font-bold text-xs md:text-base">Sustainable Energy</span>
                </div>
                <div>
                  <span className="block text-gray-400 font-bold text-[10px] md:text-xs uppercase mb-1">Commitment</span>
                  <span className="text-brand-navy font-bold text-xs md:text-base">Reliability</span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </section>

      {/* EXECUTIVE STANDARDS */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-8 border border-gray-100 rounded-xl shadow-sm text-center md:text-left hover:shadow-md transition-shadow">
              <Briefcase className="text-brand-blue mb-4 mx-auto md:mx-0" size={32} />
              <h3 className="font-bold text-brand-navy text-xl mb-3">Business Acumen</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Strategic leadership ensuring sustainable growth and operational excellence across all energy deployments.</p>
            </div>
            <div className="bg-white p-8 border border-gray-100 rounded-xl shadow-sm text-center md:text-left hover:shadow-md transition-shadow">
              <Award className="text-brand-gold mb-4 mx-auto md:mx-0" size={32} />
              <h3 className="font-bold text-brand-navy text-xl mb-3">Community Trust</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Deeply rooted community values and integrity, guided by the esteemed title of Matawallen Sarin Dawaki Babba Gaya.</p>
            </div>
            <div className="bg-white p-8 border border-gray-100 rounded-xl shadow-sm text-center md:text-left hover:shadow-md transition-shadow">
              <Users className="text-brand-green mb-4 mx-auto md:mx-0" size={32} />
              <h3 className="font-bold text-brand-navy text-xl mb-3">Client Partnership</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Fostering long-term relationships through transparent engineering and highly reliable technical support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BOLD CTA */}
      <section className="relative py-20 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 bg-engineering-grid opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl font-black text-white mb-6">
            Partner with Samanawa
          </h2>
          <div className="flex justify-center mt-8">
            <Link href="/contact" className="bg-brand-gold hover:bg-yellow-400 text-brand-navy px-8 py-4 font-bold rounded-md transition-all shadow-lg flex items-center gap-2">
              Contact our Team <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}