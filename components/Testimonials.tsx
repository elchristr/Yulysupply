import React from 'react';
import SectionWrapper from './SectionWrapper';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <SectionWrapper className="bg-slate-50">
      <div className="text-center mb-16">
        <h2 className="text-brand-orange font-bold tracking-wide uppercase text-sm mb-3">Testimonios</h2>
        <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy">Lo que dicen nuestros clientes</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
                <Quote className="text-brand-cyan/30 mb-4" size={40} />
                <p className="text-slate-600 italic mb-6 flex-grow">"{testimonial.text}"</p>
                <div className="border-t border-slate-100 pt-4">
                    <p className="font-bold text-brand-navy">{testimonial.name}</p>
                    <p className="text-xs text-slate-400 uppercase tracking-wide">{testimonial.role}</p>
                </div>
            </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Testimonials;