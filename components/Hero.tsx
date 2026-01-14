
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-start overflow-hidden bg-slate-900">
      {/* Background with abstract geometric overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&q=80&w=2574" 
          alt="Modern Stationery Design Concept" 
          className="w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
        <div className="absolute top-1/4 -right-20 w-64 h-64 md:w-96 md:h-96 bg-[#ff4d4d] rounded-full blur-[80px] md:blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 -left-20 w-56 h-56 md:w-80 md:h-80 bg-blue-500 rounded-full blur-[70px] md:blur-[100px] opacity-10"></div>
      </div>

      <div className="relative z-10 px-6 sm:px-12 md:px-20 max-w-5xl pt-20 pb-10">
        <span className="text-[#ff4d4d] font-bold tracking-[0.3em] sm:tracking-[0.5em] uppercase text-[10px] sm:text-xs mb-4 sm:mb-6 block animate-bounce">Novo Luxo Criativo</span>
        <h1 className="text-white text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-display font-extrabold mb-6 sm:mb-8 leading-[1] md:leading-[0.9] opacity-0 animate-[fadeIn_1s_ease-out_forwards]">
          IDEIAS <br /> 
          <span className="text-transparent border-b-2 sm:border-b-4 border-[#ff4d4d] italic" style={{WebkitTextStroke: '1px white'}}>TÁTEIS.</span>
        </h1>
        <p className="text-white text-lg sm:text-xl md:text-2xl font-medium max-w-2xl mb-8 sm:mb-12 leading-relaxed opacity-0 animate-[fadeIn_1s_ease-out_0.5s_forwards]">
          Silva Studio: onde a <span className="text-[#ff4d4d]">sofisticação</span> encontra a experimentação. Papelaria de vanguarda para quem <span className="text-[#ff4d4d]">redefine o amanhã.</span>
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 opacity-0 animate-[fadeIn_1s_ease-out_1s_forwards]">
          <a 
            href="#edicoes" 
            className="bg-white hover:bg-[#ff4d4d] hover:text-white text-slate-900 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 font-bold tracking-tighter uppercase text-xs sm:text-sm text-center"
          >
            Ver Catálogo 2.5
          </a>
          <a 
            href="#lab" 
            className="border border-white/20 hover:border-white text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 font-bold tracking-tighter uppercase text-xs sm:text-sm backdrop-blur-md text-center"
          >
            Manifesto Silva
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
