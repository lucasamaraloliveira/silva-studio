
import React from 'react';
import { Link } from 'react-router-dom';

const WhatsAppButton: React.FC = () => {
  return (
    <Link
      to="/whatsapp"
      className="fixed bottom-8 right-4 sm:bottom-10 sm:right-10 z-40 bg-slate-900 hover:bg-[#ff4d4d] text-white w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full transition-all duration-500 shadow-2xl group border border-white/10"
      aria-label="Falar com o Studio"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" className="sm:w-6 sm:h-6 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 16 16">
        <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326z"/>
      </svg>
    </Link>
  );
};

export default WhatsAppButton;
