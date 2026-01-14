
import React, { useEffect } from 'react';

const Cookies: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <span className="text-[#ff4d4d] font-bold tracking-widest uppercase text-[10px] mb-4 block">Transparência</span>
                <h1 className="text-4xl md:text-6xl font-display font-extrabold text-slate-900 mb-12">Política de <br /><span className="italic text-[#ff4d4d]">Cookies</span></h1>

                <div className="prose prose-slate prose-lg max-w-none space-y-8 text-slate-600 font-light">
                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">O que são Cookies?</h2>
                        <p>
                            Cookies são pequenos arquivos de texto armazenados no seu navegador para melhorar sua experiência de navegação e nos ajudar a entender como você interage com o nosso estúdio digital.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">Como utilizamos?</h2>
                        <p>
                            Utilizamos cookies para:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Lembrar suas preferências de navegação;</li>
                            <li>Analisar o tráfego do site para melhorar nosso design lab;</li>
                            <li>Garantir que as animações e transições funcionem de forma otimizada.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">Gerenciamento</h2>
                        <p>
                            Você pode desativar os cookies nas configurações do seu navegador a qualquer momento, embora isso possa afetar a experiência visual e interativa do site.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Cookies;
