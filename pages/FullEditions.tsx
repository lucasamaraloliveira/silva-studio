
import React, { useState, useEffect } from 'react';
import CollectionModal from '../components/CollectionModal';
import { CollectionItem } from '../types';

const ALL_COLLECTIONS: CollectionItem[] = [
    {
        id: '1',
        title: 'Edição Monocromo',
        description: 'Minimalismo absoluto em papéis de fibra de bambu e pigmentos orgânicos profundos.',
        image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800',
        details: ['Papel de fibra de bambu 180g', 'Pigmentos de carvão vegetal', 'Capa em couro vegano', 'Edição numerada']
    },
    {
        id: '2',
        title: 'Polímeros de Luxo',
        description: 'Instrumentos de escrita em alumínio aeroespacial e acabamento em cerâmica mate.',
        image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=800',
        details: ['Alumínio série 7000', 'Revestimento Cerakote', 'Mecanismo magnético', 'Refis G2']
    },
    {
        id: '3',
        title: 'Papel de Pedra (Stone)',
        description: 'A revolução sustentável: papel impermeável feito de pó de calcário, textura sedosa única.',
        image: 'https://images.unsplash.com/photo-1621600411688-4be93cd68504?auto=format&fit=crop&q=80&w=800',
        details: ['80% Carbonato de Cálcio', 'Produção eco-friendly', 'Resistente a água', 'Textura ultra-macia']
    },
    {
        id: '4',
        title: 'Lote Indigo Terrestre',
        description: 'Tintura manual com extratos vegetais em papéis de gramatura superior.',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800',
        details: ['Pigmento Indigo Natural', 'Papel 250g prensado a frio', 'Acabamento em bordas cruas', 'Secagem lenta em estufa']
    },
    {
        id: '5',
        title: 'Obsidiana Minimal',
        description: 'A profundidade do preto absoluto em ferramentas de organização semântica.',
        image: 'https://images.unsplash.com/photo-1516414447565-b14be0adf13e?auto=format&fit=crop&q=80&w=800',
        details: ['Papel preto tingido na massa', 'Impressão em Hot Stamping prata', 'Capa rígida Soft Touch', 'Marcadores em cetim']
    },
    {
        id: '6',
        title: 'Linho RAW',
        description: 'A textura orgânica do linho belga aplicada a encadernações contemporâneas.',
        image: 'https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&q=80&w=800',
        details: ['Linho 100% natural', 'Costura aparente manual', 'Papel reciclado premium', 'Refis intercambiáveis']
    },
    {
        id: '7',
        title: 'Bronze Industrial',
        description: 'A força do metal com a leveza do design minimalista em estojos exclusivos.',
        image: 'https://images.unsplash.com/photo-1512149177596-f817c7ef5d4c?auto=format&fit=crop&q=80&w=800',
        details: ['Exterior em Bronze escovado', 'Interior em veludo antitático', 'Trava de precisão', 'Patina natural com o tempo']
    },
    {
        id: '8',
        title: 'Cimento & Fibra',
        description: 'Experimentalismo material: capas que utilizam compósitos de concreto e celulose.',
        image: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=800',
        details: ['Capa em concreto flexível', 'Papel Kraft 120g', 'Alta durabilidade', 'Peças únicas por padrão de cura']
    }
];

const ITEMS_PER_PAGE = 6;

const FullEditions: React.FC = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentPage]);

    const totalPages = Math.ceil(ALL_COLLECTIONS.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentItems = ALL_COLLECTIONS.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    return (
        <div className="min-h-screen bg-white pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <span className="text-[#ff4d4d] font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4 block">Catálogo Completo</span>
                    <h1 className="text-4xl md:text-7xl font-display font-extrabold text-slate-900 leading-tight">Todas as <br /><span className="italic text-slate-100" style={{ WebkitTextStroke: '1px #0f172a' }}>Edições.</span></h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-20">
                    {currentItems.map((item) => (
                        <div
                            key={item.id}
                            className="group cursor-pointer"
                            onClick={() => setSelectedItem(item)}
                        >
                            <div className="relative overflow-hidden mb-6 rounded-2xl md:rounded-3xl aspect-[4/5]">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                                    <span className="text-white font-bold uppercase tracking-widest text-[10px]">Ver Detalhes</span>
                                </div>
                            </div>
                            <h3 className="text-2xl font-display font-bold mb-3 text-slate-900 group-hover:text-[#ff4d4d] transition-colors">{item.title}</h3>
                            <p className="text-slate-500 font-light text-sm leading-relaxed">{item.description}</p>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-4">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className={`w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center transition-all ${currentPage === 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-slate-900 hover:text-white'
                                }`}
                            aria-label="Página Anterior"
                        >
                            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 10H5M10 15l-5-5 5-5" />
                            </svg>
                        </button>

                        <div className="flex gap-2">
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button
                                    key={i + 1}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`w-12 h-12 rounded-full font-bold text-xs transition-all ${currentPage === i + 1
                                        ? 'bg-[#ff4d4d] text-white shadow-lg shadow-[#ff4d4d]/20'
                                        : 'hover:bg-slate-100 text-slate-400'
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className={`w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center transition-all ${currentPage === totalPages ? 'opacity-30 cursor-not-allowed' : 'hover:bg-slate-900 hover:text-white'
                                }`}
                            aria-label="Próxima Página"
                        >
                            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 10h10M10 5l5 5-5 5" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            <CollectionModal
                item={selectedItem}
                onClose={() => setSelectedItem(null)}
            />
        </div>
    );
};

export default FullEditions;
