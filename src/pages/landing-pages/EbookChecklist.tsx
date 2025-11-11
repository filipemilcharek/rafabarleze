// import React, { useState, useRef, useEffect } from 'react';
// import { initializeApp } from 'firebase/app';
// import { getFirestore, collection, addDoc, Timestamp } from 'firebase/firestore';
// import capaebookchecklist from "@/assets/capaebookchecklist.png";
// import rafacircle from "@/assets/rafacircle.png";
// import Footer from '@/components/sections/footer';

// // --- INÍCIO: Configuração do Firebase (conforme fornecido) ---
// const firebaseConfig = {
//   apiKey: "AIzaSyBZhCUh07Ujkm-CQ7dY4yT6X3GlTNOiFrQ",
//   authDomain: "rafabarleze-leads.firebaseapp.com",
//   projectId: "rafabarleze-leads",
//   storageBucket: "rafabarleze-leads.appspot.com",
//   messagingSenderId: "219511341290",
//   appId: "1:219511341290:web:1026f05a072e752cc1d793",
//   measurementId: "G-RBL7BDQP8B"
// };
// // --- FIM: Configuração do Firebase ---

// // URLs das imagens (substituindo os imports locais)
// // const capaEbookUrl = "httpsk://placehold.co/400x550/1a1a1a/D7A82E?text=Checklist+Barleze";
// // const rafaCircleUrl = "https://placehold.co/256x256/D7A82E/1a1a1a?text=Rafa+Barleze";

// // --- INÍCIO: Componentes de Ícone ---

// // Ícone para o 'X' de fechar (do seu código)
// const XIcon = (props) => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
//     <line x1="18" y1="6" x2="6" y2="18"></line>
//     <line x1="6" y1="6" x2="18" y2="18"></line>
//   </svg>
// );

// // Ícone de "Alvo" para Benefícios
// const TargetIcon = (props) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
//         <circle cx="12" cy="12" r="10"></circle>
//         <circle cx="12" cy="12" r="6"></circle>
//         <circle cx="12" cy="12" r="2"></circle>
//     </svg>
// );

// // Ícone de "Cérebro" para Benefícios
// const BrainIcon = (props) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
//         <path d="M12 5C9.24 5 7 7.24 7 10c0 1.05.34 2.02.94 2.8C6.46 13.98 5 16.32 5 19h14c0-2.68-1.46-5.02-2.94-6.2C16.66 12.02 17 11.05 17 10c0-2.76-2.24-5-5-5z"></path>
//         <path d="M9 10c0-1.66 1.34-3 3-3s3 1.34 3 3"></path>
//         <path d="M12 19v-4"></path><path d="M9 15c-1.1 0-2 .9-2 2"></path><path d="M15 15c1.1 0 2 .9 2 2"></path>
//     </svg>
// );

// // Ícone de "Gráfico" para Benefícios
// const ChartIcon = (props) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
//         <line x1="18" y1="20" x2="18" y2="10"></line>
//         <line x1="12" y1="20" x2="12" y2="4"></line>
//         <line x1="6" y1="20" x2="6" y2="14"></line>
//     </svg>
// );

// // --- FIM: Componentes de Ícone ---


// export default function EbookLandingPageNovo() {
//   const [showModal, setShowModal] = useState(false);
//   const [email, setEmail] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [message, setMessage] = useState('');
//   const dialogRef = useRef(null);
  
//   // ATUALIZADO: Caminho para o novo ebook
//   const ebookUrl = './ebook_checklist_barleze.pdf'; 

//   // Inicializa o Firebase
//   const [db, setDb] = useState(null);

//   useEffect(() => {
//     try {
//       const app = initializeApp(firebaseConfig);
//       setDb(getFirestore(app));
//     } catch (e) {
//       if (!getFirestore(initializeApp(firebaseConfig))) {
//          console.warn("Firebase app já inicializado.");
//       }
//     }
//   }, []);

