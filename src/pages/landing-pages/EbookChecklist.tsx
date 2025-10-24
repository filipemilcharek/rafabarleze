import React, { useState, useRef, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, Timestamp } from 'firebase/firestore';
import capaebookchecklist from "@/assets/capaebookchecklist.png";
import rafacircle from "@/assets/rafacircle.png";
import Footer from '@/components/sections/footer';

// --- INÍCIO: Configuração do Firebase (conforme fornecido) ---
const firebaseConfig = {
  apiKey: "AIzaSyBZhCUh07Ujkm-CQ7dY4yT6X3GlTNOiFrQ",
  authDomain: "rafabarleze-leads.firebaseapp.com",
  projectId: "rafabarleze-leads",
  storageBucket: "rafabarleze-leads.appspot.com",
  messagingSenderId: "219511341290",
  appId: "1:219511341290:web:1026f05a072e752cc1d793",
  measurementId: "G-RBL7BDQP8B"
};
// --- FIM: Configuração do Firebase ---

// URLs das imagens (substituindo os imports locais)
// const capaEbookUrl = "httpsk://placehold.co/400x550/1a1a1a/D7A82E?text=Checklist+Barleze";
// const rafaCircleUrl = "https://placehold.co/256x256/D7A82E/1a1a1a?text=Rafa+Barleze";

// --- INÍCIO: Componentes de Ícone ---

// Ícone para o 'X' de fechar (do seu código)
const XIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

// Ícone de "Alvo" para Benefícios
const TargetIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="10"></circle>
        <circle cx="12" cy="12" r="6"></circle>
        <circle cx="12" cy="12" r="2"></circle>
    </svg>
);

// Ícone de "Cérebro" para Benefícios
const BrainIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 5C9.24 5 7 7.24 7 10c0 1.05.34 2.02.94 2.8C6.46 13.98 5 16.32 5 19h14c0-2.68-1.46-5.02-2.94-6.2C16.66 12.02 17 11.05 17 10c0-2.76-2.24-5-5-5z"></path>
        <path d="M9 10c0-1.66 1.34-3 3-3s3 1.34 3 3"></path>
        <path d="M12 19v-4"></path><path d="M9 15c-1.1 0-2 .9-2 2"></path><path d="M15 15c1.1 0 2 .9 2 2"></path>
    </svg>
);

// Ícone de "Gráfico" para Benefícios
const ChartIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
);

// --- FIM: Componentes de Ícone ---


