import React from 'react';
import barca from "@/assets/barca.jpg";
import hero from "@/assets/hero-image.jpg";
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';

// Componente Hero Section
const HeroSection = () => (
    <section 
        id="hero" 
        className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
        <img 
            src={barca}
            alt="Rafael Barleze palestrando para uma audiência"
            className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="relative z-20 container mx-auto px-6 py-24 md:py-32">
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4">
                Leve a <span className="text-amber-400">Ciência da Alta Performance</span> para o seu Time
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-8">
                Rafael Barleze abre a caixa-preta dos bastidores dos maiores clubes do Brasil para entregar as ferramentas que transformam potencial em resultados recordes.
            </p>
            <a href="#investment" className="inline-block bg-amber-500 text-gray-900 font-bold py-4 px-8 rounded-lg text-lg hover:bg-amber-400 transition-transform transform hover:scale-105">
                Solicite um Orçamento
            </a>
        </div>
    </section>
);

// Componente Sobre
const AboutSection = () => (
    <section id="sobre" className="py-20 md:py-28 bg-gray-900">
        <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Quem é <span className="text-amber-400">Rafael Barleze?</span></h2>
                    <p className="text-gray-300 mb-6">
                        Nos últimos 8 anos, a rotina de Rafael Barleze foi dentro dos maiores clubes do Brasil. Como Coordenador Científico e de Performance no Grêmio, Athletico Paranaense e Internacional, sua missão era uma só: usar a ciência para gerar resultados e quebrar recordes.
                    </p>
                    <p className="text-gray-300 mb-6">
                        Nessa jornada, desenvolveu e validou um método próprio que integra nutrição, fisiologia e gestão estratégica. Um método que não só ajudou a conquistar títulos, mas que o levou a ser o <span className="font-bold text-amber-400">primeiro sul-americano a palestrar no Barça Sports Science Week.</span>
                    </p>
                    <p className="text-gray-300">
                        Agora, ele entrega as mesmas ferramentas que usou nos bastidores para transformar a carreira de atletas e a estratégia de equipes.
                    </p>
                </div>
                <div className="flex justify-center">
                    <img src={hero} alt="Foto de Rafael Barleze" className="rounded-xl shadow-2xl shadow-amber-500/10 w-full max-w-md"/>
                </div>
            </div>
        </div>
    </section>
);

// Componente Palestras e Cursos
const LecturesSection = () => (
    <section id="palestras" className="py-20 md:py-28 bg-gray-800">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Palestras e Cursos que <span className="text-amber-400">Impulsionam Carreiras</span></h2>
                <p className="text-lg text-gray-300 mt-2 max-w-2xl mx-auto">Conteúdo de vanguarda para diferentes públicos, do mundo corporativo aos profissionais da saúde.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-amber-500 transition-colors flex flex-col">
                    <h3 className="text-xl font-bold text-amber-400 mb-3">Palestra: Ciência da Alta Performance para Empresários</h3>
                    <p className="text-gray-300">Aprenda a aplicar os princípios da ciência do esporte para otimizar sua energia, foco e tomada de decisão no ambiente de negócios. Uma abordagem estratégica para líderes que buscam o máximo desempenho.</p>
                </div>
                <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-amber-500 transition-colors flex flex-col">
                    <h3 className="text-xl font-bold text-amber-400 mb-3">Curso (4h): Técnicas para Otimização Metabólica</h3>
                    <p className="text-gray-300">Para profissionais da área da saúde. Um aprofundamento nas abordagens de alimentação, treinamento e sono para modular o metabolismo, com ferramentas práticas e baseadas em evidências.</p>
                </div>
            </div>
        </div>
    </section>
);

// Componente Contato
const ContactSection = () => {
    const whatsappUrl = "https://wa.me/5551996987959?text=Olá%20Rafa,%20vim%20pelo%20site%20e%20tenho%20interesse%20em%20sua%20palestra.";
    
    // Icon component for WhatsApp
    const WhatsAppIcon = ({ className }) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 4.315 1.731 6.269l-.992 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.521.074-.792.372-.271.296-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
        </svg>
    );

    return (
        <section id="investment" className="py-20 md:py-28 bg-gray-900">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">Pronto para Elevar o Nível da sua Equipe?</h2>
                    <p className="text-lg text-gray-300 mt-2 max-w-2xl mx-auto">Clique no botão abaixo para iniciar uma conversa e solicitar uma proposta. Leve a vanguarda da ciência do esporte para sua organização.</p>
                </div>

                <div className="max-w-2xl mx-auto text-center">
                    <a 
                        href={whatsappUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-3 bg-green-500 text-white font-bold py-4 px-10 rounded-lg text-lg hover:bg-green-600 transition-colors duration-300 transform hover:scale-105"
                    >
                        <WhatsAppIcon className="w-6 h-6" />
                        Entrar em Contato pelo WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
};

// --- COMPONENTE PRINCIPAL DA PÁGINA ---
export default function PalestrasPage() {
  return (
    <div className="bg-gray-900 text-white font-sans">
    <Header />
      
      <main>
        <HeroSection />
        <AboutSection />
        <LecturesSection />
        <ContactSection />
      </main>

    <Footer />
    </div>
  );
}

