
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const WhatsAppRedirect: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-12 md:pb-20 px-4 sm:px-6 flex flex-col items-center justify-center bg-slate-50">
      <div className="max-w-2xl w-full text-center space-y-6 md:space-y-8 bg-white p-8 md:p-12 shadow-sm rounded-3xl border border-slate-100">
        <div className="flex flex-col items-center mb-6 md:mb-10">
          <div className="w-10 h-10 bg-[#ff4d4d] rounded-full flex items-center justify-center text-white font-bold mb-3">S</div>
          <span className="text-xl md:text-2xl font-display font-extrabold tracking-tighter text-slate-900">SILVA STUDIO</span>
          <span className="text-[9px] md:text-[10px] tracking-[0.3em] font-bold uppercase text-slate-400">Concierge Privé</span>
        </div>

        {loading ? (
          <div className="space-y-6 py-10">
            <div className="w-10 h-10 border-2 border-[#ff4d4d] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <h2 className="text-xl md:text-2xl font-display font-bold">Iniciando protocolo de conexão...</h2>
            <p className="text-slate-500 font-light text-sm">Validando disponibilidade do curador especialista.</p>
          </div>
        ) : (
          <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" className="text-green-500" viewBox="0 0 16 16">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326z" />
              </svg>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 leading-tight">Canal de Atendimento <br />Direto Estabelecido</h2>
            <p className="text-slate-600 font-light text-base md:text-lg">
              Clique abaixo para ser redirecionado ao atendimento via WhatsApp.
            </p>

            <div className="flex flex-col space-y-4 pt-4 md:pt-6">
              <a
                href="https://wa.me/5511999001010?text=Olá,%20gostaria%20de%20iniciar%20um%20projeto%20com%20o%20Silva%20Studio."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-slate-900 text-white font-bold uppercase tracking-[0.2em] py-4 md:py-5 px-6 md:px-10 rounded-2xl text-xs transition-all shadow-xl shadow-green-500/20"
              >
                Abrir WhatsApp
              </a>
              <Link to="/" className="text-slate-400 hover:text-[#ff4d4d] text-[10px] font-bold uppercase tracking-widest transition-colors py-4">
                Voltar ao Studio
              </Link>
            </div>
          </div>
        )}

        <div className="mt-12 md:mt-16 pt-8 border-t border-slate-50 italic text-slate-300 text-xs font-medium">
          "A precisão do design, a velocidade do digital."
        </div>
      </div>
    </div>
  );
};

export default WhatsAppRedirect;
