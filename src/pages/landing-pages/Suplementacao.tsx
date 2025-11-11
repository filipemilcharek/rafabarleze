// import React, { useState } from 'react';
// import rafatopo from "@/assets/rafatopo.png";
// import gremio from "@/assets/gremio.png";
// import inter from "@/assets/inter.png";
// import barcelona from "@/assets/barcelona.png";
// import athletico from "@/assets/athletico.png";
// import barca from "@/assets/barca.jpg";
// import Footer from '@/components/sections/footer';
// import Header from '@/components/sections/header';

// const CheckCircle = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
//     <polyline points="22 4 12 14.01 9 11.01" />
//   </svg>
// );

// const BookOpen = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
//     <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
//   </svg>
// );

// const BarChart = ({ className }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//         <line x1="12" y1="20" x2="12" y2="10" />
//         <line x1="18" y1="20" x2="18" y2="4" />
//         <line x1="6" y1="20" x2="6" y2="16" />
//     </svg>
// );

// const LightningBolt = ({ className }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//         <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
//     </svg>
// );

// const ChevronDown = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <polyline points="6 9 12 15 18 9" />
//   </svg>
// );

// const Lock = ({ className }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//         <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
//         <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
//     </svg>
// );

// const Award = ({ className }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//         <circle cx="12" cy="8" r="7"></circle>
//         <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
//     </svg>
// );

// const Clock = ({ className }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//         <circle cx="12" cy="12" r="10"></circle>
//         <polyline points="12 6 12 12 16 14"></polyline>
//     </svg>
// );


// // MODULE DATA
// const modules = [
//   {
//     title: "Módulo 1: Fundamentos da Suplementação e Performance",
//     lessons: [
//       "Introdução - A Tríade da Performance e o Papel dos Suplementos",
//       "Compreendendo os Tipos de Suplementos e Categorias",
//       "Estratégias Essenciais para Ganho de Massa e Performance (Sem Suplementos)",
//       "Qualidade e Segurança dos Suplementos: O Que Você Precisa Saber",
//       "Perguntas Frequentes (FAQ) e Revisão do Módulo",
//     ],
//   },
//   {
//     title: "Módulo 2: Suplementos Primários para Hipertrofia e Performance",
//     lessons: [
//       "Creatina: A Ciência por Trás do Suplemento Mais Estudado do Mundo",
//       "Beta-Alanina: Combatendo a Fadiga e Maximizando a Resistência Muscular",
//       "Proteínas (Whey, Caseína, Blends): O Guia Definitivo para Escolha e Timing",
//       "Carboidratos: O Combustível Estratégico para Volume e Intensidade",
//       "Cafeína: A Ferramenta Ergogênica para Foco e Desempenho Máximo",
//     ],
//   },
//   {
//     title: "Módulo 3: Suplementos Secundários e Promissores",
//     lessons: [
//       "Citrulina e Nitratos: Otimizando o Fluxo Sanguíneo e a Performance",
//       "Bicarbonato de Sódio: Tampão Externo para Desempenho Anaeróbio",
//       "Ashwagandha: Adaptógeno e Potencial na Performance e Recuperação",
//       "Cereja Azeda (Tart Cherry): Recuperação Muscular e Redução da Inflamação",
//       "BCAA's: Quando o BCAA pode ter um papel?",
//     ],
//   },
//   {
//     title: "Módulo 4: Desmistificando o Mercado e Protocolos Avançados",
//     lessons: [
//       "Como Analisar e Escolher Suplementos (Análise de Rótulo e Certificações)",
//       "Suplementos 'Lixo' e Perigosos (Termogênicos, Pré-treinos com dosagens secretas, e mais)",
//       "Estratégias Avançadas para o Cutting e Bulking (Suplementos para Cenários Específicos)",
//     ],
//   },
// ];


