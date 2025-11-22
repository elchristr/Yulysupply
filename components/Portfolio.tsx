import React from 'react';
import SectionWrapper from './SectionWrapper';
import { PORTFOLIO_ITEMS } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <SectionWrapper id="portfolio" className="bg-white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div className="max-w-2xl">
            <h2 className="text-brand-orange font-bold tracking-wide uppercase text-sm mb-3">Portafolio</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy">Nuestros Trabajos Recientes</h3>
        </div>
        <a href="#contact" className="text-slate-600 hover:text-brand-blue font-medium transition-colors">
            Ver todos los proyectos &rarr;
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PORTFOLIO_ITEMS.map((item) => (
            <div key={item.id} className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer">
                <img 
                    src={item.imageUrl} 
                    alt={item.category} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-brand-orange text-xs font-bold uppercase tracking-wider mb-1">Proyecto</span>
                    <h4 className="text-white text-lg font-bold">{item.category}</h4>
                </div>
            </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Portfolio;