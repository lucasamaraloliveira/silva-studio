
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const STORES = [
    {
        id: 1,
        city: 'São Paulo Concept',
        address: 'Av. Europa, 800 - Design District',
        phone: '(11) 3200-1010',
        lat: -23.5709,
        lng: -46.6775,
        description: 'Nossa flagship store, onde a arquitetura brutalista encontra o minimalismo japonês.'
    },
    {
        id: 2,
        city: 'Rio Creative Hub',
        address: 'Ipanema, Rua Garcia d\'Avila, 120',
        phone: '(21) 2600-2020',
        lat: -22.9836,
        lng: -43.2045,
        description: 'Um refúgio tropical para mentes criativas, localizado no coração de Ipanema.'
    },
    {
        id: 3,
        city: 'Curitiba Atelier',
        address: 'Batel, Design Center, L2',
        phone: '(41) 3300-3030',
        lat: -25.4431,
        lng: -49.2789,
        description: 'Focado em processos artesanais e customização individual de ferramentas de escrita.'
    }
];

const Units: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <span className="text-[#ff4d4d] font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4 block">Nossa Presença</span>
                    <h1 className="text-4xl md:text-7xl font-display font-extrabold text-slate-900 leading-tight">Estúdios <br /><span className="italic text-slate-100" style={{ WebkitTextStroke: '1px #0f172a' }}>Pelo Brasil.</span></h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* List Section */}
                    <div className="space-y-8">
                        {STORES.map((store) => (
                            <div
                                key={store.id}
                                className="bg-white p-8 md:p-10 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-500 group border border-slate-100"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <span className="text-[#ff4d4d] font-bold text-xs mb-2 block">0{store.id}</span>
                                        <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 group-hover:text-[#ff4d4d] transition-colors">{store.city}</h2>
                                    </div>
                                    <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#ff4d4d] group-hover:text-white transition-all">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                    </div>
                                </div>

                                <p className="text-slate-500 font-light mb-8 leading-relaxed max-w-md">
                                    {store.description}
                                </p>

                                <div className="space-y-4 border-t border-slate-50 pt-8">
                                    <div className="flex items-center gap-4 text-slate-600">
                                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center shrink-0">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
                                        </div>
                                        <p className="text-xs md:text-sm font-medium">{store.address}</p>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-600">
                                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center shrink-0">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                        </div>
                                        <p className="text-xs md:text-sm font-bold tracking-widest">{store.phone}</p>
                                    </div>
                                </div>

                                <div className="mt-10 flex gap-4">
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${store.lat},${store.lng}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 bg-slate-900 text-white text-center py-4 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-[#ff4d4d] transition-all"
                                    >
                                        Google Maps
                                    </a>
                                    <Link
                                        to="/whatsapp"
                                        className="flex-1 border border-slate-200 text-slate-900 text-center py-4 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-slate-50 transition-all"
                                    >
                                        Agendar Visita
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Map Preview Section */}
                    <div className="hidden lg:block sticky top-32 h-[calc(100vh-160px)]">
                        <div className="w-full h-full bg-slate-900 rounded-[40px] overflow-hidden relative shadow-2xl border border-white/10">
                            {/* Stylized Abstract Map Background */}
                            <div className="absolute inset-0 opacity-20">
                                <svg width="100%" height="100%" viewBox="0 0 800 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="400" cy="400" r="300" stroke="white" strokeWidth="0.5" />
                                    <circle cx="400" cy="400" r="500" stroke="white" strokeWidth="0.5" />
                                    <line x1="0" y1="400" x2="800" y2="400" stroke="white" strokeWidth="0.5" />
                                    <line x1="400" y1="0" x2="400" y2="1200" stroke="white" strokeWidth="0.5" />
                                    <path d="M100 100L700 1100" stroke="white" strokeWidth="0.5" strokeDasharray="10 10" />
                                    <path d="M700 100L100 1100" stroke="white" strokeWidth="0.5" strokeDasharray="10 10" />
                                </svg>
                            </div>

                            {/* Pins */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="relative w-full h-full">
                                    {/* SP */}
                                    <div className="absolute top-[45%] left-[60%] group cursor-pointer">
                                        <div className="w-4 h-4 bg-[#ff4d4d] rounded-full animate-ping absolute"></div>
                                        <div className="w-4 h-4 bg-[#ff4d4d] rounded-full relative shadow-lg shadow-[#ff4d4d]/50"></div>
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                            <p className="text-[10px] font-bold text-slate-900 uppercase">São Paulo Concept</p>
                                        </div>
                                    </div>
                                    {/* Rio */}
                                    <div className="absolute top-[52%] left-[68%] group cursor-pointer">
                                        <div className="w-4 h-4 bg-[#ff4d4d] rounded-full animate-ping absolute"></div>
                                        <div className="w-4 h-4 bg-[#ff4d4d] rounded-full relative shadow-lg shadow-[#ff4d4d]/50"></div>
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                            <p className="text-[10px] font-bold text-slate-900 uppercase">Rio Creative Hub</p>
                                        </div>
                                    </div>
                                    {/* Curitiba */}
                                    <div className="absolute top-[65%] left-[55%] group cursor-pointer">
                                        <div className="w-4 h-4 bg-[#ff4d4d] rounded-full animate-ping absolute"></div>
                                        <div className="w-4 h-4 bg-[#ff4d4d] rounded-full relative shadow-lg shadow-[#ff4d4d]/50"></div>
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                            <p className="text-[10px] font-bold text-slate-900 uppercase">Curitiba Atelier</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute bottom-12 left-12 right-12 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[24px]">
                                <h4 className="text-white font-display font-bold text-xl mb-2">Presença Global, <br />Atendimento Local</h4>
                                <p className="text-slate-400 text-xs font-light leading-relaxed">
                                    Nossos espaços são projetados para oferecer uma experiência tátil completa com nossas coleções.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Units;
