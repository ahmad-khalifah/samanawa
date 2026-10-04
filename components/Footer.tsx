// components/Footer.tsx
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12 border-b border-gray-800 pb-12">
          
        <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-6 bg-white p-2 rounded-sm">
              <div className="relative" style={{ width: '160px', height: '48px' }}>
                 <Image 
                   src="/0f795e2a-e09f-4c8a-86c5-5ab4d40f7a3b.JPG" 
                   alt="Samanawa Nigeria Limited" 
                   fill 
                   sizes="160px"
                   className="object-contain" 
                 />
              </div>
            </Link>
            <p className="max-w-sm text-sm text-gray-400">
              Powering a Brighter Future. Samanawa Nigeria Limited engineers dependable renewable energy systems, delivering professional solar installations, energy storage, and power management solutions across Nigeria.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-brand-green transition-colors">About Us</Link></li>
              <li><Link href="/products" className="hover:text-brand-green transition-colors">Products & Systems</Link></li>
              <li><Link href="/services" className="hover:text-brand-green transition-colors">Engineering Services</Link></li>
              <li><Link href="/leadership" className="hover:text-brand-green transition-colors">Leadership</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Block 5, Shop No. 20/20A</li>
              <li>Civic Center Ultra Modern Market</li>
              <li>Kano, Nigeria</li>
              <li className="pt-2"><a href="tel:08029756403" className="hover:text-white transition-colors">0802 975 6403</a></li>
              <li><a href="mailto:muhammadbature30@gmail.com" className="hover:text-white transition-colors">muhammadbature30@gmail.com</a></li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Samanawa Nigeria Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}