//   // Função para abrir o modal
//   const handleDownloadClick = () => {
//     setMessage('');
//     setShowModal(true);
//     setTimeout(() => {
//         if(dialogRef.current) {
//             dialogRef.current.showModal();
//         }
//     }, 50);
//   };

//   // Função para fechar o modal
//   const handleCloseModal = () => {
//     if(dialogRef.current) {
//         dialogRef.current.close();
//     }
//     setShowModal(false);
//   };

//   // Função para lidar com o envio do formulário
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!email) {
//       setMessage('Por favor, insira um e-mail válido.');
//       return;
//     }
//     setIsLoading(true);
//     setMessage('Enviando...');

//     try {
//       // Adiciona o lead ao banco de dados Firestore
//       const docRef = await addDoc(collection(db, "leads"), {
//         email: email,
//         // ATUALIZADO: Origem do lead para o novo checklist
//         origin: "Ebook Checklist - Zonas de Intensidade", 
//         createdAt: Timestamp.now()
//       });
//       console.log("Lead salvo com o ID: ", docRef.id);

//       setMessage('Sucesso! Iniciando o download...');
      
//       // Inicia o download do arquivo
//       const link = document.createElement('a');
//       link.href = ebookUrl;
//       // ATUALIZADO: Nome do arquivo para download
//       link.setAttribute('download', 'Checklist-Zonas-Intensidade-Rafa-Barleze.pdf');
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       setTimeout(() => {
//         handleCloseModal();
//         setEmail('');
//       }, 2000);

//     } catch (error) {
//       console.error('Erro ao salvar o e-mail no Firebase:', error);
//       setMessage('Ocorreu um erro. Tente novamente.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="bg-[#1a1a1a] text-[#F3F4F6] font-body">
//       {/* Importação das fontes */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;700&display=swap');
        
//         body {
//             font-family: 'Inter', sans-serif;
//             background-color: #1a1a1a;
//         }
//         .font-title {
//           font-family: 'Bebas Neue', sans-serif;
//         }
//         dialog[open] {
//           animation: fadeIn 0.3s ease-out;
//         }
//         dialog::backdrop {
//             background-color: rgba(0, 0, 0, 0.7);
//             animation: fadeIn 0.3s ease-out;
//         }
//         @keyframes fadeIn {
//             from { opacity: 0; }
//             to { opacity: 1; }
//         }
//         .animate-glow {
//             animation: glow 2s infinite alternate;
//         }
//         @keyframes glow {
//             from { box-shadow: 0 0 10px #D7A82E, 0 0 20px #D7A82E; }
//             to { box-shadow: 0 0 20px #D7A82E, 0 0 30px #D7A82E; }
//         }
//       `}</style>
      
//       {/* --- INÍCIO: NOVO LAYOUT --- */}
      
//       {/* 1. Seção Hero (Foco Total) */}
//       <main className="container mx-auto px-4 py-16 md:py-24">
//         <section className="grid md:grid-cols-2 gap-12 items-center">
          
//           {/* Coluna da Imagem (Invertida do original para variar) */}
//           <div className="flex justify-center md:order-2">
//             <img src={capaebookchecklist} alt="Capa do Checklist Zonas de Intensidade" className="rounded-lg shadow-2xl max-w-sm w-full"/>
//           </div>

//           {/* Coluna do Texto e CTA */}
//           <div className="text-center md:text-left md:order-1">
//             <span className="text-[#D7A82E] font-bold uppercase tracking-widest">Checklist Gratuito</span>
//             <h1 className="text-5xl md:text-7xl font-extrabold my-4 leading-tight font-title tracking-wide text-white">Domine seu Treino</h1>
//             <p className="text-xl text-gray-300 mb-8 max-w-lg mx-auto md:mx-0">
//               Use seu monitor de frequência cardíaca de forma inteligente no Cross, HIIT e WODs.
//             </p>
//             <button
//               onClick={handleDownloadClick}
//               className="bg-[#D7A82E] text-gray-900 font-bold py-4 px-10 rounded-lg text-lg uppercase tracking-wider hover:bg-[#e1b44d] transition-all transform hover:scale-105 shadow-lg animate-glow"
//             >
//               Baixar o Checklist Agora
//             </button>
//             <p className="text-gray-400 mt-4 text-sm">Download imediato. Sem spam.</p>
//           </div>

//         </section>
//       </main>

//       {/* 2. Seção de Benefícios (Mais visual) */}
//       <section id="sobre" className="py-20 bg-black/30">
//         <div className="text-center max-w-5xl mx-auto px-4">
//           <h2 className="text-4xl font-bold font-title tracking-wider text-white">Pare de Adivinhar. Comece a Dominar.</h2>
//           <p className="text-gray-300 mt-4 text-lg max-w-2xl mx-auto">Este checklist vai te ensinar a interpretar dados, não apenas coletar números.</p>
          
//           <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
//             {/* Benefício 1 */}
//             <div className="bg-[#2a2a2a] p-6 rounded-lg border border-[#D7A82E]/30 transform transition-transform hover:scale-105">
//               <TargetIcon className="w-12 h-12 mb-4 text-[#D7A82E]" />
//               <h3 className="text-xl font-bold font-title text-white mb-2">Definição Real de Zonas</h3>
//               <p className="text-gray-400">Aprenda a definir suas zonas reais pelo teste (Talk Test, Limiar) e não por fórmulas genéricas do relógio.</p>
//             </div>
//             {/* Benefício 2 */}
//             <div className="bg-[#2a2a2a] p-6 rounded-lg border border-[#D7A82E]/30 transform transition-transform hover:scale-105">
//               <BrainIcon className="w-12 h-12 mb-4 text-[#D7A82E]" />
//               <h3 className="text-xl font-bold font-title text-white mb-2">Prescrição Inteligente</h3>
//               <p className="text-gray-400">Saiba qual métrica usar (FC, RPE, RIR) para cada tipo de estímulo, seja ele monoestrutural, ginástico ou misto.</p>
//             </div>
//             {/* Benefício 3 */}
//             <div className="bg-[#2a2a2a] p-6 rounded-lg border border-[#D7A82E]/30 transform transition-transform hover:scale-105">
//               <ChartIcon className="w-12 h-12 mb-4 text-[#D7A82E]" />
//               <h3 className="text-xl font-bold font-title text-white mb-2">Análise de Movimento</h3>
//               <p className="text-gray-400">Entenda por que a FC oscila em burpees ou isometrias e como o sensor pode te enganar (e como evitar isso).</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 3. Seção de Autoridade (Prova Social) */}
//       <section id="autor" className="py-24 container mx-auto px-4">
//          <div className="grid md:grid-cols-3 gap-12 items-center max-w-5xl mx-auto">
//              <div className="md:col-span-2 text-center md:text-left">
//                  <span className="text-[#D7A82E] font-bold uppercase tracking-widest">Sobre o Autor</span>
//                  <h2 className="text-4xl font-bold font-title tracking-wider text-white mt-2">Criado por quem vive a Alta Performance</h2>
//                  <p className="text-gray-300 mt-6 leading-relaxed text-lg">
//                       <b>Rafael Barleze</b> não é um teórico. É Coordenador Científico e de Performance com passagens por gigantes como Grêmio, Athletico Paranaense e Internacional.
//                  </p>
//                  <p className="text-gray-300 mt-4 leading-relaxed text-lg">
//                       Formado em Educação Física e Nutrição, e palestrante no Barça Sports Science Week, Rafael traduz a ciência de elite em performance real e acessível para você neste guia.
//                  </p>
//              </div>
//              <div className="flex justify-center md:col-span-1">
//                  <img src={rafacircle} alt="Rafael Barleze" className="rounded-full shadow-2xl border-4 border-[#D7A82E] w-56 h-56 md:w-64 md:h-64 object-cover"/>
//              </div>
//          </div>
//       </section>

//       {/* 4. Seção de CTA Final (Reforço) */}
//       <section className="py-20 bg-[#D7A82E] text-center">
//         <div className="container mx-auto px-4">
//           <h2 className="text-4xl font-bold font-title tracking-wider text-gray-900">Comece a treinar de forma mais inteligente.</h2>
//           <p className="text-xl text-gray-800 my-6 max-w-2xl mx-auto">Receba o checklist completo no seu e-mail agora mesmo e pare de treinar "no escuro".</p>
//           <button
//             onClick={handleDownloadClick}
//             className="bg-gray-900 text-white font-bold py-4 px-10 rounded-lg text-lg uppercase tracking-wider hover:bg-black transition-all transform hover:scale-105 shadow-lg"
//           >
//             Baixar Agora
//           </button>
//         </div>
//       </section>
//       {/* --- FIM: NOVO LAYOUT --- */}

//       <Footer />

//       {/* --- INÍCIO: LÓGICA DO MODAL (Intacta) --- */}
//       {showModal && (
//          <dialog ref={dialogRef} className="bg-[#1a1a1a] text-white p-8 rounded-lg shadow-xl w-full max-w-md backdrop:bg-black/70 border border-[#D7A82E]/50">
//            <div className="flex justify-between items-center mb-6">
//                <h2 className="text-2xl font-bold font-title text-[#D7A82E]">Só mais um passo!</h2>
//                <button onClick={handleCloseModal} className="text-gray-400 hover:text-white">
//                    <XIcon/>
//                </button>
//            </div>
//            <p className="mb-4 text-gray-300">Digite seu melhor e-mail para receber o checklist e ter acesso a conteúdos exclusivos.</p>
//            <form onSubmit={handleSubmit}>
//                <input
//                    type="email"
//                    value={email}
//                    onChange={(e) => setEmail(e.target.value)}
//                    placeholder="seuemail@exemplo.com"
//                    className="w-full p-3 bg-gray-800 rounded-md border border-gray-600 focus:border-[#D7A82E] focus:ring-[#D7A82E] focus:outline-none transition-all"
//                    required
//                />
//                <button
//                    type="submit"
//                    disabled={isLoading}
//                    className="w-full mt-4 bg-[#D7A82E] text-gray-900 font-bold py-3 px-6 rounded-lg text-lg uppercase tracking-wider hover:bg-[#e1b44d] transition-all disabled:bg-gray-600 disabled:cursor-not-allowed"
//                >
//                    {isLoading ? 'Salvando...' : 'Download'}
//                </button>
//            </form>
//            {message && <p className="mt-4 text-center text-[#D7A82E]">{message}</p>}
//        </dialog>
//      )}
//      {/* --- FIM: LÓGICA DO MODAL --- */}

//     </div>
//   );
// }

import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, Timestamp } from 'firebase/firestore';
import { X, Loader2, AlertTriangle, CheckCircle, Check, ArrowRight, User, BarChart, Activity, Brain } from 'lucide-react';
import capaebookchecklist from "@/assets/capaebookchecklist.png";
import rafacircle from "@/assets/rafacircle.png";
import Footer from '@/components/sections/footer';

// --- Configuração do Firebase ---
// Cole a configuração exata que você forneceu.
const firebaseConfig = {
  apiKey: "AIzaSyBZhCUh07Ujkm-CQ7dY4yT6X3GlTNOiFrQ",
  authDomain: "rafabarleze-leads.firebaseapp.com",
  projectId: "rafabarleze-leads",
  storageBucket: "rafabarleze-leads.appspot.com",
  messagingSenderId: "219511341290",
  appId: "1:219511341290:web:1026f05a072e752cc1d793",
  measurementId: "G-RBL7BDQP8B"
};

// Inicializa o Firebase
// Isso é feito fora do componente para evitar reinicialização em cada render
let app;
let db;
try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
} catch (error) {
  console.error("Erro ao inicializar o Firebase:", error);
  // Em um app real, poderíamos ter um fallback ou mensagem de erro global
}

// --- Componente Principal da Landing Page ---

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Função para o download do Ebook
  // IMPORTANTE: O arquivo 'Checklist-Zonas-Intensidade-Rafa-Barleze.pdf'
  // deve estar na pasta 'public' do seu projeto React para que este caminho funcione.
  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = '/Checklist-Zonas-Intensidade-Rafa-Barleze.pdf';
    link.download = 'Checklist-Zonas-Intensidade-Rafa-Barleze.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-gray-950 text-white font-inter antialiased">
      <Header />
      <Hero onCtaClick={() => setIsModalOpen(true)} />
      <EbookPreview />
      <AuthorBio />
      <FinalCTA onCtaClick={() => setIsModalOpen(true)} />
      <Footer />

      {/* Renderiza o Modal condicionalmente */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onDownload={triggerDownload}
      />
    </div>
  );
}