//   const clubs = [
//     { 
//       name: "Grêmio FBPA", 
//       logo: (
//         <img
//             src={gremio}
//             alt="Gremio" 
//             className="h-14 w-auto mb-2 md:mb-0 md:mr-2"
//         />
//       )
//     },
//     { 
//       name: "Athletico Paranaense", 
//       logo: (
//         <img
//             src={athletico}
//             alt="Athletico" 
//             className="h-14 w-auto mb-2 md:mb-0 md:mr-2"
//         />
//       )
//     },
//     { 
//       name: "SC Internacional", 
//       logo: (
//         <img
//             src={inter}
//             alt="Inter" 
//             className="h-auto w-14 mb-2 md:mb-0 md:mr-2"
//         />
//       )
//     },
//      { 
//       name: "Barça Sports Science Week", 
//       logo: (
//         <img
//             src={barcelona}
//             alt="Barcelona" 
//             className="h-auto w-14 mb-2 md:mb-0 md:mr-2"
//         />
//       )
//     },
//   ];

// const ModuleAccordion = ({ module }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="border-b border-gray-700">
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="w-full flex justify-between items-center text-left py-5 px-6"
//       >
//         <h3 className="text-lg md:text-xl font-semibold text-white">{module.title}</h3>
//         <ChevronDown className={`transform transition-transform duration-300 text-amber-400 ${isOpen ? 'rotate-180' : ''}`} />
//       </button>
//       {isOpen && (
//         <div className="px-6 pb-5">
//           <ul className="space-y-3">
//             {module.lessons.map((lesson, index) => (
//               <li key={index} className="flex items-start text-gray-300">
//                 <CheckCircle className="w-5 h-5 mr-3 mt-1 text-green-400 flex-shrink-0" />
//                 <span>{lesson}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };


// export default function Suplementacao() {
//   const ctaLink = "https://pay.kiwify.com.br/ORckiuo";

//   return (
//     <div className="bg-gray-900 text-white font-sans">
//       <Header />
      
//       {/* Hero Section */}
//       <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
//         <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
//         <img 
//             src={rafatopo}
//             alt="Rafael Barleze em palestra de ciência do esporte"
//             className="absolute inset-0 w-full h-full object-cover object-center lg:object-top"
//         />
//         <div className="relative z-20 container mx-auto px-4 py-20">
//           <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-4">
//             <span className="block text-amber-400">Ganho de Massa Magra e Performance:</span>
//             <span className="block">Suplementação com Base Científica.</span>
//           </h1>
//           <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-200 mb-8">
//             Abri a caixa-preta dos maiores clubes do Brasil para entregar a você o conhecimento científico que transforma esforço em resultados.
//           </p>
//           <a
//             href={ctaLink}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-block bg-amber-500 text-gray-900 font-bold text-lg px-10 py-4 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
//           >
//             QUERO DOMINAR A SUPLEMENTAÇÃO
//           </a>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="bg-gray-800 py-16 md:py-24">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
//             <div className="flex flex-col items-center">
//               <Clock className="w-12 h-12 text-amber-400 mb-4" />
//               <h3 className="text-xl font-bold mb-2">+10 HORAS DE CONTEÚDO</h3>
//               <p className="text-gray-400">Aprofundamento técnico com didática para aplicação imediata.</p>
//             </div>
//             <div className="flex flex-col items-center">
//               <BookOpen className="w-12 h-12 text-amber-400 mb-4" />
//               <h3 className="text-xl font-bold mb-2">BASEADO EM EVIDÊNCIAS</h3>
//               <p className="text-gray-400">Chega de achismos. Aprenda o que a ciência realmente comprova.</p>
//             </div>
//             <div className="flex flex-col items-center">
//               <LightningBolt className="w-12 h-12 text-amber-400 mb-4" />
//               <h3 className="text-xl font-bold mb-2">APLICABILIDADE IMEDIATA</h3>
//               <p className="text-gray-400">Para atletas, pacientes e para otimizar seus próprios resultados.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Problem/Agitation Section */}
//       <section className="py-20 md:py-32">
//         <div className="container mx-auto px-4 text-center max-w-4xl">
//           <h2 className="text-3xl md:text-4xl font-bold mb-6">Você está realmente extraindo o máximo do seu treino e dos seus suplementos?</h2>
//           <p className="text-lg text-gray-300 mb-6">
//             A diferença entre um atleta de elite e um entusiasta bem-intencionado não está no esforço, mas na <span className="text-amber-400 font-semibold">estratégia</span>. A suplementação, quando feita sem conhecimento, é como navegar sem bússola: um desperdício de tempo, dinheiro e, pior, de potencial.
//           </p>
//           <p className="text-lg text-gray-300">
//             Neste curso, você não vai receber "dicas". Você vai construir um raciocínio clínico e fisiológico para entender o <span className="font-bold">que, quando e por que</span> usar os suplementos mais eficazes para ganho de massa magra e performance.
//           </p>
//         </div>
//       </section>
      
