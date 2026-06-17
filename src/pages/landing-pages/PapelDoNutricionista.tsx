// import React, { useEffect } from 'react';
// import Header from '@/components/sections/header';
// import Footer from '@/components/sections/footer';
// import gremio from "@/assets/gremio.png";
// import inter from "@/assets/inter.png";
// import barcelona from "@/assets/barcelona.png";
// import athletico from "@/assets/athletico.png";
// import rafanutri from "@/assets/rafanutri.jpg";
// import rafacircle from "@/assets/rafacircle.png";


// // COLOR PALETTE:
// // Light Beige: #e0cdad
// // Dark Lead: #1a1e23
// // Darker Card: #1d222a
// // Medium Gray: #3c3c3c
// // Gold: #ddb36e

// // --- MOCK ICONS (for single-file component) ---
// const CheckCircle2 = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
//     <path d="m9 12 2 2 4-4" />
//   </svg>
// );

// const Award = ({ className }) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//     <circle cx="12" cy="8" r="7" />
//     <polyline points="8.21 13.89 7 23 12 17 17 23 15.79 13.88" />
//   </svg>
// );

// const BookOpen = ({ className }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//         <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
//         <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
//     </svg>
// );

// const Users = ({ className }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//         <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
//         <circle cx="9" cy="7" r="4" />
//         <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
//         <path d="M16 3.13a4 4 0 0 1 0 7.75" />
//     </svg>
// );

// const Star = ({ className }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//         <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
//     </svg>
// );

  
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


// // --- MAIN COMPONENT ---
// export default function App() {
//   useEffect(() => {
//     const link = document.createElement('link');
//     link.rel = 'stylesheet';
//     link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800;900&display=swap';
//     document.head.appendChild(link);
//     return () => {
//       document.head.removeChild(link);
//     };
//   }, []);

//   const courseModules = [
//     { title: "Aula 1 — O Papel Essencial do Nutricionista na Alta Performance", description: "Mostra por que, em calendários extenuantes e viagens longas, a nutrição estratégica é o principal motor de recuperação. Você verá evidências de que carboidratos e proteínas lideram a eficácia e entenderá a lacuna de representatividade do nutricionista, assumindo um lugar de protagonismo." },
//     { title: "Aula 2 — Fundamentos da Recuperação: o quê, quando e como", description: "Estrutura a recuperação em três perguntas: o que recuperar (glicogênio, dano tecidual, inflamação), quando (fase aguda vs. crônica) e como (protocolos práticos), integrando sono, suplementação e macronutrientes para transformar a 'janela anabólica' em resultados." },
//     { title: "Aula 3 — Recovery de 36 horas e personalização por biomarcadores", description: "Traduz a ciência em um plano de 36h (pós-jogo, MD+1, MD+2), alinhando proteína, carboidratos e fitoquímicos chave. Ensina a ler biomarcadores (CK, PCR, fadiga) para ajustar intervenções com precisão clínica e individualizada." },
//     { title: "Aula 4 — O que sabota e o que acelera: álcool vs. beterraba (nitratos)", description: "Decisões que mudam o dia seguinte: o impacto negativo do álcool na recuperação e o efeito positivo do suco de beterraba (nitratos) para acelerar a função neuromuscular, com protocolos objetivos de timing e dose." },
//     { title: "Aula 5 — O Nutricionista como Arquiteto da Performance", description: "Posiciona o nutricionista como estrategista que periodiza a nutrição e dialoga com a comissão. Discute comunicação e liderança para sair do rótulo 'do cardápio' e operar como elo entre ciência e vitória." }
//   ];

//   const targetAudience = [
//     "Nutricionistas que desejam migrar ou se especializar na área esportiva.",
//     "Estudantes de Nutrição em busca de um diferencial prático para o mercado.",
//     "Profissionais de Educação Física que querem aprofundar seus conhecimentos em nutrição.",
//     "Nutricionistas que já atuam no esporte e buscam estratégias validadas na elite."
//   ];
  
