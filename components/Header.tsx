import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative h-10 w-10 overflow-hidden rounded bg-white/10">
             <img 
               src={COMPANY_INFO.logoUrl} 
               alt="Yuly Suplimax Logo" 
               className="h-full w-full object-contain"
             />
          </div>
          <span className={`text-xl font-heading font-bold ${isScrolled ? 'text-brand-navy' : 'text-white'}`}>
            Yuly Suplimax
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-brand-orange ${
                isScrolled ? 'text-slate-700' : 'text-slate-200'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a 
            href="#contact" 
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all transform hover:scale-105 ${
              isScrolled 
                ? 'bg-brand-orange text-white hover:bg-orange-700' 
                : 'bg-white text-brand-navy hover:bg-slate-100'
            }`}
          >
            Demander un devis
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 rounded-md"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-slate-900' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-slate-900' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 animate-fade-in-down">
          <div className="flex flex-col p-4 gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-800 font-medium py-2 border-b border-gray-50 hover:text-brand-orange"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="mt-2 flex items-center justify-center gap-2 bg-brand-orange text-white py-3 rounded-lg font-bold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Phone size={18} />
              Solicitar Cotización
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;