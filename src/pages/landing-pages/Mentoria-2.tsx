import React, { useState } from 'react';

// Helper component for Icons, using inline SVGs for portability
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

// Dynamic Gradient Logo Component
const DynamicLogo = () => (
  <svg width="80" height="40" viewBox="0 0 80 40" className="h-10 w-auto">
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#ddb36e', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#e0cdad', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <text x="0" y="32" fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif" fontSize="36" fontWeight="bold" fill="url(#logoGradient)">
      RB
    </text>
  </svg>
);

// Main App Component - The Landing Page
export default function App() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData = [
    {
      question: "Para quem é a mentoria?",
      answer: "A mentoria é para profissionais e estudantes de saúde e performance (educadores físicos, nutricionistas, fisioterapeutas), atletas que buscam otimizar seus resultados e qualquer pessoa que queira aplicar a ciência da alta performance em sua carreira e vida."
    },
    {
      question: "Como funcionam as aulas?",
      answer: "Teremos encontros semanais ao vivo e online com o Rafa Barleze e convidados. Todas as aulas serão gravadas e disponibilizadas na área de membros para você assistir quando quiser."
    },
    {
      question: "Por quanto tempo terei acesso?",
      answer: "Você terá acesso vitalício a todo o conteúdo da mentoria, incluindo as gravações das aulas e o material de apoio, além de acesso por 1 ano à comunidade interativa."
    },
    {
      question: "E se eu não puder participar de uma aula ao vivo?",
      answer: "Não se preocupe! Todas as aulas são gravadas e ficam disponíveis na plataforma para você assistir no seu tempo. Você também poderá tirar suas dúvidas na nossa comunidade exclusiva."
    },
  ];

  const testimonials = [
    {
      quote: "O Método RB é um divisor de águas. A profundidade científica combinada com a aplicação prática transformou a maneira como eu programo o treinamento dos meus atletas.",
      name: "Carlos Almeida",
      title: "Preparador Físico"
    },
    {
      quote: "Finalmente um método que integra nutrição e fisiologia de forma clara e objetiva. O Rafa tem uma capacidade única de traduzir o complexo em ações simples e eficazes.",
      name: "Juliana Costa",
      title: "Nutricionista Esportiva"
    },
    {
      quote: "Participei da mentoria e o acesso à comunidade e aos convidados foi surreal. O networking e a troca de experiências valeram o investimento por si só.",
      name: "Pedro Martins",
      title: "Atleta Profissional"
    }
  ];

  return (
    <div className="bg-[#1a1e23] text-[#e0cdad] font-sans antialiased">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a1e23]/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <DynamicLogo />
          <a href="#pricing" className="bg-[#ddb36e] text-[#1a1e23] font-bold py-2 px-6 rounded-lg hover:bg-[#e0cdad] transition-colors duration-300">
            INSCREVA-SE
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-24 bg-[#1d222a]">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#e0cdad] to-[#ddb36e]">
            Método RB: A Ciência da Alta Performance
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-[#e0cdad]/80">
            Acesse o método validado nos bastidores da elite do esporte e transforme sua carreira com as mesmas ferramentas usadas para quebrar recordes nos maiores clubes do Brasil.
          </p>
          <div className="mt-8">
            <a href="#pricing" className="bg-[#ddb36e] text-[#1a1e23] font-bold py-4 px-10 rounded-lg text-lg hover:bg-[#e0cdad] transition-colors duration-300 shadow-lg shadow-[#ddb36e]/20">
              QUERO TRANSFORMAR MINHA CARREIRA
            </a>
            <p className="mt-4 text-sm text-[#e0cdad]/60">Vagas limitadas. Inscrições abertas!</p>
          </div>
        </div>
      </section>
      
      {/* About Rafa Barleze Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2">
             {/* Placeholder for an image of Rafa. Using a styled div for now. */}
            <div className="bg-[#3c3c3c] rounded-lg aspect-square w-full max-w-sm mx-auto flex items-center justify-center border-2 border-[#ddb36e]/30">
                <span className="text-[#e0cdad]/50 text-lg">IMAGEM DE RAFA BARLEZE</span>
            </div>
          </div>
          <div className="md:col-span-3">
            <h2 className="text-3xl md:text-4xl font-bold text-[#ddb36e]">Quem vai te guiar nessa jornada?</h2>
            <p className="mt-4 text-lg text-[#e0cdad]/90">
              "Meu nome é Rafael Barleze e, nos últimos 8 anos, minha rotina foi dentro dos maiores clubes do Brasil. Como Coordenador Científico e de Performance no Grêmio, Athletico Paranaense e Internacional, minha missão era uma só: usar a ciência para gerar resultados e quebrar recordes."
            </p>
            <p className="mt-4 text-[#e0cdad]/80">
              Desenvolvi e validei um método próprio que integra nutrição, fisiologia e gestão estratégica. Um método que não só ajudou a conquistar títulos, mas que me levou a ser o primeiro sul-americano a palestrar no Barça Sports Science Week. Agora, decidi abrir essa caixa-preta e entregar a você as mesmas ferramentas que usei nos bastidores.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
                <span className="bg-[#3c3c3c] text-[#ddb36e] py-1 px-3 rounded-full text-sm font-semibold">Grêmio FBPA</span>
                <span className="bg-[#3c3c3c] text-[#ddb36e] py-1 px-3 rounded-full text-sm font-semibold">Athletico Paranaense</span>
                <span className="bg-[#3c3c3c] text-[#ddb36e] py-1 px-3 rounded-full text-sm font-semibold">SC Internacional</span>
                <span className="bg-[#3c3c3c] text-[#ddb36e] py-1 px-3 rounded-full text-sm font-semibold">Barça Sports Science Week</span>
            </div>
          </div>
        </div>
      </section>

      {/* Course Details Section */}
      <section className="py-16 md:py-24 bg-[#1d222a]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#ddb36e]">A Mentoria em Grupo que vai Elevar seu Nível</h2>
          <p className="mt-4 text-lg max-w-3xl mx-auto text-[#e0cdad]/80">
            Uma jornada de 12 semanas para você dominar os pilares da alta performance, com acompanhamento direto e uma comunidade engajada.
          </p>
          <div className="mt-12 grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-[#3c3c3c] p-6 rounded-lg border border-[#ddb36e]/20">
              <h3 className="text-xl font-bold text-[#ddb36e]">Aulas Semanais ao Vivo</h3>
              <p className="mt-2 text-[#e0cdad]/80">Encontros aprofundados com Rafa Barleze e convidados especiais, referências no mercado, para discutir casos reais e estratégias avançadas.</p>
            </div>
            <div className="bg-[#3c3c3c] p-6 rounded-lg border border-[#ddb36e]/20">
              <h3 className="text-xl font-bold text-[#ddb36e]">O Método de 4 Fases</h3>
              <p className="mt-2 text-[#e0cdad]/80">Uma metodologia estruturada de 12 semanas: APRENDER, APLICAR, AMAR e VIVER. Do conhecimento profundo à incorporação dos hábitos de elite.</p>
            </div>
            <div className="bg-[#3c3c3c] p-6 rounded-lg border border-[#ddb36e]/20">
              <h3 className="text-xl font-bold text-[#ddb36e]">Comunidade Interativa</h3>
              <p className="mt-2 text-[#e0cdad]/80">Seu maior diferencial. Um fórum exclusivo para networking, troca de experiências, e para tirar dúvidas diretamente com o Rafa e a equipe.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* The 4 Phases Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#ddb36e]">Sua Jornada de 12 Semanas</h2>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-[#e0cdad]/80">
              Um caminho claro e progressivo para a maestria em saúde e performance.
            </p>
          </div>
          <div className="relative">
            {/* The connecting line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-[#3c3c3c] -translate-y-1/2"></div>
            <div className="grid md:grid-cols-4 gap-8">
              {/* Phase 1 */}
              <div className="text-center relative p-4">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#ddb36e] text-[#1a1e23] rounded-full flex items-center justify-center text-2xl font-bold border-4 border-[#1a1e23] z-10">1</div>
                <h3 className="mt-24 text-2xl font-bold text-[#e0cdad]">APRENDER</h3>
                <p className="mt-2 text-[#e0cdad]/80">Fundamentos científicos da fisiologia, nutrição e gestão. A base que sustenta a alta performance.</p>
              </div>
              {/* Phase 2 */}
              <div className="text-center relative p-4">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#ddb36e] text-[#1a1e23] rounded-full flex items-center justify-center text-2xl font-bold border-4 border-[#1a1e23] z-10">2</div>
                <h3 className="mt-24 text-2xl font-bold text-[#e0cdad]">APLICAR</h3>
                <p className="mt-2 text-[#e0cdad]/80">Tradução da teoria em prática. Ferramentas, protocolos e estratégias para implementação imediata.</p>
              </div>
              {/* Phase 3 */}
              <div className="text-center relative p-4">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#ddb36e] text-[#1a1e23] rounded-full flex items-center justify-center text-2xl font-bold border-4 border-[#1a1e23] z-10">3</div>
                <h3 className="mt-24 text-2xl font-bold text-[#e0cdad]">AMAR</h3>
                <p className="mt-2 text-[#e0cdad]/80">Desenvolvimento da consistência e da paixão pelo processo. A mentalidade que diferencia os campeões.</p>
              </div>
              {/* Phase 4 */}
              <div className="text-center relative p-4">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#ddb36e] text-[#1a1e23] rounded-full flex items-center justify-center text-2xl font-bold border-4 border-[#1a1e23] z-10">4</div>
                <h3 className="mt-24 text-2xl font-bold text-[#e0cdad]">VIVER</h3>
                <p className="mt-2 text-[#e0cdad]/80">Incorporação da alta performance como um estilo de vida. Longevidade, resultados sustentáveis e legado.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-[#1d222a]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#ddb36e]">O Que Dizem os Profissionais</h2>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-[#e0cdad]/80">
              Resultados de quem já aplicou o método.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-[#3c3c3c] p-8 rounded-lg border border-[#ddb36e]/20">
                <p className="text-[#e0cdad]">"{testimonial.quote}"</p>
                <div className="mt-4">
                  <p className="font-bold text-[#ddb36e]">{testimonial.name}</p>
                  <p className="text-sm text-[#e0cdad]/70">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto bg-[#1d222a] rounded-lg p-8 md:p-12 border-2 border-[#ddb36e]">
            <h2 className="text-3xl font-bold text-center text-[#ddb36e]">Acesso Imediato à Elite da Performance</h2>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start">
                <CheckCircleIcon className="h-6 w-6 text-[#ddb36e] mr-3 flex-shrink-0" />
                <span className="text-[#e0cdad]/90">12 semanas de mentoria em grupo</span>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="h-6 w-6 text-[#ddb36e] mr-3 flex-shrink-0" />
                <span className="text-[#e0cdad]/90">Aulas semanais ao vivo com Rafa Barleze e convidados</span>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="h-6 w-6 text-[#ddb36e] mr-3 flex-shrink-0" />
                <span className="text-[#e0cdad]/90">Acesso por 1 ano à comunidade interativa exclusiva</span>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="h-6 w-6 text-[#ddb36e] mr-3 flex-shrink-0" />
                <span className="text-[#e0cdad]/90">Acesso vitalício às gravações e materiais</span>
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
              <a href="#" className="mt-8 block w-full bg-[#ddb36e] text-[#1a1e23] font-bold py-4 px-10 rounded-lg text-lg hover:bg-[#e0cdad] transition-colors duration-300 shadow-lg shadow-[#ddb36e]/20">
                GARANTIR MINHA VAGA AGORA
              </a>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#ddb36e] mb-12">Perguntas Frequentes</h2>
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div key={index} className="bg-[#1d222a] rounded-lg">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center text-left p-6"
                >
                  <span className="text-lg font-semibold text-[#e0cdad]">{faq.question}</span>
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

      {/* Footer */}
      <footer className="bg-[#1d222a] py-12">
        <div className="container mx-auto px-6 text-center text-[#e0cdad]/60">
          <DynamicLogo />
          <p className="mt-4">Rafa Barleze - Saúde e Performance</p>
          <p className="text-sm mt-2">Todos os direitos reservados © {new Date().getFullYear()}</p>
          <div className="mt-4 flex justify-center space-x-6">
            <a href="#" className="hover:text-[#ddb36e]">Instagram</a>
            <a href="#" className="hover:text-[#ddb36e]">Youtube</a>
            <a href="#" className="hover:text-[#ddb36e]">Facebook</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