//       {/* Course Content Section */}
//       <section className="bg-gray-800 py-20 md:py-32">
//         <div className="container mx-auto px-4 max-w-4xl">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold mb-4">O Mapa Completo da Suplementação de Resultado</h2>
//             <p className="text-lg text-gray-300">Desenhado com a profundidade de um congresso, mas com a didática de uma mentoria.</p>
//           </div>
//           <div className="bg-gray-900 rounded-lg shadow-2xl">
//             {modules.map((module, index) => (
//               <ModuleAccordion key={index} module={module} />
//             ))}
//           </div>
//         </div>
//       </section>
      
//       {/* Instructor Section */}
//       <section className="py-20 md:py-32">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col lg:flex-row items-center gap-12">
//             <div className="lg:w-1/3 w-full flex justify-center">
//               <img 
//                 src={barca}
//                 alt="Rafael Barleze" 
//                 className="rounded-lg shadow-2xl object-cover w-full max-w-sm"
//               />
//             </div>
//             <div className="lg:w-2/3">
//               <h2 className="text-3xl md:text-4xl font-bold mb-4">Seu Mentor: Rafael Barleze</h2>
//               <p className="text-lg text-gray-300 mb-6 leading-relaxed">
//                 "Nos últimos 8 anos, minha rotina foi dentro dos maiores clubes do Brasil. Como Coordenador Científico e de Performance no <span className="font-semibold text-amber-400">Grêmio, Athletico Paranaense e Internacional</span>, minha missão era uma só: usar a ciência para gerar resultados e quebrar recordes."
//               </p>
//               <p className="text-lg text-gray-300 mb-6 leading-relaxed">
//                 "Nessa jornada, desenvolvi e validei um método que me levou a ser o <span className="font-semibold text-amber-400">primeiro sul-americano a palestrar no Barça Sports Science Week</span>. Agora, decidi abrir essa caixa-preta e entregar a você as mesmas ferramentas que usei nos bastidores para transformar sua carreira."
//               </p>
//               <div className="flex flex-wrap gap-4">
//                   {clubs.map((club) => (
//                     <div key={club.name} className="flex flex-col items-center text-center p-2 rounded-lg">
//                       {club.logo}
//                       <span className="text-xs font-bold text-[#ddb36e]">{club.name}</span>
//                     </div>
//                   ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Target Audience Section */}
//       <section className="bg-gray-800 py-20 md:py-32">
//         <div className="container mx-auto px-4 text-center max-w-4xl">
//            <h2 className="text-3xl md:text-4xl font-bold mb-10">Para quem é este curso?</h2>
//            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                 <div className="bg-gray-900 p-8 rounded-lg">
//                     <BarChart className="w-12 h-12 text-amber-400 mx-auto mb-4"/>
//                     <h3 className="text-xl font-bold mb-2">Profissionais e Treinadores</h3>
//                     <p className="text-gray-400">Que buscam excelência, segurança e diferenciação no mercado.</p>
//                 </div>
//                 <div className="bg-gray-900 p-8 rounded-lg">
//                     <Award className="w-12 h-12 text-amber-400 mx-auto mb-4"/>
//                     <h3 className="text-xl font-bold mb-2">Atletas de Performance</h3>
//                     <p className="text-gray-400">Que querem uma vantagem competitiva real e sustentável.</p>
//                 </div>
//                 <div className="bg-gray-900 p-8 rounded-lg">
//                     <LightningBolt className="w-12 h-12 text-amber-400 mx-auto mb-4"/>
//                     <h3 className="text-xl font-bold mb-2">Entusiastas do Treino</h3>
//                     <p className="text-gray-400">Cansados de jogar dinheiro fora com promessas vazias.</p>
//                 </div>
//            </div>
//         </div>
//       </section>


