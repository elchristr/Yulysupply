import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="sticky top-0 z-0 w-full h-screen min-h-[650px] flex items-center justify-center overflow-hidden bg-brand-navy">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.postimg.cc/xjKXjFxC/India-s-garment-worker-woes-blunt-tariff-edge.jpg"
          alt="Textile Workshop Background" 
          className="w-full h-full object-cover"
        />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-brand-navy/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center lg:text-left pt-20">
        <div className="lg:w-2/3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-sm font-semibold mb-6 animate-fade-in">
                <Sparkles size={16} />
                <span>Más de 20 años de experiencia</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
                Transformamos tus ideas en <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-blue-400">prendas de calidad</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl lg:mx-0 mx-auto leading-relaxed">
                Especialistas en impresión DTF, bordado, sublimación y confección textil en Santo Domingo. Tu socio confiable para producciones locales e internacionales.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a 
                    href="#contact" 
                    className="flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition-all transform hover:-translate-y-1 shadow-lg shadow-brand-orange/30"
                >
                    Solicitar Cotización Gratis
                    <ArrowRight size={20} />
                </a>
                <a 
                    href="#portfolio" 
                    className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
                >
                    Ver Nuestros Trabajos
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;