//   const testimonials = [
//     { name: "Juliana S.", role: "Nutricionista Esportiva", text: "O curso do Rafael foi um divisor de águas. A abordagem prática, vinda de quem está no campo, não tem preço. Hoje aplico as estratégias com muito mais segurança." },
//     { name: "Marcos V.", role: "Estudante de Nutrição", text: "Saí da faculdade com uma visão completamente diferente. O curso me deu a confiança que eu precisava para buscar minha primeira oportunidade em um clube." },
//     { name: "Carla M.", role: "Coordenadora de Performance", text: "Mesmo não sendo nutricionista, o curso me deu ferramentas para dialogar melhor com a equipe de nutrição e entender o impacto real do trabalho deles. Indispensável." }
//   ];


//   return (
//     <div className="bg-[#1a1e23] text-[#e0cdad] [font-family:_'Inter',_sans-serif] leading-relaxed">
//       {/* Header */}
//       {/* <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a1e23]/80 backdrop-blur-sm">
//         <div className="container mx-auto px-6 py-4 flex justify-between items-center">
//           <Logo />
//           <a href="#investment" className="bg-[#ddb36e] text-[#1a1e23] font-bold py-2 px-6 rounded-lg hover:bg-[#e0cdad] transition-colors duration-300">
//             INSCREVA-SE
//           </a>
//         </div>
//       </header> */}
//       <Header />

