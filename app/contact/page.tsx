// app/contact/page.tsx
export default function ContactPage() {
    return (
      <div className="min-h-screen bg-white pt-28 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h1 className="text-4xl font-bold text-brand-navy mb-6">Contact Engineering & Sales</h1>
              <p className="text-lg text-gray-600 mb-12">
                Request a technical consultation, site assessment, or system quotation. Our engineering team responds within 24 hours.
              </p>
  
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Head Office</h3>
                  <p className="text-brand-navy font-medium text-lg">
                    Block 5, Shop No. 20/20A<br/>
                    Civic Center Ultra Modern Market<br/>
                    Kano, Nigeria
                  </p>
                </div>
  
                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Direct Contact</h3>
                  <a href="tel:08029756403" className="block text-brand-blue hover:text-brand-navy font-medium text-lg mb-1">
                    0802 975 6403
                  </a>
                  <a href="mailto:muhammadbature30@gmail.com" className="block text-brand-blue hover:text-brand-navy font-medium text-lg">
                    muhammadbature30@gmail.com
                  </a>
                </div>
              </div>
            </div>
  
            <div className="bg-gray-50 p-8 border border-gray-200 rounded-sm">
              <h2 className="text-2xl font-bold text-brand-navy mb-6">Request a Quote</h2>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input type="text" className="w-full p-3 border border-gray-300 rounded-sm focus:ring-brand-blue focus:border-brand-blue outline-none" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company (Optional)</label>
                    <input type="text" className="w-full p-3 border border-gray-300 rounded-sm focus:ring-brand-blue focus:border-brand-blue outline-none" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone / WhatsApp</label>
                    <input type="tel" className="w-full p-3 border border-gray-300 rounded-sm focus:ring-brand-blue focus:border-brand-blue outline-none" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" className="w-full p-3 border border-gray-300 rounded-sm focus:ring-brand-blue focus:border-brand-blue outline-none" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input type="text" className="w-full p-3 border border-gray-300 rounded-sm focus:ring-brand-blue focus:border-brand-blue outline-none" placeholder="e.g. Kano, Abuja, Lagos" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Solution Required</label>
                  <select className="w-full p-3 border border-gray-300 rounded-sm focus:ring-brand-blue focus:border-brand-blue outline-none">
                    <option>Solar Panel Installation</option>
                    <option>Inverter / Battery Backup</option>
                    <option>Full Hybrid System</option>
                    <option>Maintenance / Troubleshooting</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Project Details</label>
                  <textarea rows={4} className="w-full p-3 border border-gray-300 rounded-sm focus:ring-brand-blue focus:border-brand-blue outline-none" placeholder="Briefly describe your power requirements..." required></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-navy hover:bg-brand-blue text-white py-4 font-bold rounded-sm transition-colors">
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }