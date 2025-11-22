import React from 'react';
import SectionWrapper from './SectionWrapper';
import { MessageSquare, FileSearch, Shirt, Truck } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Consulta Inicial',
    description: 'Contáctanos con tu idea o diseño. Definimos telas, técnicas y cantidades.',
    icon: MessageSquare,
  },
  {
    id: 2,
    title: 'Cotización y Aprobación',
    description: 'Recibes un presupuesto detallado y una vista previa digital para validar el diseño.',
    icon: FileSearch,
  },
  {
    id: 3,
    title: 'Producción',
    description: 'Nuestro equipo experto inicia la confección e impresión con estrictos controles de calidad.',
    icon: Shirt,
  },
  {
    id: 4,
    title: 'Entrega Puntual',
    description: 'Recibes tus productos terminados en nuestro local o vía envío, listos para usar.',
    icon: Truck,
  },
];

const Process: React.FC = () => {
  return (
    <SectionWrapper id="process" className="bg-slate-50">
      <div className="text-center mb-16">
        <h2 className="text-brand-orange font-bold tracking-wide uppercase text-sm mb-3">Cómo Trabajamos</h2>
        <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy">Tu Proyecto en 4 Pasos Simples</h3>
      </div>

      <div className="relative">
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-200 -z-0 transform translate-y-1/2"></div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.id} className="group flex flex-col items-center text-center">
                {/* Icon Circle */}
                <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-100 flex items-center justify-center mb-6 shadow-sm group-hover:border-brand-orange group-hover:scale-110 transition-all duration-300 relative">
                  <div className="bg-brand-orange/10 w-full h-full absolute rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                  <Icon size={32} className="text-brand-navy group-hover:text-brand-orange transition-colors relative z-10" />
                  
                  {/* Number Badge */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-navy text-white rounded-full flex items-center justify-center font-bold text-sm border-2 border-white">
                    {step.id}
                  </div>
                </div>

                {/* Content */}
                <h4 className="text-xl font-bold text-brand-navy mb-3">{step.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed px-2">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Process;