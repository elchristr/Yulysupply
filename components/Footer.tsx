import React from 'react';
import { COMPANY_INFO } from '../constants';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand */}
            <div className="space-y-4">
                <h2 className="text-2xl font-heading font-bold text-white">Yuly Suplimax</h2>
                <p className="text-sm leading-relaxed text-slate-400">
                    Expertos en confección textil, impresión y diseño gráfico. Transformando ideas en realidad desde hace más de 20 años en República Dominicana.
                </p>
                <div className="flex gap-4 pt-2">
                    <a href="#" className="hover:text-brand-orange transition-colors"><Facebook size={20} /></a>
                    <a href="#" className="hover:text-brand-orange transition-colors"><Instagram size={20} /></a>
                    <a href="#" className="hover:text-brand-orange transition-colors"><Linkedin size={20} /></a>
                </div>
            </div>

            {/* Links */}
            <div>
                <h3 className="text-white font-bold mb-4">Enlaces Rápidos</h3>
                <ul className="space-y-2 text-sm">
                    <li><a href="#home" className="hover:text-brand-orange transition-colors">Inicio</a></li>
                    <li><a href="#about" className="hover:text-brand-orange transition-colors">Nosotros</a></li>
                    <li><a href="#services" className="hover:text-brand-orange transition-colors">Servicios</a></li>
                    <li><a href="#portfolio" className="hover:text-brand-orange transition-colors">Portafolio</a></li>
                    <li><a href="#contact" className="hover:text-brand-orange transition-colors">Pedir Cotización</a></li>
                </ul>
            </div>

            {/* Services */}
            <div>
                <h3 className="text-white font-bold mb-4">Servicios</h3>
                <ul className="space-y-2 text-sm">
                    <li>Impresión DTF</li>
                    <li>Bordado Computarizado</li>
                    <li>Sublimación Textil</li>
                    <li>Serigrafía</li>
                    <li>Confección de Uniformes</li>
                </ul>
            </div>

            {/* Contact */}
            <div>
                <h3 className="text-white font-bold mb-4">Contacto</h3>
                <ul className="space-y-3 text-sm">
                    <li className="flex items-start gap-3">
                        <span>📍</span>
                        <span>{COMPANY_INFO.address}</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <span>📞</span>
                        <span>{COMPANY_INFO.phone}</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <span>✉️</span>
                        <span>{COMPANY_INFO.email}</span>
                    </li>
                </ul>
            </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Yuly Suplimax. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;