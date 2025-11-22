import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { COMPANY_INFO, SERVICE_TYPES_OPTIONS } from '../constants';
import { MapPin, Phone, Mail, Wand2, Loader2 } from 'lucide-react';
import { ContactFormState } from '../types';
import { generateMessageSuggestion } from '../services/geminiService';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    phone: '',
    serviceType: SERVICE_TYPES_OPTIONS[0],
    message: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAiSuggest = async () => {
    if (!formData.name) {
        alert("Por favor, ingresa tu nombre primero para personalizar el mensaje.");
        return;
    }
    setIsGenerating(true);
    const suggestion = await generateMessageSuggestion(formData.name, formData.serviceType, "Deseo detalles sobre precios y tiempos.");
    setFormData(prev => ({ ...prev, message: suggestion }));
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle the form submission logic
    alert("Gracias por tu mensaje. Nos pondremos en contacto pronto.");
    console.log(formData);
  };

  return (
    <SectionWrapper id="contact" className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Contact Info & Form */}
        <div>
            <div className="mb-10">
                <h2 className="text-brand-orange font-bold tracking-wide uppercase text-sm mb-3">Contáctanos</h2>
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-4">Solicita tu Cotización</h3>
                <p className="text-slate-600">
                    Completa el formulario a continuación y nuestro equipo te responderá a la brevedad posible con un presupuesto personalizado.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Nombre Completo</label>
                        <input 
                            type="text" 
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none transition-all"
                            placeholder="Juan Pérez"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Teléfono</label>
                        <input 
                            type="tel" 
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none transition-all"
                            placeholder="+1 (829) ..."
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                        <input 
                            type="email" 
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none transition-all"
                            placeholder="correo@ejemplo.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Tipo de Servicio</label>
                        <select 
                            name="serviceType"
                            value={formData.serviceType}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none transition-all"
                        >
                            {SERVICE_TYPES_OPTIONS.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-end mb-2">
                        <label className="block text-sm font-medium text-slate-700">Mensaje</label>
                        <button 
                            type="button" 
                            onClick={handleAiSuggest}
                            disabled={isGenerating}
                            className="text-xs flex items-center gap-1 text-brand-blue hover:text-brand-navy transition-colors font-medium"
                        >
                            {isGenerating ? <Loader2 size={12} className="animate-spin" /> : <Wand2 size={12} />}
                            {isGenerating ? 'Redactando...' : 'Sugerir mensaje con IA'}
                        </button>
                    </div>
                    <textarea 
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none transition-all resize-none"
                        placeholder="Describe tu proyecto, cantidades y fecha de entrega deseada..."
                    ></textarea>
                </div>

                <button 
                    type="submit"
                    className="w-full bg-brand-orange text-white font-bold py-4 rounded-lg hover:bg-orange-700 transition-all transform active:scale-[0.98] shadow-lg shadow-brand-orange/20"
                >
                    Enviar Solicitud
                </button>
            </form>
        </div>

        {/* Sidebar Info & Map */}
        <div className="space-y-8">
            {/* Info Cards */}
            <div className="bg-brand-navy text-white p-8 rounded-2xl shadow-xl">
                <h4 className="text-xl font-bold mb-6">Información de Contacto</h4>
                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-white/10 rounded-lg">
                            <MapPin className="text-brand-cyan" size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Dirección</p>
                            <p className="font-medium">{COMPANY_INFO.address}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-white/10 rounded-lg">
                            <Phone className="text-brand-cyan" size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Teléfono</p>
                            <p className="font-medium">{COMPANY_INFO.phone}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-white/10 rounded-lg">
                            <Mail className="text-brand-cyan" size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Email</p>
                            <p className="font-medium">{COMPANY_INFO.email}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Google Map */}
            <div className="h-64 lg:h-80 w-full rounded-2xl overflow-hidden shadow-md border border-slate-200 relative">
                <iframe 
                    src={COMPANY_INFO.mapEmbedUrl}
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Yuly Suplimax Location"
                ></iframe>
            </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;