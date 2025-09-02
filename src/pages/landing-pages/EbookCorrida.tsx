import React, { useState, useRef, useEffect } from 'react';
// Importações do Firebase - necessárias para a integração
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, Timestamp } from 'firebase/firestore';
import capaebook from "@/assets/capaebook.png";
import rafacircle from "@/assets/rafacircle.png";
import {
  Instagram,
  Youtube,
  Linkedin,
  Facebook
} from "lucide-react";

import { FaTiktok } from "react-icons/fa";
import logo from "@/assets/logo.png";


// --- INÍCIO: Configuração do Firebase ---
// Cole aqui o objeto de configuração do seu projeto Firebase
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

const Logo = () => (
    <img
        src={logo}
        alt="Logo Rafael Barleze" 
        className="w-14 h-full object-cover shadow-2xl shadow-[#1a1e23]/50"
    />
)


// Componente de ícone para o 'X' de fechar
const XIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

// Componente de ícone de livro
const BookIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
  </svg>
);


// Componente principal da Landing Page
export default function EbookLandingPage() {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const dialogRef = useRef(null);

  // O caminho para o seu ebook.
  // IMPORTANTE: O arquivo PDF "Ebook - Corrida 5k - Rafa Barleze.pdf" deve estar na pasta 'public' do seu projeto React.
  const ebookUrl = './Ebook - Corrida 5k - Rafa Barleze.pdf'; 

  // Inicializa o Firebase
  const [db, setDb] = useState(null);

  useEffect(() => {
    try {
      const app = initializeApp(firebaseConfig);
      setDb(getFirestore(app));
    } catch (e) {
      // Evita reinicialização se o app já existir
      console.warn("Firebase app já inicializado.");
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
        origin: "Ebook - Corrida 5km em 4 semanas", // Identificador da origem do lead
        createdAt: Timestamp.now()
      });
      console.log("Lead salvo com o ID: ", docRef.id);

      setMessage('Sucesso! Iniciando o download...');
      
      // Inicia o download do arquivo a partir da pasta 'public'
      const link = document.createElement('a');
      link.href = ebookUrl;
      link.setAttribute('download', 'Ebook-Corra-5km-em-4-semanas-Rafa-Barleze.pdf');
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
      {/* Importação das fontes da Identidade Visual */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;700&display=swap');
        
        body {
            font-family: 'Inter', sans-serif;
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
      
      <header className="py-6 px-4 md:px-8 bg-[#1a1a1a]/80 backdrop-blur-sm sticky top-0 z-10 border-b border-[#D7A82E]/20">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold tracking-wider font-title text-[#D7A82E]">RAFAEL BARLEZE</div>
          <nav className="hidden md:flex space-x-6">
            <a href="#sobre" className="hover:text-[#D7A82E] transition-colors">Sobre o Ebook</a>
            <a href="#autor" className="hover:text-[#D7A82E] transition-colors">O Autor</a>
          </nav>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-12 md:py-24">
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <span className="text-[#D7A82E] font-bold uppercase">Ebook Gratuito</span>
            <h1 className="text-5xl md:text-7xl font-extrabold my-4 leading-tight font-title tracking-wide text-white">Corra 5km em 4 Semanas</h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg mx-auto md:mx-0">
              Um plano de treino validado cientificamente para você sair do zero e alcançar seus primeiros 5km. Desenvolvido por quem entende de alta performance.
            </p>
            <button
              onClick={handleDownloadClick}
              className="bg-[#D7A82E] text-gray-900 font-bold py-4 px-10 rounded-lg text-lg uppercase tracking-wider hover:bg-[#e1b44d] transition-all transform hover:scale-105 shadow-lg animate-glow"
            >
              Baixar o Ebook Agora
            </button>
          </div>
          <div className="flex justify-center">
            {/* Imagem da capa do Ebook, agora com as cores da identidade visual */}
            <img src={capaebook} alt="Capa do Ebook Corra 5km em 4 Semanas" className="rounded-lg shadow-2xl max-w-sm w-full"/>
          </div>
        </section>

        <section id="sobre" className="py-20 mt-20 bg-black/30 rounded-lg">
          <div className="text-center max-w-3xl mx-auto">
            <BookIcon className="w-16 h-16 mx-auto mb-4 text-[#D7A82E]"/>
            <h2 className="text-4xl font-bold font-title tracking-wider text-white">O que você vai encontrar neste guia?</h2>
            <p className="text-gray-300 mt-4">Este não é apenas um plano de treino. É o seu passaporte para uma vida com mais saúde, disciplina e performance. Veja o que te espera:</p>
            <ul className="mt-8 text-left space-y-4 inline-block">
              <li className="flex items-center"><span className="text-[#D7A82E] mr-3">✔</span>Plano de 4 semanas detalhado para iniciantes.</li>
              <li className="flex items-center"><span className="text-[#D7A82E] mr-3">✔</span>Dicas de mindset para se manter motivado.</li>
              <li className="flex items-center"><span className="text-[#D7A82E] mr-3">✔</span>Orientações sobre equipamentos e preparação.</li>
              <li className="flex items-center"><span className="text-[#D7A82E] mr-3">✔</span>Baseado em ciência e na experiência com atletas de elite.</li>
            </ul>
          </div>
        </section>

        <section id="autor" className="py-20 mt-12">
           <div className="grid md:grid-cols-3 gap-12 items-center">
               <div className="flex justify-center md:col-span-1">
                   <img src={rafacircle} alt="Rafael Barleze" className="rounded-full shadow-2xl border-4 border-[#D7A82E] w-64 h-64 object-cover"/>
               </div>
               <div className="md:col-span-2 text-center md:text-left">
                   <h2 className="text-4xl font-bold font-title tracking-wider text-white">Sobre Rafael Barleze</h2>
                   <p className="text-[#D7A82E] mt-2 text-lg">Coordenador Científico e de Performance</p>
                   <p className="text-gray-300 mt-4 leading-relaxed">
                       Nos últimos 8 anos, minha rotina foi dentro dos maiores clubes do Brasil. Como Coordenador Científico e de Performance no Grêmio, Athletico Paranaense e Internacional, minha missão era uma só: usar a ciência para gerar resultados e quebrar recordes. Nessa jornada, desenvolvi e validei um método próprio que integra nutrição, fisiologia e gestão estratégica. Agora, decidi abrir essa caixa-preta e entregar a você as mesmas ferramentas que usei nos bastidores para transformar sua carreira.
                   </p>
               </div>
           </div>
        </section>

      </main>

      <footer className="py-12 px-6 bg-secondary border-t border-accent/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <Logo />
              <p className="text-sm text-muted-foreground">
                © 2025 Rafa Barleze • 
                <a href="#" className="hover:text-accent transition-colors"> Termos</a> • 
                <a href="#" className="hover:text-accent transition-colors"> Privacidade</a> • 
                <a href="#" className="hover:text-accent transition-colors"> Contato</a>
              </p>
            </div>
            <div className="flex gap-4">
              <a href="https://www.instagram.com.br/rafabarleze" className="text-muted-foreground hover:text-accent transition-colors">
                <Instagram size={24} />
              </a>
              <a href="https://www.youtube.com/@rafa.barleze" className="text-muted-foreground hover:text-accent transition-colors">
                <Youtube size={24} />
              </a>
              <a href="https://www.facebook.com/esp.rafabarleze" className="text-muted-foreground hover:text-accent transition-colors">
                <Facebook size={24} />
              </a>
              <a href="https://www.tiktok.com/@rafa.barleze" className="text-muted-foreground hover:text-accent transition-colors">
                <FaTiktok size={24} />
              </a>
              <a href="https://www.linkedin.com/in/rafael-barleze-057a19114/" className="text-muted-foreground hover:text-accent transition-colors">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {showModal && (
         <dialog ref={dialogRef} className="bg-[#1a1a1a] text-white p-8 rounded-lg shadow-xl w-full max-w-md backdrop:bg-black/70 border border-[#D7A82E]/50">
           <div className="flex justify-between items-center mb-6">
               <h2 className="text-2xl font-bold font-title text-[#D7A82E]">Só mais um passo!</h2>
               <button onClick={handleCloseModal} className="text-gray-400 hover:text-white">
                   <XIcon/>
               </button>
           </div>
           <p className="mb-4 text-gray-300">Digite seu melhor e-mail para receber o ebook e ter acesso a conteúdos exclusivos.</p>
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

    </div>
  );
}

