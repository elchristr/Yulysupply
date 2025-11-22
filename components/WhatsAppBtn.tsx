import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const WhatsAppBtn: React.FC = () => {
  return (
    <a
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg shadow-green-500/40 hover:scale-110 hover:bg-green-600 transition-all duration-300 animate-bounce-subtle"
      aria-label="Chat en WhatsApp"
    >
      <MessageCircle size={32} fill="white" />
      <span className="absolute right-full mr-3 bg-white text-slate-800 px-3 py-1 rounded-lg text-xs font-bold shadow-sm opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        ¡Chatea con nosotros!
      </span>
    </a>
  );
};

export default WhatsAppBtn;