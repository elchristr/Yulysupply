import React from 'react';
import SectionWrapper from './SectionWrapper';
import { WHY_CHOOSE_US } from '../constants';
import { CheckCircle } from 'lucide-react';

const WhyUs: React.FC = () => {
  return (
    <SectionWrapper id="why-us" className="bg-white relative z-10">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
        
        {/* Content Side */}
        <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <div className="mb-10">
                <h2 className="text-brand-orange font-bold tracking-wide uppercase text-sm mb-3">¿Por qué elegirnos?</h2>
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-4">La diferencia está en los detalles</h3>
                <p className="text-slate-600 leading-relaxed">
                    En un mercado competitivo, nos destacamos por nuestra dedicación a la calidad y la puntualidad. Combinamos tecnología de punta con un equipo humano apasionado por la excelencia textil.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
                {WHY_CHOOSE_US.map((item, index) => (
                    <div key={index} className="flex gap-3 items-start p-4 rounded-xl bg-slate-50 hover:bg-white hover:shadow-md border border-transparent hover:border-slate-100 transition-all duration-300">
                        <div className="shrink-0 mt-1">
                            <CheckCircle size={24} className="text-brand-orange" />
                        </div>
                        <div>
                            <h4 className="font-bold text-brand-navy text-lg mb-1">{item.title}</h4>
                            <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Image Side */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
             <div className="absolute -right-4 -bottom-4 w-3/4 h-3/4 bg-brand-cyan/5 rounded-3xl -z-10"></div>
             <div className="absolute -left-8 -top-8 w-32 h-32 bg-brand-orange/5 rounded-full -z-10 blur-2xl"></div>
             <img 
                src="https://i.postimg.cc/43CPc0gB/Slump-in-Industrial-production-in-Bangladesh-amid-growing-gas-crisis.jpg" 
                alt="Producción textil de alta calidad" 
                className="rounded-2xl shadow-xl w-full object-cover h-[400px] md:h-[550px] border-4 border-white"
             />
             <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur p-5 rounded-xl shadow-lg border-l-4 border-brand-orange">
                <p className="text-brand-navy font-bold text-sm md:text-base">
                    "Garantizamos estándares internacionales en cada pedido, sin importar el volumen."
                </p>
             </div>
        </div>

      </div>
    </SectionWrapper>
  );
};

export default WhyUs;