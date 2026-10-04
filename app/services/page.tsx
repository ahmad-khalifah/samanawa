// app/services/page.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Activity, PenTool, Settings } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      title: "Consultation & Site Assessment",
      description: "Every reliable power system begins with accurate data. Our engineers conduct comprehensive load analyses and physical site inspections to determine your exact energy requirements.",
      features: ["Load profiling", "Roof and structural assessment", "Shading analysis"]
    },
    {
      title: "Solar System Design",
      description: "We engineer customized power architectures. From residential setups to commercial mini-grids, our designs prioritize maximum yield, safety, and scalability.",
      features: ["Component matching", "Wiring schematics", "Capacity planning"]
    },
    {
      title: "Professional Installation",
      description: "Deployment executed strictly to technical standards. We ensure robust mounting, clean cable management, and proper integration with existing electrical infrastructure.",
      features: ["Solar array mounting", "Inverter integration", "Battery bank configuration"]
    },
    {
      title: "Testing & Commissioning",
      description: "Before handover, every system undergoes rigorous testing to verify voltage stability, safety shutoffs, and overall efficiency under load.",
      features: ["Safety compliance checks", "Load testing", "System configuration"]
    },
    {
      title: "Maintenance & Support",
      description: "Renewable energy systems require upkeep to perform optimally. We offer scheduled maintenance, panel cleaning, and technical troubleshooting.",
      features: ["Performance monitoring", "Preventative maintenance", "Component replacement"]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* IMMERSIVE HERO SECTION */}
      <section className="relative flex items-center justify-center pt-32 pb-32 md:min-h-[65vh] md:pt-20 md:pb-0">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/Gemini_Generated_Image_8gerx18gerx18ger.jpg" 
            alt="Engineering Services" 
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
              ENGINEERING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-400">
                SERVICES.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 font-light mb-8 leading-relaxed max-w-2xl">
              Samanawa provides end-to-end energy solutions. We do not just supply equipment; we design, build, and maintain power infrastructure for the long term.
            </p>
          </motion.div>
        </div>
      </section>

      {/* OVERLAPPING PROCESS BANNER */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-24">
        <div className="bg-white rounded-xl shadow-xl border border-gray-100 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 overflow-hidden">
          <div className="p-8 flex items-start gap-4 hover:bg-gray-50 transition-colors">
            <div className="bg-blue-50 p-3 rounded-lg text-brand-blue shrink-0">
              <Activity size={24} />
            </div>
            <div>
              <h3 className="font-bold text-brand-navy mb-1">1. Assess</h3>
              <p className="text-sm text-gray-500">Rigorous site and load analysis.</p>
            </div>
          </div>
          <div className="p-8 flex items-start gap-4 hover:bg-gray-50 transition-colors">
            <div className="bg-green-50 p-3 rounded-lg text-brand-green shrink-0">
              <PenTool size={24} />
            </div>
            <div>
              <h3 className="font-bold text-brand-navy mb-1">2. Design</h3>
              <p className="text-sm text-gray-500">Customized system architecture.</p>
            </div>
          </div>
          <div className="p-8 flex items-start gap-4 hover:bg-gray-50 transition-colors">
            <div className="bg-yellow-50 p-3 rounded-lg text-brand-gold shrink-0">
              <Settings size={24} />
            </div>
            <div>
              <h3 className="font-bold text-brand-navy mb-1">3. Deploy</h3>
              <p className="text-sm text-gray-500">Professional technical installation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILED SERVICES LIST */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 md:space-y-8 pb-16">
            {services.map((service, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                key={index} 
                className="bg-white p-6 md:p-10 border border-gray-100 rounded-xl shadow-sm flex flex-col md:flex-row gap-6 md:gap-12 items-start"
              >
                <div className="flex-shrink-0">
                  <span className="text-brand-green font-mono text-xl md:text-2xl font-bold">0{index + 1}</span>
                </div>
                
                <div className="w-full">
                  <h3 className="text-2xl font-bold text-brand-navy mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                        <CheckCircle2 size={18} className="text-brand-green shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-8 md:p-12 bg-brand-navy flex flex-col md:flex-row items-center justify-between rounded-xl shadow-xl">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Need a custom energy assessment?</h3>
              <p className="text-brand-blue text-sm md:text-base">Schedule a technical consultation with our engineering team.</p>
            </div>
            <Link href="/contact" className="w-full md:w-auto text-center bg-brand-gold text-brand-navy font-bold px-8 py-4 rounded-md hover:bg-yellow-400 transition-colors flex justify-center items-center gap-2 shadow-lg">
              Request an Assessment <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}