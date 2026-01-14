
import React, { useEffect } from 'react';

const Terms: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <span className="text-[#ff4d4d] font-bold tracking-widest uppercase text-[10px] mb-4 block">Jurídico</span>
                <h1 className="text-4xl md:text-6xl font-display font-extrabold text-slate-900 mb-12">Termos de <br /><span className="italic text-[#ff4d4d]">Serviço</span></h1>

                <div className="prose prose-slate prose-lg max-w-none space-y-8 text-slate-600 font-light">
                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">1. Aceitação dos Termos</h2>
                        <p>
                            Ao utilizar este site e solicitar nossos serviços de design lab ou produtos de edição limitada, você concorda em cumprir estes termos e condições.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">2. Propriedade Intelectual</h2>
                        <p>
                            Todos os designs, texturas, conceitos e produtos exibidos no Silva Creative Studio são de propriedade exclusiva do estúdio, protegidos pelas leis de direitos autorais internacionais.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">3. Produtos de Edição Limitada</h2>
                        <p>
                            Devido à natureza artesanal e exclusiva de nossas edições (como a Monocromo e Stone), pequenas variações de textura e cor são esperadas e fazem parte da autenticidade de cada peça.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">4. Cancelamentos e Retornos</h2>
                        <p>
                            Projetos de customização individual (Design Lab) não permitem cancelamento após o início da produção física. Para produtos de catálogo, consulte nossa política de devolução via consultoria WhatsApp.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Terms;
