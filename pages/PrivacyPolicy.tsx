
import React, { useEffect } from 'react';

const PrivacyPolicy: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <span className="text-[#ff4d4d] font-bold tracking-widest uppercase text-[10px] mb-4 block">Jurídico</span>
                <h1 className="text-4xl md:text-6xl font-display font-extrabold text-slate-900 mb-12">Política de <br /><span className="italic text-[#ff4d4d]">Privacidade</span></h1>

                <div className="prose prose-slate prose-lg max-w-none space-y-8 text-slate-600 font-light">
                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">1. Coleta de Informações</h2>
                        <p>
                            No Silva Creative Studio, a privacidade dos nossos clientes é fundamental. Coletamos apenas as informações necessárias para fornecer nossos serviços de design e produtos físicos, como nome, e-mail e preferências de customização enviadas através de nossos formulários.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">2. Uso dos Dados</h2>
                        <p>
                            Seus dados são utilizados exclusivamente para:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Processar solicitações de consultoria e orçamentos;</li>
                            <li>Personalizar sua experiência com nossos produtos de edição limitada;</li>
                            <li>Enviar comunicações sobre novos lançamentos (apenas com seu consentimento).</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">3. Proteção e Segurança</h2>
                        <p>
                            Implementamos medidas de segurança técnicas e organizacionais para proteger seus dados contra acesso não autorizado, alteração ou destruição. Não compartilhamos suas informações pessoais com terceiros para fins de marketing.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">4. Seus Direitos</h2>
                        <p>
                            Você tem o direito de acessar, corrigir ou solicitar a exclusão de seus dados pessoais a qualquer momento. Para isso, entre em contato conosco através do e-mail <span className="text-[#ff4d4d] font-medium">hello@silvastudio.co</span>.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
