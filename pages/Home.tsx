import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Hero from '../components/Hero';
import CollectionModal from '../components/CollectionModal';
import { CollectionItem, StoreLocation } from '../types';

const COLLECTIONS: CollectionItem[] = [
  {
    id: '1',
    title: 'Edição Monocromo',
    description: 'Minimalismo absoluto em papéis de fibra de bambu e pigmentos orgânicos profundos.',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800',
    details: [
      'Papel de fibra de bambu 180g (Acid-free)',
      'Pigmentos orgânicos extraídos de carvão vegetal',
      'Capa em couro vegano com textura de linho',
      'Edição numerada de 001 a 200'
    ]
  },
  {
    id: '2',
    title: 'Polímeros de Luxo',
    description: 'Instrumentos de escrita em alumínio aeroespacial e acabamento em cerâmica mate.',
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=800',
    details: [
      'Corpo em alumínio série 7000 (aeroespacial)',
      'Acabamento em revestimento cerâmico (Cerakote)',
      'Mecanismo de acionamento magnético proprietário',
      'Compatível com refis padrão internacional G2'
    ]
  },
  {
    id: '3',
    title: 'Papel de Pedra (Stone)',
    description: 'A revolução sustentável: papel impermeável feito de pó de calcário, textura sedosa única.',
    image: 'https://images.unsplash.com/photo-1621600411688-4be93cd68504?auto=format&fit=crop&q=80&w=800',
    details: [
      'Composto por 80% de carbonato de cálcio',
      'Produção sem uso de água ou alvejantes químicos',
      'Resistente a água e rasgos acidentais',
      'Toque macio incomparável com menor atrito na escrita'
    ]
  }
];

const STORES: StoreLocation[] = [
  { city: 'São Paulo Concept', address: 'Av. Europa, 800 - Design District', phone: '(11) 3200-1010' },
  { city: 'Rio Creative Hub', address: 'Ipanema, Rua Garcia d\'Avila, 120', phone: '(21) 2600-2020' },
  { city: 'Curitiba Atelier', address: 'Batel, Design Center, L2', phone: '(41) 3300-3030' }
];

