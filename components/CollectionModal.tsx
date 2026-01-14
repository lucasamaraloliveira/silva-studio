
import React, { useEffect, useState } from 'react';
import { CollectionItem } from '../types';

interface CollectionModalProps {
    item: CollectionItem | null;
    onClose: () => void;
}

const CollectionModal: React.FC<CollectionModalProps> = ({ item, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (item) {
            setIsVisible(true);
            document.body.style.overflow = 'hidden';
        } else {
            setIsVisible(false);
            document.body.style.overflow = 'unset';
        }
    }, [item]);

    if (!item) return null;

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
        >
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div
                className={`relative w-full max-w-5xl bg-white rounded-[32px] overflow-hidden shadow-2xl transition-all duration-700 transform ${isVisible ? 'translate-y-0 scale-100' : 'translate-y-20 scale-95'
                    }`}
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/10 backdrop-blur-md hover:bg-[#ff4d4d] hover:text-white rounded-full flex items-center justify-center transition-all group border border-slate-200 lg:border-none lg:bg-slate-100"
                >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 5L5 15M5 5l10 10" />
                    </svg>
                </button>

                <div className="flex flex-col lg:flex-row h-full max-h-[90vh] overflow-y-auto lg:overflow-hidden">
                    {/* Image Section */}
                    <div className="w-full lg:w-1/2 relative aspect-[4/5] lg:aspect-auto shrink-0">
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent lg:hidden"></div>
                    </div>

                    {/* Text Section */}
                    <div className="w-full lg:w-1/2 p-8 lg:p-12 xl:p-14 flex flex-col justify-center bg-white overflow-y-auto min-h-0">
                        <span className="text-[#ff4d4d] font-bold tracking-[0.3em] uppercase text-[9px] mb-3 block">Arquivo de Design</span>
                        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-display font-extrabold text-slate-900 mb-4 xl:mb-6 leading-tight">
                            {item.title}
                        </h2>
                        <p className="text-slate-500 font-light text-sm lg:text-base mb-6 xl:mb-8 leading-relaxed">
                            {item.description}
                        </p>

                        {item.details && (
                            <div className="space-y-3 xl:space-y-4 mb-8 xl:mb-10">
                                {item.details.map((detail, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <div className="w-1 h-1 bg-[#ff4d4d] rounded-full mt-2 shrink-0"></div>
                                        <p className="text-slate-600 text-[13px] lg:text-sm font-light italic leading-snug">{detail}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="mt-auto pt-6 space-y-4">
                            <a
                                href="/#/whatsapp"
                                className="inline-flex items-center justify-center w-full lg:w-auto bg-[#ff4d4d] text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-slate-900 transition-all shadow-xl shadow-[#ff4d4d]/20 group"
                            >
                                Consultar Disponibilidade
                                <span className="ml-3 group-hover:translate-x-1 transition-transform">→</span>
                            </a>
                            <p className="text-[9px] text-center lg:text-left font-bold text-slate-300 uppercase tracking-widest">Edição Limitada • Peças Numeradas</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CollectionModal;
