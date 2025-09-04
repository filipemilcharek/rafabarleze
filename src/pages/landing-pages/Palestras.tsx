import React from 'react';
import barca from "@/assets/barca.jpg";
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';

// --- INÍCIO DOS COMPONENTES DA PÁGINA DE PALESTRAS ---
// Você pode manter esses componentes aqui ou movê-los para arquivos separados conforme sua preferência.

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
                    {/* Lembre-se de substituir a imagem por um import local, como no seu exemplo */}
                    <img src="https://placehold.co/500x500/1f2937/f59e0b?text=Rafael+Barleze" alt="Foto de Rafael Barleze" className="rounded-xl shadow-2xl shadow-amber-500/10 w-full max-w-md"/>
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
const ContactSection = () => (
    <section id="investment" className="py-20 md:py-28 bg-gray-900">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Pronto para Elevar o Nível da sua Equipe?</h2>
                <p className="text-lg text-gray-300 mt-2 max-w-2xl mx-auto">Preencha o formulário abaixo para solicitar uma proposta e levar a vanguarda da ciência do esporte para sua organização.</p>
            </div>

            <div className="max-w-2xl mx-auto">
                <form action="mailto:palestras@rafabarleze.com.br" method="POST" encType="text/plain">
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="nome" className="block text-sm font-medium text-gray-200 mb-2">Nome Completo</label>
                            <input type="text" id="nome" name="Nome" className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500" required />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2">E-mail</label>
                            <input type="email" id="email" name="Email" className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500" required />
                        </div>
                        <div>
                            <label htmlFor="telefone" className="block text-sm font-medium text-gray-200 mb-2">Telefone</label>
                            <input type="tel" id="telefone" name="Telefone" className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500" />
                        </div>
                         <div>
                            <label htmlFor="cidade" className="block text-sm font-medium text-gray-200 mb-2">Empresa / Cidade</label>
                            <input type="text" id="cidade" name="Cidade" className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500" required />
                        </div>
                    </div>
                    <div className="mt-6">
                        <label htmlFor="mensagem" className="block text-sm font-medium text-gray-200 mb-2">Mensagem</label>
                        <textarea id="mensagem" name="Mensagem" rows={5} className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="Fale um pouco sobre seu evento ou necessidade..."></textarea>
                    </div>
                    <div className="mt-8 text-center">
                        <button type="submit" className="bg-amber-500 text-gray-900 font-bold py-3 px-10 rounded-lg text-lg hover:bg-amber-400 transition-transform transform hover:scale-105">
                            Enviar Contato
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </section>
);


// --- COMPONENTE PRINCIPAL DA PÁGINA ---
// Este é o componente que você deve importar e usar em seu site.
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