//       {/* Pricing/CTA Section */}
//       <section id="investment" className="py-20 md:py-32">
//         <div className="container mx-auto px-4 max-w-2xl text-center">
//             <h2 className="text-3xl md:text-4xl font-bold mb-4">Acesso Imediato ao Conhecimento que Gera Performance</h2>
//             <p className="text-lg text-gray-300 mb-8">Este não é mais um curso, é um <span className="font-bold text-amber-400">divisor de águas</span> na sua carreira e nos seus resultados.</p>

//             <div className="bg-gray-800 rounded-lg p-8 md:p-12 shadow-2xl border border-amber-500/30">
//                 <p className="text-gray-300 text-lg mb-2">Investimento</p>
//                 <p className="text-5xl md:text-6xl font-extrabold text-white mb-2">R$ 799</p>
//                 <p className="text-amber-400 text-lg font-semibold mb-8">ou em 12x de R$ 82,64</p>
//                 <a
//                     href={ctaLink}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="w-full block bg-amber-500 text-gray-900 font-bold text-xl px-10 py-5 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
//                 >
//                     GARANTIR MINHA VAGA
//                 </a>
//             </div>
//             <div className="mt-8 flex flex-wrap justify-center items-center gap-x-6 gap-y-4 text-gray-400">
//                 <div className="flex items-center gap-2">
//                     <Lock className="w-5 h-5"/>
//                     <span>Compra 100% Segura</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                     <Award className="w-5 h-5"/>
//                     <span>Certificado de Conclusão</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                     <Clock className="w-5 h-5"/>
//                     <span>Acesso Imediato e Vitalício</span>
//                 </div>
//             </div>
//         </div>
//       </section>
//     <Footer />
//     </div>
//   );
// }

import React, { useState, useEffect } from 'react';
import rafatopo from "@/assets/rafatopo.png";
import gremio from "@/assets/gremio.png";
import inter from "@/assets/inter.png";
import barcelona from "@/assets/barcelona.png";
import athletico from "@/assets/athletico.png";
import barca from "@/assets/barca.jpg";
import Footer from '@/components/sections/footer';
import Header from '@/components/sections/header';
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";


// --- CONFIGURAÇÃO FIREBASE ---
const firebaseConfig = {
  apiKey: "AIzaSyBZhCUh07Ujkm-CQ7dY4yT6X3GlTNOiFrQ",
  authDomain: "rafabarleze-leads.firebaseapp.com",
  projectId: "rafabarleze-leads",
  storageBucket: "rafabarleze-leads.appspot.com",
  messagingSenderId: "219511341290",
  appId: "1:219511341290:web:1026f05a072e752cc1d793",
  measurementId: "G-RBL7BDQP8B"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// --- ÍCONES SVG ---
const CheckCircle = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const BookOpen = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const BarChart = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
    </svg>
);

const LightningBolt = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
);

const Lock = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
);

const Award = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="8" r="7"></circle>
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
    </svg>
);

const Clock = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
);

const X = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
// --- FIM ÍCONES SVG ---


// --- DADOS ---
// Conteúdo do curso focado apenas no Módulo 1
const courseLessons = [
  "Introdução - A Tríade da Performance e o Papel dos Suplementos",
  "Compreendendo os Tipos de Suplementos e Categorias",
  "Estratégias Essenciais para Ganho de Massa e Performance (Sem Suplementos)",
  "Qualidade e Segurança dos Suplementos: O Que Você Precisa Saber",
  "Perguntas Frequentes (FAQ) e Revisão do Módulo",
];