const Home: React.FC = () => {
  const location = useLocation();
  const [selectedItem, setSelectedItem] = React.useState<CollectionItem | null>(null);

  useEffect(() => {
    const state = location.state as { targetId?: string };
    if (state?.targetId) {
      const element = document.getElementById(state.targetId);
      if (element) {
        setTimeout(() => {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }, 100);
      }
      // Clear state to avoid scrolling again on back button etc.
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <div className="bg-white overflow-x-hidden">
      <Hero />

      {/* The Lab */}
      <section id="lab" className="py-16 md:py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <div className="relative">
              <div className="absolute top-0 left-0 w-full h-full bg-[#ff4d4d] -rotate-2 md:-rotate-3 rounded-2xl -z-10 opacity-10"></div>
              <img
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200"
                alt="Processo Criativo"
                className="w-full aspect-[4/3] object-cover rounded-2xl shadow-xl md:shadow-2xl"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-6 md:space-y-8 order-1 lg:order-2">
            <span className="inline-block bg-slate-900 text-white px-3 py-1 text-[9px] md:text-[10px] font-bold tracking-widest uppercase rounded-sm">The Creative Lab</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-tight text-slate-900">Design que se <br /><span className="text-[#ff4d4d]">sente no toque.</span></h2>
            <p className="text-slate-500 leading-relaxed font-light text-lg md:text-xl">
              Deixamos para trás o tradicional para abraçar o experimental. No Silva Studio, cada caderno e cada caneta é um estudo de forma, função e sustentabilidade.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 pt-4">
              <div className="border-l-2 border-[#ff4d4d]/20 pl-4">
                <h4 className="font-bold text-slate-900 text-base md:text-lg">Materiais 100% Circulares</h4>
                <p className="text-xs md:text-sm text-slate-400">Papéis e metais com rastreabilidade total.</p>
              </div>
              <div className="border-l-2 border-[#ff4d4d]/20 pl-4">
                <h4 className="font-bold text-slate-900 text-base md:text-lg">Design Autoral</h4>
                <p className="text-xs md:text-sm text-slate-400">Colaborações com os maiores designers globais.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Edições Section */}
      <section id="edicoes" className="py-16 md:py-32 bg-slate-50 px-6 rounded-t-[30px] md:rounded-t-[100px] -mt-6 md:-mt-10 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-6">
            <div className="max-w-xl">
              <h5 className="text-[#ff4d4d] font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-3 md:mb-4">Curadoria 2025</h5>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 leading-tight">Edições Limitadas <br className="hidden sm:block" /> de Lançamento</h2>
            </div>
            <Link to="/edicoes" className="text-slate-900 font-bold uppercase tracking-tighter text-xs md:text-sm flex items-center gap-2 group">
              Explorar tudo <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center group-hover:bg-[#ff4d4d] group-hover:text-white transition-all shadow-sm">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {COLLECTIONS.map((item) => (
              <div
                key={item.id}
                className="group cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="relative overflow-hidden mb-6 md:mb-8 rounded-2xl md:rounded-3xl aspect-[4/5] sm:aspect-[3/4]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-8">
                    <span className="text-white font-bold uppercase tracking-widest text-[9px] md:text-[10px]">Saiba Mais</span>
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-2 md:mb-3 text-slate-900 group-hover:text-[#ff4d4d] transition-colors">{item.title}</h3>
                <p className="text-slate-500 font-light text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Collection Modal */}
        <CollectionModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      </section>

      {/* Creative Studios */}
      <section id="estudios" className="py-16 md:py-32 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-24">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-slate-900 mb-6">Explore nossos <br /><span className="italic text-slate-100" style={{ WebkitTextStroke: '1px #0f172a' }}>Espaços Criativos.</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t md:border-t-0 md:border-l border-slate-100">
            {STORES.map((store, idx) => (
              <Link
                key={idx}
                to="/unidades"
                className="p-8 md:p-12 border-b md:border-r border-slate-100 hover:bg-slate-900 hover:text-white transition-all duration-700 group cursor-crosshair block"
              >
                <span className="text-[#ff4d4d] font-bold text-xs mb-6 md:mb-8 block">0{idx + 1}</span>
                <h4 className="text-2xl md:text-3xl font-display font-bold mb-4 md:mb-6">{store.city}</h4>
                <p className="font-light text-slate-400 text-xs md:text-sm mb-8 md:mb-12 leading-relaxed group-hover:text-slate-300">
                  {store.address}
                </p>
                <div className="flex flex-row items-center md:flex-col md:items-start justify-between md:justify-start gap-4">
                  <span className="text-xs md:text-sm font-bold tracking-widest uppercase">{store.phone}</span>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-slate-200 group-hover:border-[#ff4d4d] flex items-center justify-center transition-all group-hover:translate-x-2">
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.16666 10H15.8333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M10 4.16666L15.8333 10L10 15.8333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="py-16 md:py-32 bg-slate-900 text-white px-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#ff4d4d] opacity-5 -skew-x-12 translate-x-20 hidden lg:block"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 relative z-10">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold mb-8 md:mb-12 leading-none">Crie seu <br /><span className="text-[#ff4d4d]">projeto único.</span></h2>
            <p className="text-slate-400 font-light leading-relaxed mb-8 md:mb-12 text-lg md:text-xl max-w-md">
              Seja para edições customizadas ou parcerias de design, nosso time de curadores está pronto para transformar sua visão em realidade física.
            </p>
            <div className="space-y-6 md:space-y-8">
              <div className="group cursor-pointer inline-block">
                <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-slate-500 mb-1 md:mb-2">Email Studio</p>
                <p className="text-lg md:text-2xl font-display group-hover:text-[#ff4d4d] transition-colors underline decoration-[#ff4d4d]/30 break-all">hello@silvastudio.co</p>
              </div>
              <div className="group cursor-pointer block">
                <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-slate-500 mb-1 md:mb-2">WhatsApp Direct</p>
                <p className="text-lg md:text-2xl font-display group-hover:text-[#ff4d4d] transition-colors underline decoration-[#ff4d4d]/30">+55 11 99900-1010</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-10 md:p-12 rounded-[24px] md:rounded-[40px] text-slate-900 shadow-2xl">
            <h4 className="text-xl md:text-2xl font-display font-bold mb-6 md:mb-8">Briefing Inicial</h4>
            <form className="space-y-6 md:space-y-8">
              <div className="space-y-1 border-b border-slate-100 pb-2">
                <input type="text" placeholder="Como devemos chamar você?" className="w-full bg-transparent border-none focus:ring-0 text-xs md:text-sm py-2 placeholder:text-slate-300 font-medium" />
              </div>
              <div className="space-y-1 border-b border-slate-100 pb-2">
                <input type="email" placeholder="Seu email para contato" className="w-full bg-transparent border-none focus:ring-0 text-xs md:text-sm py-2 placeholder:text-slate-300 font-medium" />
              </div>
              <div className="space-y-4">
                <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-slate-400">O que você busca?</p>
                <div className="flex flex-wrap gap-2">
                  {['Customização', 'Design Lab', 'Presentes Premium'].map(tag => (
                    <button key={tag} type="button" className="px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-slate-100 text-[9px] md:text-[10px] font-bold uppercase hover:bg-slate-900 hover:text-white transition-all">
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
              <button className="w-full bg-[#ff4d4d] hover:bg-slate-900 text-white font-bold uppercase tracking-widest py-4 md:py-5 rounded-xl md:rounded-2xl text-[10px] md:text-xs transition-all transform hover:-translate-y-1 shadow-lg shadow-[#ff4d4d]/20">
                Iniciar Conversa
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
