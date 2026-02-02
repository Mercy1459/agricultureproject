
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ComplianceCard from './components/ComplianceCard';
import Products from './components/Products';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    // Simple smooth scroll logic for hash links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href && href !== '#') {
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ComplianceCard />
        <Products />
        
        {/* Quality Banner */}
        <div id="quality" className="bg-emerald-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h4 className="text-xl md:text-2xl font-serif font-bold text-gray-800">
              "The Quality Control Department at Cropnex stands as the first and last line of defense in food safety."
            </h4>
            <div className="mt-6 flex flex-col items-center">
              <div className="w-12 h-1 bg-emerald-500 mb-4"></div>
              <p className="font-bold text-gray-900">Rajesh Kumar</p>
              <p className="text-sm text-gray-500">Quality Control Manager</p>
            </div>
          </div>
        </div>

        {/* Contact CTA Section */}
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-serif font-bold mb-8">Ready to partner with an industry leader?</h2>
            <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
              Whether you're looking to source premium agro-goods or become an approved vendor, Cropnex is your trusted gateway to quality.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a 
                href="mailto:contact@cropnexagro.com" 
                className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg"
              >
                Start a Partnership
              </a>
              <button className="inline-flex items-center gap-2 bg-gray-100 text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all">
                Download Brochure
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
