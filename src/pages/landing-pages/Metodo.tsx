import React from 'react';
import { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

import barca from "@/assets/barca.jpg";
import logo from "@/assets/logo.png";
import metodo from "@/assets/metodo.png";
import gremio from "@/assets/gremio.png";
import inter from "@/assets/inter.png";
import barcelona from "@/assets/barcelona.png";
import athletico from "@/assets/athletico.png";
import Footer from '@/components/sections/footer';
import Header from '@/components/sections/header';

// --- CONTROLE DE VAGAS ---
// Altere para true para exibir a versão com preço e link de checkout.
// Altere para false para exibir a versão com lista de espera.
const VAGAS_ABERTAS = false;

// --- Ícones ---
const CheckCircleIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ChevronDownIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <line x1="18" x2="6" y1="6" y2="18" />
        <line x1="6" x2="18" y1="6" y2="18" />
    </svg>
);

const Logo = () => (
    <img
        src={logo}
        alt="Logo Rafael Barleze" 
        className="w-14 h-full object-cover shadow-2xl shadow-[#1a1e23]/50"
    />
);


// --- Componente do Modal ---
const WaitlistModal = ({ isOpen, onClose, db }) => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (!isOpen) {
            const timer = setTimeout(() => {
                setStatus('idle');
                setMessage('');
                setEmail('');
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) {
            setMessage('Por favor, insira um e-mail válido.');
            setStatus('error');
            return;
        }
        setStatus('loading');
        setMessage('');

        try {
            const origin = 'Lista de Espera - Método RB';
            await addDoc(collection(db, "waitlist_metodo_rb"), {
                email: email,
                origin: origin,
                timestamp: new Date()
            });
            setStatus('success');
            setMessage('Inscrição na lista de espera realizada com sucesso! Avisaremos você em breve.');
            setEmail('');
            setTimeout(() => {
                onClose();
            }, 3000);
        } catch (error) {
            console.error("Erro ao adicionar documento: ", error);
            setStatus('error');
            setMessage('Ocorreu um erro ao enviar sua inscrição. Tente novamente mais tarde.');
        }
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-[#1d222a] border border-[#ddb36e]/30 rounded-2xl shadow-2xl shadow-[#ddb36e]/10 w-full max-w-md p-8 relative transform transition-all duration-300 scale-95" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                    <XIcon />
                </button>
                <h2 className="text-2xl font-bold text-[#e0cdad] mb-2">Entre para a Lista de Espera</h2>
                <p className="text-[#e0cdad]/80 mb-6">Seja o primeiro a saber quando as novas vagas abrirem.</p>

                {status !== 'success' && (
                    <form onSubmit={handleSubmit} noValidate>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Seu melhor e-mail</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 bg-[#1a1e23] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#ddb36e]"
                                placeholder="seu.email@exemplo.com"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full bg-[#ddb36e] text-[#1a1e23] font-bold py-3 px-6 rounded-lg hover:bg-[#e0cdad] transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
                        >
                            {status === 'loading' ? 'Enviando...' : 'QUERO SER AVISADO'}
                        </button>
                    </form>
                )}

                {message && (
                    <div className={`mt-4 text-center p-3 rounded-lg ${status === 'success' ? 'bg-green-900/50 text-green-300' : 'bg-red-900/50 text-red-300'}`}>
                        {message}
                    </div>
                )}
            </div>
        </div>
    );
};


export default function Metodo() {
  const [openFaq, setOpenFaq] = React.useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [db, setDb] = useState(null);

  useEffect(() => {
    try {
        const firebaseConfig = {
            apiKey: "AIzaSyBZhCUh07Ujkm-CQ7dY4yT6X3GlTNOiFrQ",
            authDomain: "rafabarleze-leads.firebaseapp.com",
            projectId: "rafabarleze-leads",
            storageBucket: "rafabarleze-leads.appspot.com",
            messagingSenderId: "219511341290",
            appId: "1:219511341290:web:1026f05a072e752cc1d793",
            measurementId: "G-RBL7BDQP8B"
        };
        const app = initializeApp(firebaseConfig);
        setDb(getFirestore(app));
    } catch (e) {
        console.error("Erro ao inicializar o Firebase. Verifique suas configurações.", e);
    }
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };
  
  const clubs = [
    { name: "Grêmio FBPA", logo: <img src={gremio} alt="Gremio" className="h-14 w-auto mb-2 md:mb-0 md:mr-2" /> },
    { name: "Athletico Paranaense", logo: <img src={athletico} alt="Athletico" className="h-14 w-auto mb-2 md:mb-0 md:mr-2" /> },
    { name: "SC Internacional", logo: <img src={inter} alt="Inter" className="h-auto w-14 mb-2 md:mb-0 md:mr-2" /> },
    { name: "Barça Sports Science Week", logo: <img src={barcelona} alt="Barcelona" className="h-auto w-14 mb-2 md:mb-0 md:mr-2" /> },
  ];

  const faqData = [
    { question: "Para quem é o Método RB?", answer: "O Método RB é para profissionais e estudantes de saúde e performance (educadores físicos, nutricionistas, fisioterapeutas), atletas que buscam otimizar seus resultados e qualquer pessoa que queira aplicar a ciência da alta performance em sua carreira e vida." },
    { question: "Como funcionam as aulas?", answer: "Serão aulas gravadas onde o Rafa vai passar todo o conhecimento necessário pra te levar pro próximo nível." },
    { question: "Por quanto tempo terei acesso?", answer: "Você terá acesso vitalício a todo o conteúdo do Método, incluindo o material de apoio, além de acesso por 1 ano à comunidade exclusiva." },
  ];

  const testimonials = [
    { quote: "O Método RB é um divisor de águas. A profundidade científica combinada com a aplicação prática transformou a maneira como eu programo o treinamento dos meus atletas.", name: "Carlos Almeida", title: "Preparador Físico" },
    { quote: "Finalmente um método que integra nutrição e fisiologia de forma clara e objetiva. O Rafa tem uma capacidade única de traduzir o complexo em ações simples e eficazes.", name: "Juliana Costa", title: "Nutricionista Esportiva" },
    { quote: "Participei do Método RB e o acesso à comunidade e aos convidados foi surreal. O networking e a troca de experiências valeram o investimento por si só.", name: "Pedro Martins", title: "Atleta Profissional" }
  ];

  const phases = [
      { number: 1, title: "APRENDER", description: "Fundamentos científicos da fisiologia, nutrição e gestão. A base que sustenta a alta performance." },
      { number: 2, title: "APLICAR", description: "Tradução da teoria em prática. Ferramentas, protocolos e estratégias para implementação imediata." },
      { number: 3, title: "AMAR", description: "Desenvolvimento da consistência e da paixão pelo processo. A mentalidade que diferencia os campeões." },
      { number: 4, title: "VIVER", description: "Incorporação da alta performance como um estilo de vida. Longevidade, resultados sustentáveis e legado." },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
      <div className="bg-[#1a1e23] text-[#e0cdad] font-normal antialiased">
        <Header />

        {/* Hero Section */}
        <section
          className="relative pt-24 md:pt-32 pb-16 md:pb-24 bg-cover bg-center"
        >
          <div className="container mx-auto px-6 text-center">
            <img
                src={metodo}
                alt="Método RB" 
                className="w-96 mx-auto mb-8"
            />
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-[#e0cdad]/80">
              Acesse o método validado nos bastidores da elite do esporte e transforme sua carreira com as mesmas ferramentas usadas para quebrar recordes nos maiores clubes do Brasil.
            </p>
            <div className="mt-8">
            {VAGAS_ABERTAS ? (
                <>
                    <a href="#investment" className="bg-[#ddb36e] text-[#1a1e23] font-bold py-3 px-5 text-base sm:py-4 sm:px-10 sm:text-lg rounded-lg hover:bg-[#e0cdad] transition-colors duration-300 shadow-lg shadow-[#ddb36e]/20 inline-block whitespace-nowrap">
                        QUERO TRANSFORMAR MINHA CARREIRA
                    </a>
                    <p className="mt-6 text-sm text-[#e0cdad]/60">Vagas limitadas. Inscrições abertas!</p>
                </>
            ) : (
                <>
                    <button onClick={openModal} className="bg-[#ddb36e] text-[#1a1e23] font-bold py-3 px-5 text-base sm:py-4 sm:px-10 sm:text-lg rounded-lg hover:bg-[#e0cdad] transition-colors duration-300 shadow-lg shadow-[#ddb36e]/20 inline-block whitespace-nowrap">
                        ENTRAR PARA A LISTA DE ESPERA
                    </button>
                    <p className="mt-6 text-sm text-[#e0cdad]/60">As vagas estão encerradas no momento.</p>
                </>
            )}
            </div>
          </div>
        </section>
        
        {/* About Rafa Barleze Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 grid md:grid-cols-5 gap-12 items-center">
            <div className="md:col-span-2">
              <img 
                src={barca}
                alt="Rafael Barleze palestrando no Barça Sports Science Week" 
                className="rounded-lg w-full h-full object-cover shadow-2xl shadow-[#1a1e23]/50"
              />
            </div>
            <div className="md:col-span-3">
              <h2 className="text-3xl md:text-4xl font-black text-[#ddb36e]">Quem vai te guiar nessa jornada?</h2>
              <p className="mt-4 text-lg text-[#e0cdad]/90">
                "Meu nome é Rafael Barleze e, nos últimos 8 anos, minha rotina foi dentro dos maiores clubes do Brasil. Como Coordenador Científico e de Performance no Grêmio, Athletico Paranaense e Internacional, minha missão era uma só: usar a ciência para gerar resultados e quebrar recordes."
              </p>
              <p className="mt-4 text-[#e0cdad]/80">
                Desenvolvi e validei um método próprio que integra nutrição, fisiologia e gestão estratégica. Um método que não só ajudou a conquistar títulos, mas que me levou a ser o primeiro sul-americano a palestrar no Barça Sports Science Week. Agora, decidi abrir essa caixa-preta e entregar a você as mesmas ferramentas que usei nos bastidores.
              </p>
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                {clubs.map((club) => (
                  <div key={club.name} className="flex flex-col items-center text-center p-2 rounded-lg bg-[#3c3c3c]">
                    {club.logo}
                    <span className="text-xs font-bold text-[#ddb36e]">{club.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Course Details Section */}
        <section className="py-16 md:py-24 bg-[#1d222a]">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-[#ddb36e]">O Método que vai Elevar seu Nível</h2>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-[#e0cdad]/80">
              Uma jornada de 12 semanas para você dominar os pilares da alta performance, com acompanhamento direto e uma comunidade engajada.
            </p>
            <div className="mt-12 grid md:grid-cols-3 gap-8 text-left">
              <div className="bg-[#3c3c3c] p-6 rounded-lg border border-[#ddb36e]/20">
                <h3 className="text-xl font-black text-[#ddb36e]">Aulas Semanais ao Vivo</h3>
                <p className="mt-2 text-[#e0cdad]/80">Encontros aprofundados com Rafa Barleze e convidados especiais, referências no mercado, para discutir casos reais e estratégias avançadas.</p>
              </div>
              <div className="bg-[#3c3c3c] p-6 rounded-lg border border-[#ddb36e]/20">
                <h3 className="text-xl font-black text-[#ddb36e]">O Método de 4 Fases</h3>
                <p className="mt-2 text-[#e0cdad]/80">Uma metodologia estruturada de 12 semanas: APRENDER, APLICAR, AMAR e VIVER. Do conhecimento profundo à incorporação dos hábitos de elite.</p>
              </div>
              <div className="bg-[#3c3c3c] p-6 rounded-lg border border-[#ddb36e]/20">
                <h3 className="text-xl font-black text-[#ddb36e]">Comunidade Interativa</h3>
                <p className="mt-2 text-[#e0cdad]/80">Seu maior diferencial. Um fórum exclusivo para networking, troca de experiências, e para tirar dúvidas diretamente com o Rafa e a equipe.</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* The 4 Phases Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-[#ddb36e]">Sua Jornada de 12 Semanas</h2>
              <p className="mt-4 text-lg max-w-3xl mx-auto text-[#e0cdad]/80">
                Um caminho claro e progressivo para a maestria em saúde e performance.
              </p>
            </div>
            <div className="relative">
              <div className="absolute top-8 left-0 w-full h-0.5 bg-[#3c3c3c] hidden md:block"></div>
              <div className="grid md:grid-cols-4 gap-x-8 gap-y-12 relative">
                {phases.map((phase) => (
                  <div key={phase.number} className="flex flex-col items-center text-center px-4">
                    <div className="w-16 h-16 bg-[#ddb36e] text-[#1a1e23] rounded-full flex items-center justify-center text-3xl font-bold border-4 border-[#1a1e23] z-10 mb-6">
                      {phase.number}
                    </div>
                    <h3 className="text-2xl font-black text-[#e0cdad] tracking-widest mb-2">{phase.title}</h3>
                    <p className="text-[#e0cdad]/80">{phase.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing / CTA Section */}
        {VAGAS_ABERTAS ? (
            <section id="investment" className="py-16 md:py-24">
                <div className="container mx-auto px-6">
                    <div className="max-w-2xl mx-auto bg-[#1d222a] rounded-lg p-8 md:p-12 border-2 border-[#ddb36e]">
                    <h2 className="text-3xl font-black text-center text-[#ddb36e]">Acesso Imediato à Elite da Performance</h2>
                    <ul className="mt-8 space-y-4">
                        <li className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#ddb36e] mr-3 flex-shrink-0" />
                        <span className="text-[#e0cdad]/90">12 semanas para mudar o jogo</span>
                        </li>
                        <li className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#ddb36e] mr-3 flex-shrink-0" />
                        <span className="text-[#e0cdad]/90">Aulas semanais com o Rafa Barleze e convidados</span>
                        </li>
                        <li className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#ddb36e] mr-3 flex-shrink-0" />
                        <span className="text-[#e0cdad]/90">Acesso por 1 ano à comunidade interativa exclusiva</span>
                        </li>
                        <li className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#ddb36e] mr-3 flex-shrink-0" />
                        <span className="text-[#e0cdad]/90">Acesso por 1 ano às aulas, o acesso aos materiais de apoio é vitalício</span>
                        </li>
                        <li className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-[#ddb36e] mr-3 flex-shrink-0" />
                        <span className="text-[#e0cdad]/90">Protocolos e ferramentas práticas para aplicação imediata</span>
                        </li>
                    </ul>
                    <div className="mt-8 text-center">
                        <p className="text-lg text-[#e0cdad]/80">Investimento</p>
                        <p className="text-5xl font-bold my-2 text-transparent bg-clip-text bg-gradient-to-r from-[#e0cdad] to-[#ddb36e]">12x R$ 199,70</p>
                        <p className="text-[#e0cdad]/80">ou R$ 1.997,00 à vista</p>
                        <a href="https://app.rafabarleze.com.br/" className="mt-8 block w-full bg-[#ddb36e] text-[#1a1e23] font-bold py-4 px-10 rounded-lg text-lg hover:bg-[#e0cdad] transition-colors duration-300 shadow-lg shadow-[#ddb36e]/20">
                        GARANTIR MINHA VAGA AGORA
                        </a>
                    </div>
                    </div>
                </div>
            </section>
        ) : (
            <section id="investment" className="py-16 md:py-24">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-black text-[#ddb36e]">As Vagas Estão Encerradas no Momento</h2>
                        <p className="mt-4 text-lg max-w-3xl mx-auto text-[#e0cdad]/80">
                            Deixe seu e-mail na lista de espera para ser o primeiro a ser notificado quando abrirmos a próxima turma do Método RB.
                        </p>
                        <div className="mt-8">
                            <button onClick={openModal} className="bg-[#ddb36e] text-[#1a1e23] font-bold py-3 px-5 text-base sm:py-4 sm:px-10 sm:text-lg rounded-lg hover:bg-[#e0cdad] transition-colors duration-300 shadow-lg shadow-[#ddb36e]/20 inline-block whitespace-nowrap">
                                ENTRAR PARA A LISTA DE ESPERA
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        )}
        
        {/* FAQ Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-black text-center text-[#ddb36e] mb-12">Perguntas Frequentes</h2>
            <div className="space-y-4">
              {faqData.map((faq, index) => (
                <div key={index} className="bg-[#1d222a] rounded-lg">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex justify-between items-center text-left p-6"
                  >
                    <span className="text-lg font-bold text-[#e0cdad]">{faq.question}</span>
                    <ChevronDownIcon className={`h-6 w-6 text-[#ddb36e] transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="p-6 pt-0 text-[#e0cdad]/80">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Footer />
      </div>
      <WaitlistModal isOpen={isModalOpen} onClose={closeModal} db={db} />
    </>
  );
}