//       {/* Hero Section */}
//       <main>
//         <section className="relative text-center pt-36 pb-32 px-4 overflow-hidden">
//           <img 
//             src={rafanutri} 
//             alt="Rafael Barleze"
//             // CORREÇÃO 1: Adicionado 'object-center' para mobile e 'lg:object-top' para desktop
//             className="absolute inset-0 w-full h-full object-cover object-center lg:object-top opacity-30" 
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-[#1a1e23] via-[#1a1e23]/50 to-transparent"></div>
          
//           <div className="relative z-10 container mx-auto max-w-4xl">
//             <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
//               <span className="bg-gradient-to-r from-[#ddb36e] to-[#e0cdad] bg-clip-text text-transparent">O Papel do Nutricionista na Alta Performance</span>
//             </h2>
//             <p className="text-lg md:text-xl text-[#e0cdad]/80 mb-10 max-w-3xl mx-auto">
//               Aprenda as intervenções estratégicas que separam os nutricionistas comuns dos protagonistas na elite do esporte.
//             </p>
//             <a href="#investment" className="inline-block bg-[#ddb36e] text-[#1a1e23] font-bold py-4 px-10 rounded-md text-lg hover:bg-[#e0cdad] transition-all transform hover:scale-105">
//               GARANTIR MINHA VAGA
//             </a>
//           </div>
//         </section>

//         {/* Course Details Section */}
//         <section id="course" className="py-20 px-4 bg-[#1d222a]">
//           <div className="container mx-auto max-w-4xl">
//             <div className="text-center mb-16">
//               <BookOpen className="w-12 h-12 text-[#ddb36e] mx-auto mb-4" />
//               <h3 className="text-4xl font-bold">O Que Você Vai Dominar</h3>
//               <p className="text-lg text-[#e0cdad]/70 mt-3">Um plano de 5 aulas para você se tornar um especialista em recuperação e performance.</p>
//             </div>
//             <div className="space-y-6">
//               {courseModules.map((module, index) => (
//                 <div key={index} className="bg-[#1a1e23] p-6 rounded-lg border border-[#3c3c3c] flex items-start space-x-5 transition-all hover:border-[#ddb36e] hover:scale-[1.02]">
//                   <div className="flex-shrink-0 bg-[#1d222a] rounded-full w-12 h-12 flex items-center justify-center border border-[#3c3c3c]">
//                     <span className="font-bold text-xl text-[#ddb36e]">{index + 1}</span>
//                   </div>
//                   <div>
//                     <h4 className="text-xl font-bold text-[#e0cdad]">{module.title}</h4>
//                     <p className="text-[#e0cdad]/70 mt-1">{module.description}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* For Whom Section */}
//         <section id="for-whom" className="py-20 px-4">
//           <div className="container mx-auto max-w-4xl text-center">
//             <Users className="w-12 h-12 text-[#ddb36e] mx-auto mb-4" />
//             <h3 className="text-4xl font-bold">Para Quem é Este Curso?</h3>
//             <div className="mt-10 grid md:grid-cols-2 gap-6 text-left">
//                 {targetAudience.map((target, index) => (
//                     <div key={index} className="flex items-start space-x-3 p-4">
//                         <CheckCircle2 className="w-7 h-7 text-[#ddb36e] flex-shrink-0 mt-1" />
//                         <p className="text-lg text-[#e0cdad]/90">{target}</p>
//                     </div>
//                 ))}
//             </div>
//           </div>
//         </section>

//         {/* Testimonials Section */}
//         {/* <section id="testimonials" className="py-20 px-4 bg-[#1d222a]">
//             <div className="container mx-auto max-w-5xl">
//                 <div className="text-center mb-16">
//                     <h3 className="text-4xl font-bold">O Que Dizem Nossos Alunos</h3>
//                     <p className="text-lg text-[#e0cdad]/70 mt-3">Resultados reais de quem já aplicou o método.</p>
//                 </div>
//                 <div className="grid md:grid-cols-3 gap-8">
//                     {testimonials.map((testimonial, index) => (
//                         <div key={index} className="bg-[#1a1e23] p-8 rounded-lg border border-[#3c3c3c] flex flex-col">
//                             <div className="flex mb-4">
//                                 {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-[#ddb36e]" />)}
//                             </div>
//                             <p className="text-[#e0cdad]/80 mb-6 flex-grow">"{testimonial.text}"</p>
//                             <div>
//                                 <p className="font-bold text-[#e0cdad] text-lg">{testimonial.name}</p>
//                                 <p className="text-[#ddb36e]">{testimonial.role}</p>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section> */}

//         {/* Mentor Section */}
//         <section id="mentor" className="py-20 px-4">
//           <div className="container mx-auto max-w-5xl">
//             <div className="bg-[#1d222a] border border-[#3c3c3c] p-8 md:p-12 rounded-lg flex flex-col md:flex-row items-center gap-10">
//               <img 
//                 src={rafacircle}
//                 alt="Rafael Barleze"
//                 className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-4 border-[#ddb36e] flex-shrink-0"
//               />
//               <div className="text-center md:text-left">
//                 <h4 className="text-4xl font-bold text-[#e0cdad]">Conheça seu Mentor: Rafael Barleze</h4>
//                 <p className="text-lg text-[#ddb36e] my-4">Aprenda com quem tem experiência de campo e dos bastidores de grandes times, na prática.</p>
//                 <ul className="space-y-3 text-left">
//                   <li className="flex items-start"><Award className="w-5 h-5 text-[#ddb36e] mr-3 mt-1 shrink-0" /><span>Primeiro sul-americano a palestrar no <strong>Barça Sports Science Week</strong>.</span></li>
//                   <li className="flex items-start">
//                     <Award className="w-5 h-5 text-[#ddb36e] mr-3 mt-1 shrink-0" />
//                     <div>
//                       <span>Coordenador Científico e de Performance nos <strong>maiores clubes do Brasil</strong>.</span>
//                     </div>
//                   </li>
//                   <li className="flex items-start"><Award className="w-5 h-5 text-[#ddb36e] mr-3 mt-1 shrink-0" /><span>Nutricionista (CRN8 15152) e Prof. de Educação Física (CREF/RS 743) com especialização em Ciências do Esporte.</span></li>
//                   <div className="flex flex-row items-center gap-x-4 mt-2">
//                     {clubs.map((club) => (
//                     <div key={club.name} className="flex flex-col items-center gap-1">
//                       {club.logo}
//                       <span className="text-xs font-bold text-center text-[#ddb36e] mt-1">{club.name}</span>
//                     </div>
//                     ))}
//                   </div>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Investment Section */}
//         <section id="investment" className="py-20 px-4 bg-[#1d222a]">
//           <div className="container mx-auto max-w-3xl text-center">
//             <h3 className="text-4xl md:text-5xl font-bold mb-4">Seu Investimento Para Entrar na Elite</h3>
//             {/* CORREÇÃO 2: Alterada a margem de 'my-8' para 'mt-8 mb-12' para criar mais espaço abaixo */}
//             <p className="text-5xl font-black mt-8 text-[#ddb36e] mb-4">R$ 199,90</p>
//             <p className="text-lg font-semibold mb-12">ou em 12x de R$ 20,67</p>
//             <div className="bg-[#1a1e23] border border-[#3c3c3c] rounded-lg p-8 max-w-md mx-auto text-left space-y-4">
//                 <p className="flex items-center text-lg"><CheckCircle2 className="w-6 h-6 mr-3 text-[#ddb36e]" /> <strong>5 aulas</strong>&nbsp;em vídeo, diretas ao ponto.</p>
//                 <p className="flex items-center text-lg"><CheckCircle2 className="w-6 h-6 mr-3 text-[#ddb36e]" /> Acesso&nbsp;<strong>vitalício</strong>&nbsp;ao conteúdo.</p>
//                 <p className="flex items-center text-lg"><CheckCircle2 className="w-6 h-6 mr-3 text-[#ddb36e]" /> <strong>Certificado</strong>&nbsp;de conclusão.</p>
//                 <p className="flex items-center text-lg"><CheckCircle2 className="w-6 h-6 mr-3 text-[#ddb36e]" /> Estratégias&nbsp;<strong>validadas em campo</strong>.</p>
//             </div>
//             <a href="https://pay.kiwify.com.br/RdatdUx" className="inline-block bg-[#ddb36e] text-[#1a1e23] font-bold py-4 px-12 rounded-md text-xl hover:bg-[#e0cdad] transition-all transform hover:scale-105 mt-10">
//               QUERO TRANSFORMAR MINHA CARREIRA
//             </a>
//             <p className="mt-6 text-sm text-[#e0cdad]/50">Garantia incondicional de 7 dias.</p>
//           </div>
// </section>
//       </main>
//       <Footer />
//     </div>
//   );
// }

import React, { useEffect, useState } from 'react'; // Adicionado useState
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";

import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import gremio from "@/assets/gremio.png";
import inter from "@/assets/inter.png";
import barcelona from "@/assets/barcelona.png";
import athletico from "@/assets/athletico.png";
import rafanutri from "@/assets/rafanutri.jpg";
import rafacircle from "@/assets/rafacircle.png";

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


// COLOR PALETTE:
// Light Beige: #e0cdad
// Dark Lead: #1a1e23
// Darker Card: #1d222a
// Medium Gray: #3c3c3c
// Gold: #ddb36e

// --- MOCK ICONS (for single-file component) ---
const CheckCircle2 = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const Award = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 17 17 23 15.79 13.88" />
  </svg>
);