const clubs = [
  { 
    name: "Grêmio FBPA", 
    logo: (
      <img
          src={gremio}
          alt="Gremio" 
          className="h-14 w-auto mb-2 md:mb-0 md:mr-2"
          onError={(e) => e.target.src = 'https://placehold.co/100x100/ffffff/1a202c?text=Gremio'}
      />
    )
  },
  { 
    name: "Athletico Paranaense", 
    logo: (
      <img
          src={athletico}
          alt="Athletico" 
          className="h-14 w-auto mb-2 md:mb-0 md:mr-2"
          onError={(e) => e.target.src = 'https://placehold.co/100x100/ffffff/1a202c?text=Athletico'}
      />
    )
  },
  { 
    name: "SC Internacional", 
    logo: (
      <img
          src={inter}
          alt="Inter" 
          className="h-auto w-14 mb-2 md:mb-0 md:mr-2"
          onError={(e) => e.target.src = 'https://placehold.co/100x100/ffffff/1a202c?text=Inter'}
      />
    )
  },
    { 
    name: "Barça Sports Science Week", 
    logo: (
      <img
          src={barcelona}
          alt="Barcelona" 
          className="h-auto w-14 mb-2 md:mb-0 md:mr-2"
          onError={(e) => e.target.src = 'https://placehold.co/100x100/ffffff/1a202c?text=Barca'}
      />
    )
  },
];

// --- COMPONENTE MODAL ---
const LeadModal = ({ isOpen, onClose, onSubmit, isLoading, ctaLink }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) {
      setError('Por favor, preencha seu nome e email.');
      return;
    }
    setError('');
    await onSubmit(name, email);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg p-8 md:p-12 shadow-2xl border border-amber-500/30 w-full max-w-lg relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Fechar modal"
        >
          <X className="w-6 h-6" />
        </button>
        
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center text-white">Quase lá!</h2>
        <p className="text-gray-300 mb-6 text-center">
          Para garantir sua vaga, por favor, informe seu nome e email abaixo.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-amber-400 mb-1">Nome</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Seu nome completo"
              disabled={isLoading}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-amber-400 mb-1">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="seu.email@exemplo.com"
              disabled={isLoading}
            />
          </div>
          
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          
          <button
            type="submit"
            className="w-full block bg-amber-500 text-gray-900 font-bold text-xl px-10 py-5 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? 'ENVIANDO...' : 'GARANTIR MINHA VAGA'}
          </button>
        </form>
      </div>
    </div>
  );
};


