import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" className="bg-slate-50">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Image Side */}
        <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-brand-orange rounded-3xl z-0 hidden md:block"></div>
            <img 
                src="https://i.postimg.cc/GhcZ8HQ8/BGMEA-chief-pushes-digital-advancement-in-Bangladesh-RMG-sector.jpg" 
                alt="Taller de confección Yuly Suplimax" 
                className="relative z-10 rounded-3xl shadow-2xl w-full object-cover h-[400px] md:h-[500px]"
            />
            <div className="absolute bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl z-20 hidden md:block max-w-xs">
                <p className="font-heading font-bold text-4xl text-brand-blue mb-1">20+</p>
                <p className="text-slate-600 font-medium">Años de experiencia transformando ideas.</p>
            </div>
        </div>

        {/* Content Side */}
        <div className="w-full lg:w-1/2">
            <h2 className="text-brand-orange font-bold tracking-wide uppercase text-sm mb-3">Sobre Nosotros</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-6">
                Excelencia en Confección Textil desde hace más de dos décadas
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
                En <span className="font-bold text-brand-navy">{COMPANY_INFO.name}</span>, nos dedicamos a ofrecer soluciones textiles de alta calidad. Situados en el corazón de Santo Domingo, combinamos artesanía tradicional con tecnología moderna como DTF y sublimación digital.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
                Nuestro compromiso no es solo entregar un producto, sino materializar la visión de nuestros clientes, sean emprendedores locales o marcas internacionales.
            </p>

            <ul className="space-y-4">
                {[
                    "Ubicación estratégica en Los Andinos, Santo Domingo.",
                    "Tecnología propia de última generación.",
                    "Atención personalizada para cada proyecto."
                ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="text-brand-cyan shrink-0 mt-1" size={20} />
                        <span className="text-slate-700 font-medium">{item}</span>
                    </li>
                ))}
            </ul>

            <div className="mt-10">
                <a href="#contact" className="text-brand-blue font-bold hover:text-brand-navy border-b-2 border-brand-orange pb-1 inline-block transition-colors">
                    Conoce más sobre nuestra historia
                </a>
            </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;