// --- Componentes da Página ---

function Header() {
  return (
    <header className="py-4 px-4 md:px-8">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          RAFAEL <span className="text-amber-400">BARLEZE</span>
        </h1>
        <nav>
          {/* Você pode adicionar links aqui se necessário, ex: rafabarleze.com.br */}
          {/* <a
            href="https://www.rafabarleze.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-amber-400 transition-colors"
          >
            Site Principal
          </a> */}
        </nav>
      </div>
    </header>
  );
}

function Hero({ onCtaClick }) {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Coluna de Texto */}
        <div className="flex flex-col gap-6 text-center md:text-left">
          <span className="font-semibold text-amber-400 uppercase tracking-widest">
            Ebook Gratuito
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Sua Frequência Cardíaca está Mentindo para Você no Crossfit.
          </h2>
          <p className="text-lg md:text-xl text-gray-300">
            Descubra como parar de interpretar dados errados. Baixe o checklist definitivo para usar seu monitor de FC de forma inteligente em treinos funcionais, HIIT e WODs.
          </p>
          <div className="mt-4 flex justify-center md:justify-start">
            <button
              onClick={onCtaClick}
              className="bg-amber-400 text-gray-900 font-bold py-4 px-8 rounded-lg shadow-lg transform transition-transform hover:scale-105 hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-opacity-50"
            >
              BAIXAR EBOOK GRATUITO
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
        {/* Coluna da Imagem (Placeholder) */}
        <div className="flex justify-center">
          <img
            src={capaebookchecklist}
            alt="Capa do Ebook Checklist Zonas de Intensidade"
            className="rounded-lg shadow-2xl max-w-xs w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function EbookPreview() {
  const features = [
    {
      icon: <Activity className="w-6 h-6 text-amber-400" />,
      title: "Entenda o Padrão de Movimento",
      description: "Saiba por que a FC sobe em um burpee (e não é só pelo VO2)."
    },
    {
      icon: <BarChart className="w-6 h-6 text-amber-400" />,
      title: "Use Métricas Complementares",
      description: "Domine o RPE, RIR e o tempo de recuperação, métricas que seu relógio ignora."
    },
    {
      icon: <Brain className="w-6 h-6 text-amber-400" />,
      title: "Defina Zonas Reais",
      description: "Aprenda a usar testes práticos (como o 'Talk Test') em vez de fórmulas prontas."
    },
    {
      icon: <User className="w-6 h-6 text-amber-400" />,
      title: "Prescreva de Forma Inteligente",
      description: "Saiba qual métrica usar para cada objetivo: força, potência ou base aeróbia."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-900 px-4">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            O que Você Vai Aprender (e Parar de Errar)
          </h3>
          <p className="mt-4 text-lg text-gray-300">
            Este não é mais um manual de "zonas de treino". É um checklist prático para parar de interpretar dados errados e começar a treinar com inteligência.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
              <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-4 border border-gray-700">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-2">{feature.title}</h4>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuthorBio() {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Imagem do Autor (Placeholder) */}
        <div className="flex justify-center md:order-2">
          <img
            src={rafacircle}
            alt="Foto de Rafael Barleze"
            className="rounded-full shadow-2xl w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-amber-400"
          />
        </div>
        {/* Texto do Autor */}
        <div className="text-center md:text-left md:order-1">
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Desenvolvido por <span className="text-amber-400">Rafael Barleze</span>
          </h3>
          <p className="mt-6 text-lg text-gray-300">
            Nos últimos 8 anos, Rafael Barleze esteve nos bastidores dos maiores clubes do Brasil. Como Coordenador Científico e de Performance no Grêmio, Athletico Paranaense e Internacional, sua missão foi usar a ciência para gerar resultados e quebrar recordes.
          </p>
          <p className="mt-4 text-lg text-gray-300">
            Primeiro sul-americano a palestrar no Barça Sports Science Week, ele agora abre a caixa-preta e entrega as mesmas ferramentas que usou na elite do esporte para transformar sua performance.
          </p>
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ onCtaClick }) {
  return (
    <section className="py-16 md:py-24 bg-gray-900 px-4">
      <div className="container mx-auto text-center max-w-3xl mx-auto">
        <h3 className="text-3xl md:text-4xl font-extrabold text-white">
          Não seja refém do seu relógio.
        </h3>
        <p className="mt-4 text-lg text-gray-300">
          Entenda o que os números realmente significam e tome o controle da sua intensidade. Baixe o checklist gratuito e comece a treinar de forma mais inteligente hoje mesmo.
        </p>
        <div className="mt-8">
          <button
            onClick={onCtaClick}
            className="bg-amber-400 text-gray-900 font-bold py-4 px-8 rounded-lg shadow-lg transform transition-transform hover:scale-105 hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-opacity-50"
          >
            QUERO O CHECKLIST AGORA
            <ArrowRight className="inline-block ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

// --- Componente do Modal ---

function LeadModal({ isOpen, onClose, onDownload }) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [formMessage, setFormMessage] = useState(null); // { type: 'success' | 'error', text: '...' }

  // Reseta o formulário quando o modal é fechado
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setEmail('');
        setIsLoading(false);
        setFormMessage(null);
      }, 300); // Aguarda a animação de fade-out
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormMessage({ type: 'error', text: 'Por favor, insira um e-mail válido.' });
      return;
    }
    
    if (!db) {
       setFormMessage({ type: 'error', text: 'Erro de conexão. Tente novamente.' });
       console.error("Conexão com Firestore não estabelecida.");
       return;
    }

    setIsLoading(true);
    setFormMessage(null);

    try {
      // 1. Envia o lead para o Firebase
      await addDoc(collection(db, "leads"), {
        email: email,
        origin: "Ebook Checklist - Zonas de Intensidade",
        createdAt: Timestamp.now()
      });

      // 2. Dispara o download
      onDownload();

      // 3. Mostra mensagem de sucesso e fecha o modal
      setFormMessage({ type: 'success', text: 'Sucesso! Seu download começará em breve.' });
      setTimeout(() => {
        onClose();
      }, 3000);

    } catch (error) {
      console.error("Erro ao adicionar documento: ", error);
      setFormMessage({ type: 'error', text: 'Houve um erro ao enviar seu e-mail. Tente novamente.' });
      setIsLoading(false);
    }
    // Não seta isLoading(false) em caso de sucesso, pois o modal vai fechar
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 transition-opacity duration-300"
    >
      <div className="bg-gray-900 p-8 rounded-lg shadow-2xl relative w-full max-w-md border border-gray-700">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
          disabled={isLoading}
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center">
          <h4 className="text-2xl font-bold text-white mb-2">Quase lá!</h4>
          <p className="text-gray-300 mb-6">Insira seu melhor e-mail para receber o download imediato do checklist.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="seu.email@performance.com"
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            required
          />
          <button
            type="submit"
            className="w-full bg-amber-400 text-gray-900 font-bold py-3 px-6 rounded-lg shadow-lg transition-all hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              "BAIXAR AGORA"
            )}
          </button>
        </form>

        {/* Mensagens de Feedback */}
        {formMessage && (
          <div className={`mt-4 text-sm flex items-center gap-2 ${
            formMessage.type === 'success' ? 'text-green-400' : 'text-red-400'
          }`}>
            {formMessage.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertTriangle className="w-5 h-5" />
            )}
            <span>{formMessage.text}</span>
          </div>
        )}
      </div>
    </div>
  );
}
