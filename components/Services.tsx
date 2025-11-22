import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SERVICES } from '../constants';
import { Printer, Scissors, Layers, PenTool, Shirt, MousePointer2 } from 'lucide-react';

// Helper to dynamic icon rendering
const IconMap: Record<string, React.FC<any>> = {
    Printer: Printer,
    Needle: MousePointer2, // Using placeholder as specific Needle icon might not exist in basic lucide set, simplified
    Shirt: Shirt,
    Layers: Layers,
    Scissors: Scissors,
    PenTool: PenTool
};

const Services: React.FC = () => {
  return (
    <SectionWrapper id="services" className="bg-white">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-brand-orange font-bold tracking-wide uppercase text-sm mb-3">Nuestros Servicios</h2>
        <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-4">Soluciones Textiles Integrales</h3>
        <p className="text-slate-600">
          Ofrecemos una gama completa de servicios de personalización y confección para llevar tu marca al siguiente nivel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => {
            const Icon = IconMap[service.iconName] || Layers;
            return (
                <div 
                    key={service.id}
                    className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:border-brand-cyan/30 transition-all duration-300 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-cyan/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 group-hover:bg-brand-cyan/10" />
                    
                    <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                        <Icon size={28} strokeWidth={1.5} />
                    </div>
                    
                    <h4 className="text-xl font-bold text-brand-navy mb-3">{service.title}</h4>
                    <p className="text-slate-600 leading-relaxed text-sm">
                        {service.description}
                    </p>
                </div>
            );
        })}
      </div>
    </SectionWrapper>
  );
};

export default Services;