// --- COMPONENTE PRINCIPAL ---
export default function Suplementacao() {
  const ctaLink = "https://pay.kiwify.com.br/ORckiuo";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);

  // Efeito para autenticar usuário anonimamente no Firebase ao carregar
  useEffect(() => {
    signInAnonymously(auth)
      .then(() => {
        console.log("Usuário anônimo autenticado.");
        setIsAuthReady(true);
      })
      .catch((error) => {
        console.error("Erro na autenticação anônima: ", error);
        setIsAuthReady(true); // Mesmo com erro, permite tentar enviar (pode falhar)
      });
  }, []);

  const handleOpenModal = (e) => {
    e.preventDefault(); // Impede o link de navegar
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmitLead = async (name, email) => {
    if (!isAuthReady) {
      console.error("Autenticação do Firebase não está pronta.");
      // Adicionar mensagem de erro para o usuário aqui
      return;
    }

    setIsLoading(true);
    const origin = 'Pré-Checkout Curso Suplementação';
    
    try {
      await addDoc(collection(db, "pre_checkout_curso_suplementacao"), {
        name: name,
        email: email,
        origin: origin,
        timestamp: new Date()
      });
      
      console.log("Lead salvo com sucesso!");
      
      // Redireciona para o checkout
      window.location.href = ctaLink;

    } catch (error) {
      console.error("Erro ao salvar lead no Firestore: ", error);
      // Adicionar lógica para informar o usuário do erro
      // Mesmo com erro, podemos optar por redirecionar para o checkout
      // window.location.href = ctaLink; 
      setIsLoading(false);
      // Mostrar um erro no modal aqui?
    }
  };


  return (
    <div className="bg-gray-900 text-white font-sans">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
        <img 
            src={rafatopo}
            alt="Rafael Barleze em palestra de ciência do esporte"
            className="absolute inset-0 w-full h-full object-cover object-center lg:object-top"
            onError={(e) => e.target.src = 'https://placehold.co/1920x1080/1a202c/e2e8f0?text=Rafael+Barleze+Palestra'}
        />
        <div className="relative z-20 container mx-auto px-4 py-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-4">
            <span className="block text-amber-400">Ganho de Massa Magra e Performance:</span>
            <span className="block">Suplementação com Base Científica.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-200 mb-8">
            Abri a caixa-preta dos maiores clubes do Brasil para entregar a você o conhecimento científico que transforma esforço em resultados.
          </p>
          <a
            href={ctaLink}
            onClick={handleOpenModal} // Abre o modal ao invés de navegar
            className="inline-block bg-amber-500 text-gray-900 font-bold text-lg px-10 py-4 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            QUERO DOMINAR A SUPLEMENTAÇÃO
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-800 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Clock className="w-12 h-12 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">CONTEÚDO DIRETO AO PONTO</h3>
              <p className="text-gray-400">Aprofundamento técnico com didática para aplicação imediata.</p>
            </div>
            <div className="flex flex-col items-center">
              <BookOpen className="w-12 h-12 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">BASEADO EM EVIDÊNCIAS</h3>
              <p className="text-gray-400">Chega de achismos. Aprenda o que a ciência realmente comprova.</p>
            </div>
            <div className="flex flex-col items-center">
              <LightningBolt className="w-12 h-12 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">APLICABILIDADE IMEDIATA</h3>
              <p className="text-gray-400">Para atletas, pacientes e para otimizar seus próprios resultados.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Agitation Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Você está realmente extraindo o máximo do seu treino e dos seus suplementos?</h2>
          <p className="text-lg text-gray-300 mb-6">
            A diferença entre um atleta de elite e um entusiasta bem-intencionado não está no esforço, mas na <span className="text-amber-400 font-semibold">estratégia</span>. A suplementação, quando feita sem conhecimento, é como navegar sem bússola: um desperdício de tempo, dinheiro e, pior, de potencial.
          </p>
          <p className="text-lg text-gray-300">
            Neste curso, você não vai receber "dicas". Você vai construir um raciocínio clínico e fisiológico para entender o <span className="font-bold">que, quando e por que</span> usar os suplementos mais eficazes para ganho de massa magra e performance.
          </p>
        </div>
      </section>
      
      {/* Course Content Section (Modificada) */}
      <section className="bg-gray-800 py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">O Mapa da Suplementação de Resultado</h2>
            <p className="text-lg text-gray-300">Desenhado com a profundidade de um congresso, mas com a didática de uma mentoria.</p>
          </div>
          <div className="bg-gray-900 rounded-lg shadow-2xl p-6 md:p-10">
            <h3 className="text-2xl font-semibold text-white mb-6 text-center">O que você vai dominar neste curso:</h3>
            <ul className="space-y-4">
              {courseLessons.map((lesson, index) => (
                <li key={index} className="flex items-start text-gray-300 text-lg">
                  <CheckCircle className="w-6 h-6 mr-3 mt-1 text-green-400 flex-shrink-0" />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      
      {/* Instructor Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/3 w-full flex justify-center">
              <img 
                  src={barca}
                  alt="Rafael Barleze" 
                  className="rounded-lg shadow-2xl object-cover w-full max-w-sm"
                  onError={(e) => e.target.src = 'https://placehold.co/600x800/1a202c/e2e8f0?text=Rafael+Barleze+Barca'}
              />
            </div>
            <div className="lg:w-2/3">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Seu Mentor: Rafael Barleze</h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                "Nos últimos 8 anos, minha rotina foi dentro dos maiores clubes do Brasil. Como Coordenador Científico e de Performance no <span className="font-semibold text-amber-400">Grêmio, Athletico Paranaense e Internacional</span>, minha missão era uma só: usar a ciência para gerar resultados e quebrar recordes."
              </p>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                "Nessa jornada, desenvolvi e validei um método que me levou a ser o <span className="font-semibold text-amber-400">primeiro sul-americano a palestrar no Barça Sports Science Week</span>. Agora, decidi abrir essa caixa-preta e entregar a você as mesmas ferramentas que usei nos bastidores para transformar sua carreira."
              </p>
              <div className="flex flex-wrap gap-4">
                  {clubs.map((club) => (
                    <div key={club.name} className="flex flex-col items-center text-center p-2 rounded-lg">
                      {club.logo}
                      <span className="text-xs font-bold text-[#ddb36e]">{club.name}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="bg-gray-800 py-20 md:py-32">
        <div className="container mx-auto px-4 text-center max-w-4xl">
           <h2 className="text-3xl md:text-4xl font-bold mb-10">Para quem é este curso?</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="bg-gray-900 p-8 rounded-lg">
                   <BarChart className="w-12 h-12 text-amber-400 mx-auto mb-4"/>
                   <h3 className="text-xl font-bold mb-2">Profissionais e Treinadores</h3>
                   <p className="text-gray-400">Que buscam excelência, segurança e diferenciação no mercado.</p>
               </div>
               <div className="bg-gray-900 p-8 rounded-lg">
                   <Award className="w-12 h-12 text-amber-400 mx-auto mb-4"/>
                   <h3 className="text-xl font-bold mb-2">Atletas de Performance</h3>
                   <p className="text-gray-400">Que querem uma vantagem competitiva real e sustentável.</p>
               </div>
               <div className="bg-gray-900 p-8 rounded-lg">
                   <LightningBolt className="w-12 h-12 text-amber-400 mx-auto mb-4"/>
                   <h3 className="text-xl font-bold mb-2">Entusiastas do Treino</h3>
                   <p className="text-gray-400">Cansados de jogar dinheiro fora com promessas vazias.</p>
               </div>
           </div>
        </div>
      </section>


      {/* Pricing/CTA Section (Modificada) */}
      <section id="investment" className="py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-2xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Acesso Imediato ao Conhecimento que Gera Performance</h2>
            <p className="text-lg text-gray-300 mb-8">Este não é mais um curso, é um <span className="font-bold text-amber-400">divisor de águas</span> na sua carreira e nos seus resultados.</p>

            <div className="bg-gray-800 rounded-lg p-8 md:p-12 shadow-2xl border border-amber-500/30">
                <p className="text-gray-300 text-lg mb-4">Tenha acesso agora ao mapa completo:</p>
                <a
                  href={ctaLink}
                  onClick={handleOpenModal} // Abre o modal
                  className="w-full block bg-amber-500 text-gray-900 font-bold text-xl px-10 py-5 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 cursor-pointer"
                >
                  GARANTIR MINHA VAGA
                </a>
            </div>
            <div className="mt-8 flex flex-wrap justify-center items-center gap-x-6 gap-y-4 text-gray-400">
                <div className="flex items-center gap-2">
                    <Lock className="w-5 h-5"/>
                    <span>Compra 100% Segura</span>
                </div>
                <div className="flex items-center gap-2">
                    <Award className="w-5 h-5"/>
                    <span>Certificado de Conclusão</span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5"/>
                    <span>Acesso Imediato e Vitalício</span>
                </div>
            </div>
        </div>
      </section>
      
      <Footer />

      {/* Modal de Captura de Lead */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitLead}
        isLoading={isLoading}
        ctaLink={ctaLink}
      />
    </div>
  );
}