const BookOpen = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
);

const Users = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

const Star = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
);

// Ícone X para o modal
const X = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

  
  const clubs = [
    { 
      name: "Grêmio FBPA", 
      logo: (
        <img
            src={gremio}
            alt="Gremio" 
            className="h-14 w-auto mb-2 md:mb-0 md:mr-2"
            onError={(e) => e.target.src = 'https://placehold.co/100x100/ffffff/1a1e23?text=Gremio'}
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
            onError={(e) => e.target.src = 'https://placehold.co/100x100/ffffff/1a1e23?text=Athletico'}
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
            onError={(e) => e.target.src = 'https://placehold.co/100x100/ffffff/1a1e23?text=Inter'}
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
            onError={(e) => e.target.src = 'https://placehold.co/100x100/ffffff/1a1e23?text=Barca'}
        />
      )
    },
  ];

// --- COMPONENTE MODAL ---
const LeadModal = ({ isOpen, onClose, onSubmit, isLoading }) => {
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
      <div className="bg-[#1d222a] rounded-lg p-8 md:p-12 shadow-2xl border border-[#ddb36e]/30 w-full max-w-lg relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#e0cdad]/60 hover:text-white transition-colors"
          aria-label="Fechar modal"
        >
          <X className="w-6 h-6" />
        </button>
        
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center text-white">Quase lá!</h2>
        <p className="text-[#e0cdad]/80 mb-6 text-center">
          Para garantir sua vaga, por favor, informe seu nome e email abaixo.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[#ddb36e] mb-1">Nome</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-[#1a1e23] text-white border border-[#3c3c3c] focus:outline-none focus:ring-2 focus:ring-[#ddb36e]"
              placeholder="Seu nome completo"
              disabled={isLoading}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#ddb36e] mb-1">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-[#1a1e23] text-white border border-[#3c3c3c] focus:outline-none focus:ring-2 focus:ring-[#ddb36e]"
              placeholder="seu.email@exemplo.com"
              disabled={isLoading}
            />
          </div>
          
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          
          <button
            type="submit"
            className="w-full block bg-[#ddb36e] text-[#1a1e23] font-bold text-xl px-10 py-5 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? 'ENVIANDO...' : 'GARANTIR MINHA VAGA'}
          </button>
        </form>
      </div>
    </div>
  );
};


