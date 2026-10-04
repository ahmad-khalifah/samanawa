// components/Navbar.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
    { name: "Leadership", href: "/leadership" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 border-b border-gray-100 ${isScrolled ? 'bg-white shadow-sm' : 'bg-white/95 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between">
        
        {/* Logo Container - Button completely removed */}
        <div className="flex justify-between items-center py-3 md:py-4 w-full md:w-auto">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative overflow-hidden" style={{ width: '40px', height: '40px' }}>
               <Image 
                 src="/0f795e2a-e09f-4c8a-86c5-5ab4d40f7a3b.JPG" 
                 alt="Samanawa Logo Mark" 
                 fill 
                 sizes="40px"
                 className="object-cover object-top" 
               />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-brand-navy leading-none tracking-tight">SAMANAWA</span>
              <span className="text-[10px] font-bold text-brand-green tracking-widest uppercase mt-0.5">Nigeria Limited</span>
            </div>
          </Link>
        </div>

        {/* Swipeable Horizontal Links */}
        <div className="flex overflow-x-auto pb-3 md:pb-0 gap-6 md:gap-8 items-center [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`whitespace-nowrap text-sm font-medium transition-colors pb-1 border-b-2 ${
                pathname === link.href 
                  ? "border-brand-green text-brand-navy" 
                  : "border-transparent text-gray-500 hover:text-brand-navy"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

      </div>
    </nav>
  );
}