export default function EbookLandingPageNovo() {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const dialogRef = useRef(null);
  
  // ATUALIZADO: Caminho para o novo ebook
  const ebookUrl = './ebook_checklist_barleze.pdf'; 

  // Inicializa o Firebase
  const [db, setDb] = useState(null);

  useEffect(() => {
    try {
      const app = initializeApp(firebaseConfig);
      setDb(getFirestore(app));
    } catch (e) {
      if (!getFirestore(initializeApp(firebaseConfig))) {
         console.warn("Firebase app já inicializado.");
      }
    }
  }, []);

  // Função para abrir o modal
  const handleDownloadClick = () => {
    setMessage('');
    setShowModal(true);
    setTimeout(() => {
        if(dialogRef.current) {
            dialogRef.current.showModal();
        }
    }, 50);
  };

  // Função para fechar o modal
  const handleCloseModal = () => {
    if(dialogRef.current) {
        dialogRef.current.close();
    }
    setShowModal(false);
  };

  // Função para lidar com o envio do formulário
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setMessage('Por favor, insira um e-mail válido.');
      return;
    }
    setIsLoading(true);
    setMessage('Enviando...');

    try {
      // Adiciona o lead ao banco de dados Firestore
      const docRef = await addDoc(collection(db, "leads"), {
        email: email,
        // ATUALIZADO: Origem do lead para o novo checklist
        origin: "Ebook Checklist - Zonas de Intensidade", 
        createdAt: Timestamp.now()
      });
      console.log("Lead salvo com o ID: ", docRef.id);

      setMessage('Sucesso! Iniciando o download...');
      
      // Inicia o download do arquivo
      const link = document.createElement('a');
      link.href = ebookUrl;
      // ATUALIZADO: Nome do arquivo para download
      link.setAttribute('download', 'Checklist-Zonas-Intensidade-Rafa-Barleze.pdf');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        handleCloseModal();
        setEmail('');
      }, 2000);

    } catch (error) {
      console.error('Erro ao salvar o e-mail no Firebase:', error);
      setMessage('Ocorreu um erro. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#1a1a1a] text-[#F3F4F6] font-body">
      {/* Importação das fontes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;700&display=swap');
        
        body {
            font-family: 'Inter', sans-serif;
            background-color: #1a1a1a;
        }
        .font-title {
          font-family: 'Bebas Neue', sans-serif;
        }
        dialog[open] {
          animation: fadeIn 0.3s ease-out;
        }
        dialog::backdrop {
            background-color: rgba(0, 0, 0, 0.7);
            animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-glow {
            animation: glow 2s infinite alternate;
        }
        @keyframes glow {
            from { box-shadow: 0 0 10px #D7A82E, 0 0 20px #D7A82E; }
            to { box-shadow: 0 0 20px #D7A82E, 0 0 30px #D7A82E; }
        }
      `}</style>
      
      {/* --- INÍCIO: NOVO LAYOUT --- */}
      
      {/* 1. Seção Hero (Foco Total) */}
      <main className="container mx-auto px-4 py-16 md:py-24">
        <section className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Coluna da Imagem (Invertida do original para variar) */}
          <div className="flex justify-center md:order-2">
            <img src={capaebookchecklist} alt="Capa do Checklist Zonas de Intensidade" className="rounded-lg shadow-2xl max-w-sm w-full"/>
          </div>

          {/* Coluna do Texto e CTA */}
          <div className="text-center md:text-left md:order-1">
            <span className="text-[#D7A82E] font-bold uppercase tracking-widest">Checklist Gratuito</span>
            <h1 className="text-5xl md:text-7xl font-extrabold my-4 leading-tight font-title tracking-wide text-white">Domine seu Treino</h1>
            <p className="text-xl text-gray-300 mb-8 max-w-lg mx-auto md:mx-0">
              Use seu monitor de frequência cardíaca de forma inteligente no Cross, HIIT e WODs.
            </p>
            <button
              onClick={handleDownloadClick}
              className="bg-[#D7A82E] text-gray-900 font-bold py-4 px-10 rounded-lg text-lg uppercase tracking-wider hover:bg-[#e1b44d] transition-all transform hover:scale-105 shadow-lg animate-glow"
            >
              Baixar o Checklist Agora
            </button>
            <p className="text-gray-400 mt-4 text-sm">Download imediato. Sem spam.</p>
          </div>

        </section>
      </main>

      {/* 2. Seção de Benefícios (Mais visual) */}
      <section id="sobre" className="py-20 bg-black/30">
        <div className="text-center max-w-5xl mx-auto px-4">
          <h2 className="text-4xl font-bold font-title tracking-wider text-white">Pare de Adivinhar. Comece a Dominar.</h2>
          <p className="text-gray-300 mt-4 text-lg max-w-2xl mx-auto">Este checklist vai te ensinar a interpretar dados, não apenas coletar números.</p>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
            {/* Benefício 1 */}
            <div className="bg-[#2a2a2a] p-6 rounded-lg border border-[#D7A82E]/30 transform transition-transform hover:scale-105">
              <TargetIcon className="w-12 h-12 mb-4 text-[#D7A82E]" />
              <h3 className="text-xl font-bold font-title text-white mb-2">Definição Real de Zonas</h3>
              <p className="text-gray-400">Aprenda a definir suas zonas reais pelo teste (Talk Test, Limiar) e não por fórmulas genéricas do relógio.</p>
            </div>
            {/* Benefício 2 */}
            <div className="bg-[#2a2a2a] p-6 rounded-lg border border-[#D7A82E]/30 transform transition-transform hover:scale-105">
              <BrainIcon className="w-12 h-12 mb-4 text-[#D7A82E]" />
              <h3 className="text-xl font-bold font-title text-white mb-2">Prescrição Inteligente</h3>
              <p className="text-gray-400">Saiba qual métrica usar (FC, RPE, RIR) para cada tipo de estímulo, seja ele monoestrutural, ginástico ou misto.</p>
            </div>
            {/* Benefício 3 */}
            <div className="bg-[#2a2a2a] p-6 rounded-lg border border-[#D7A82E]/30 transform transition-transform hover:scale-105">
              <ChartIcon className="w-12 h-12 mb-4 text-[#D7A82E]" />
              <h3 className="text-xl font-bold font-title text-white mb-2">Análise de Movimento</h3>
              <p className="text-gray-400">Entenda por que a FC oscila em burpees ou isometrias e como o sensor pode te enganar (e como evitar isso).</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Seção de Autoridade (Prova Social) */}
      <section id="autor" className="py-24 container mx-auto px-4">
         <div className="grid md:grid-cols-3 gap-12 items-center max-w-5xl mx-auto">
             <div className="md:col-span-2 text-center md:text-left">
                 <span className="text-[#D7A82E] font-bold uppercase tracking-widest">Sobre o Autor</span>
                 <h2 className="text-4xl font-bold font-title tracking-wider text-white mt-2">Criado por quem vive a Alta Performance</h2>
                 <p className="text-gray-300 mt-6 leading-relaxed text-lg">
                      <b>Rafael Barleze</b> não é um teórico. É Coordenador Científico e de Performance com passagens por gigantes como Grêmio, Athletico Paranaense e Internacional.
                 </p>
                 <p className="text-gray-300 mt-4 leading-relaxed text-lg">
                      Formado em Educação Física e Nutrição, e palestrante no Barça Sports Science Week, Rafael traduz a ciência de elite em performance real e acessível para você neste guia.
                 </p>
             </div>
             <div className="flex justify-center md:col-span-1">
                 <img src={rafacircle} alt="Rafael Barleze" className="rounded-full shadow-2xl border-4 border-[#D7A82E] w-56 h-56 md:w-64 md:h-64 object-cover"/>
             </div>
         </div>
      </section>

      {/* 4. Seção de CTA Final (Reforço) */}
      <section className="py-20 bg-[#D7A82E] text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold font-title tracking-wider text-gray-900">Comece a treinar de forma mais inteligente.</h2>
          <p className="text-xl text-gray-800 my-6 max-w-2xl mx-auto">Receba o checklist completo no seu e-mail agora mesmo e pare de treinar "no escuro".</p>
          <button
            onClick={handleDownloadClick}
            className="bg-gray-900 text-white font-bold py-4 px-10 rounded-lg text-lg uppercase tracking-wider hover:bg-black transition-all transform hover:scale-105 shadow-lg"
          >
            Baixar Agora
          </button>
        </div>
      </section>
      {/* --- FIM: NOVO LAYOUT --- */}

      <Footer />

      {/* --- INÍCIO: LÓGICA DO MODAL (Intacta) --- */}
      {showModal && (
         <dialog ref={dialogRef} className="bg-[#1a1a1a] text-white p-8 rounded-lg shadow-xl w-full max-w-md backdrop:bg-black/70 border border-[#D7A82E]/50">
           <div className="flex justify-between items-center mb-6">
               <h2 className="text-2xl font-bold font-title text-[#D7A82E]">Só mais um passo!</h2>
               <button onClick={handleCloseModal} className="text-gray-400 hover:text-white">
                   <XIcon/>
               </button>
           </div>
           <p className="mb-4 text-gray-300">Digite seu melhor e-mail para receber o checklist e ter acesso a conteúdos exclusivos.</p>
           <form onSubmit={handleSubmit}>
               <input
                   type="email"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   placeholder="seuemail@exemplo.com"
                   className="w-full p-3 bg-gray-800 rounded-md border border-gray-600 focus:border-[#D7A82E] focus:ring-[#D7A82E] focus:outline-none transition-all"
                   required
               />
               <button
                   type="submit"
                   disabled={isLoading}
                   className="w-full mt-4 bg-[#D7A82E] text-gray-900 font-bold py-3 px-6 rounded-lg text-lg uppercase tracking-wider hover:bg-[#e1b44d] transition-all disabled:bg-gray-600 disabled:cursor-not-allowed"
               >
                   {isLoading ? 'Salvando...' : 'Download'}
               </button>
           </form>
           {message && <p className="mt-4 text-center text-[#D7A82E]">{message}</p>}
       </dialog>
     )}
     {/* --- FIM: LÓGICA DO MODAL --- */}

    </div>
  );
}