// --- MAIN COMPONENT ---
export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const ctaLink = "https://pay.hotmart.com/P103725217Y"; // Link de checkout deste curso

  useEffect(() => {
    // Facebook Pixel: ViewContent
    if (window.fbq) {
      window.fbq('track', 'ViewContent', {
        content_name: 'Papel do Nutricionista na Alta Performance',
        content_category: 'Curso',
        content_ids: ['papel-nutri'],
        content_type: 'product'
      });
    }

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800;900&display=swap';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Efeito para autenticar usuário anonimamente no Firebase
  useEffect(() => {
    signInAnonymously(auth)
      .then(() => {
        console.log("Usuário anônimo autenticado.");
        setIsAuthReady(true);
      })
      .catch((error) => {
        console.error("Erro na autenticação anônima: ", error);
        setIsAuthReady(true); // Permite tentar enviar mesmo com erro
      });
  }, []);

  // Handlers do Modal
  const handleOpenModal = (e) => {
    e.preventDefault(); // Impede o link de navegar
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // Handler de Submit do Lead
  const handleSubmitLead = async (name, email) => {
    if (!isAuthReady) {
      console.error("Autenticação do Firebase não está pronta.");
      return;
    }

    setIsLoading(true);
    const origin = 'Pré-Checkout Curso Papel Nutri';
    
    try {
      // Altera a coleção para a correta
      await addDoc(collection(db, "pre_checkout_curso_papel_nutri"), {
        name: name,
        email: email,
        origin: origin,
        timestamp: new Date()
      });
      
      console.log("Lead saved successfully!");
      
      // Facebook Pixel: Lead
      if (window.fbq) {
        window.fbq('track', 'Lead', {
          content_name: 'Curso Papel do Nutri',
          status: 'success'
        });
      }
      
      // Redireciona para o checkout
      window.location.href = `https://pay.hotmart.com/P103725217Y?email=${encodeURIComponent(email)}`;

    } catch (error) {
      console.error("Erro ao salvar lead no Firestore: ", error);
      setIsLoading(false);
      // Opcional: mostrar erro no modal
    }
  };


  const courseModules = [
    { title: "Aula 1 — O Papel Essencial do Nutricionista na Alta Performance", description: "Mostra por que, em calendários extenuantes e viagens longas, a nutrição estratégica é o principal motor de recuperação. Você verá evidências de que carboidratos e proteínas lideram a eficácia e entenderá a lacuna de representatividade do nutricionista, assumindo um lugar de protagonismo." },
    { title: "Aula 2 — Fundamentos da Recuperação: o quê, quando e como", description: "Estrutura a recuperação em três perguntas: o que recuperar (glicogênio, dano tecidual, inflamação), quando (fase aguda vs. crônica) e como (protocolos práticos), integrando sono, suplementação e macronutrientes para transformar a 'janela anabólica' em resultados." },
    { title: "Aula 3 — Recovery de 36 horas e personalização por biomarcadores", description: "Traduz a ciência em um plano de 36h (pós-jogo, MD+1, MD+2), alinhando proteína, carboidratos e fitoquímicos chave. Ensina a ler biomarcadores (CK, PCR, fadiga) para ajustar intervenções com precisão clínica e individualizada." },
    { title: "Aula 4 — O que sabota e o que acelera: álcool vs. beterraba (nitratos)", description: "Decisões que mudam o dia seguinte: o impacto negativo do álcool na recuperação e o efeito positivo do suco de beterraba (nitratos) para acelerar a função neuromuscular, com protocolos objetivos de timing e dose." },
    { title: "Aula 5 — O Nutricionista como Arquiteto da Performance", description: "Posiciona o nutricionista como estrategista que periodiza a nutrição e dialoga com a comissão. Discute comunicação e liderança para sair do rótulo 'do cardápio' e operar como elo entre ciência e vitória." }
  ];

  const targetAudience = [
    "Nutricionistas que desejam migrar ou se especializar na área esportiva.",
    "Estudantes de Nutrição em busca de um diferencial prático para o mercado.",
    "Profissionais de Educação Física que querem aprofundar seus conhecimentos em nutrição.",
    "Nutricionistas que já atuam no esporte e buscam estratégias validadas na elite."
  ];
  
  const testimonials = [
    { name: "Juliana S.", role: "Nutricionista Esportiva", text: "O curso do Rafael foi um divisor de águas. A abordagem prática, vinda de quem está no campo, não tem preço. Hoje aplico as estratégias com muito mais segurança." },
    { name: "Marcos V.", role: "Estudante de Nutrição", text: "Saí da faculdade com uma visão completamente diferente. O curso me deu a confiança que eu precisava para buscar minha primeira oportunidade em um clube." },
    { name: "Carla M.", role: "Coordenadora de Performance", text: "Mesmo não sendo nutricionista, o curso me deu ferramentas para dialogar melhor com a equipe de nutrição e entender o impacto real do trabalho deles. Indispensável." }
  ];


  return (
    <div className="bg-[#1a1e23] text-[#e0cdad] [font-family:_'Inter',_sans-serif] leading-relaxed">
      <Header />

      {/* Hero Section */}
      <main>
        <section className="relative text-center pt-36 pb-32 px-4 overflow-hidden">
          <img 
            src={rafanutri} 
            alt="Rafael Barleze"
            // CORREÇÃO 1: Adicionado 'object-center' para mobile e 'lg:object-top' para desktop
            className="absolute inset-0 w-full h-full object-cover object-center lg:object-top opacity-30" 
            onError={(e) => e.target.src = 'https://placehold.co/1920x1080/1a1e23/e0cdad?text=Rafael+Barleze'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1e23] via-[#1a1e23]/50 to-transparent"></div>
          
          <div className="relative z-10 container mx-auto max-w-4xl">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
              <span className="bg-gradient-to-r from-[#ddb36e] to-[#e0cdad] bg-clip-text text-transparent">O Papel do Nutricionista na Alta Performance</span>
            </h2>
            <p className="text-lg md:text-xl text-[#e0cdad]/80 mb-10 max-w-3xl mx-auto">
              Aprenda as intervenções estratégicas que separam os nutricionistas comuns dos protagonistas na elite do esporte.
            </p>
            <a 
              href={ctaLink} // Link original
              onClick={handleOpenModal} // Adicionado onClick
              className="inline-block bg-[#ddb36e] text-[#1a1e23] font-bold py-4 px-10 rounded-md text-lg hover:bg-[#e0cdad] transition-all transform hover:scale-105"
            >
              GARANTIR MINHA VAGA
            </a>
          </div>
        </section>

        {/* Course Details Section */}
        <section id="course" className="py-20 px-4 bg-[#1d222a]">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <BookOpen className="w-12 h-12 text-[#ddb36e] mx-auto mb-4" />
              <h3 className="text-4xl font-bold">O Que Você Vai Dominar</h3>
              <p className="text-lg text-[#e0cdad]/70 mt-3">Um plano de 5 aulas para você se tornar um especialista em recuperação e performance.</p>
            </div>
            <div className="space-y-6">
              {courseModules.map((module, index) => (
                <div key={index} className="bg-[#1a1e23] p-6 rounded-lg border border-[#3c3c3c] flex items-start space-x-5 transition-all hover:border-[#ddb36e] hover:scale-[1.02]">
                  <div className="flex-shrink-0 bg-[#1d222a] rounded-full w-12 h-12 flex items-center justify-center border border-[#3c3c3c]">
                    <span className="font-bold text-xl text-[#ddb36e]">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#e0cdad]">{module.title}</h4>
                    <p className="text-[#e0cdad]/70 mt-1">{module.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* For Whom Section */}
        <section id="for-whom" className="py-20 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <Users className="w-12 h-12 text-[#ddb36e] mx-auto mb-4" />
            <h3 className="text-4xl font-bold">Para Quem é Este Curso?</h3>
            <div className="mt-10 grid md:grid-cols-2 gap-6 text-left">
                {targetAudience.map((target, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4">
                        <CheckCircle2 className="w-7 h-7 text-[#ddb36e] flex-shrink-0 mt-1" />
                        <p className="text-lg text-[#e0cdad]/90">{target}</p>
                    </div>
                ))}
            </div>
          </div>
        </section>

        {/* Mentor Section */}
        <section id="mentor" className="py-20 px-4">
          <div className="container mx-auto max-w-5xl">
            <div className="bg-[#1d222a] border border-[#3c3c3c] p-8 md:p-12 rounded-lg flex flex-col md:flex-row items-center gap-10">
              <img 
                src={rafacircle}
                alt="Rafael Barleze"
                className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-4 border-[#ddb36e] flex-shrink-0"
                onError={(e) => e.target.src = 'https://placehold.co/224x224/e0cdad/1a1e23?text=RB'}
              />
              <div className="text-center md:text-left">
                <h4 className="text-4xl font-bold text-[#e0cdad]">Conheça seu Mentor: Rafael Barleze</h4>
                <p className="text-lg text-[#ddb36e] my-4">Aprenda com quem tem experiência de campo e dos bastidores de grandes times, na prática.</p>
                <ul className="space-y-3 text-left">
                  <li className="flex items-start"><Award className="w-5 h-5 text-[#ddb36e] mr-3 mt-1 shrink-0" /><span>Primeiro sul-americano a palestrar no <strong>Barça Sports Science Week</strong>.</span></li>
                  <li className="flex items-start">
                    <Award className="w-5 h-5 text-[#ddb36e] mr-3 mt-1 shrink-0" />
                    <div>
                      <span>Coordenador Científico e de Performance nos <strong>maiores clubes do Brasil</strong>.</span>
                    </div>
                  </li>
                  <li className="flex items-start"><Award className="w-5 h-5 text-[#ddb36e] mr-3 mt-1 shrink-0" /><span>Nutricionista (CRN8 15152) e Prof. de Educação Física (CREF/RS 743) com especialização em Ciências do Esporte.</span></li>
                  <div className="flex flex-row items-center gap-x-4 mt-2">
                    {clubs.map((club) => (
                    <div key={club.name} className="flex flex-col items-center gap-1">
                      {club.logo}
                      <span className="text-xs font-bold text-center text-[#ddb36e] mt-1">{club.name}</span>
                    </div>
                    ))}
                  </div>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Investment Section */}
        <section id="investment" className="py-20 px-4 bg-[#1d222a]">
          <div className="container mx-auto max-w-3xl text-center">
            {/* <h3 className="text-4xl md:text-5xl font-bold mb-4">Seu Investimento Para Entrar na Elite</h3> */}
            {/* CORREÇÃO 2: Alterada a margem de 'my-8' para 'mt-8 mb-12' para criar mais espaço abaixo */}
            {/* <p className="text-5xl font-black mt-8 text-[#ddb36e] mb-4">R$ 199,90</p> */}
            {/* <p className="text-lg font-semibold mb-12">ou em 12x de R$ 20,67</p> */}
            <div className="bg-[#1a1e23] border border-[#3c3c3c] rounded-lg p-8 max-w-md mx-auto text-left space-y-4">
                <p className="flex items-center text-lg"><CheckCircle2 className="w-6 h-6 mr-3 text-[#ddb36e]" /> <strong>5 aulas</strong>&nbsp;em vídeo, diretas ao ponto.</p>
                <p className="flex items-center text-lg"><CheckCircle2 className="w-6 h-6 mr-3 text-[#ddb36e]" /> Acesso ao conteúdo por <strong>&nbsp;um ano</strong>.</p>
                <p className="flex items-center text-lg"><CheckCircle2 className="w-6 h-6 mr-3 text-[#ddb36e]" /> <strong>Certificado</strong>&nbsp;de conclusão.</p>
                <p className="flex items-center text-lg"><CheckCircle2 className="w-6 h-6 mr-3 text-[#ddb36e]" /> Estratégias&nbsp;<strong>validadas em campo</strong>.</p>
            </div>
            <a 
              href={ctaLink} // Link original
              onClick={handleOpenModal} // Adicionado onClick
              className="inline-block bg-[#ddb36e] text-[#1a1e23] font-bold py-4 px-12 rounded-md text-xl hover:bg-[#e0cdad] transition-all transform hover:scale-105 mt-10"
            >
              QUERO TRANSFORMAR MINHA CARREIRA
            </a>
            <p className="mt-6 text-sm text-[#e0cdad]/50">Garantia incondicional de 7 dias.</p>
          </div>
</section>
      </main>
      <Footer />

      {/* Modal de Captura de Lead (Adicionado) */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitLead}
        isLoading={isLoading}
      />
    </div>
  );
}