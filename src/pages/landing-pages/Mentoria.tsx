import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import mentoria from "@/assets/mentoria.png";
import logo from "@/assets/logo.png";
import Footer from '@/components/sections/footer';
import Header from '@/components/sections/header';

// --- Ícones ---
const ChevronRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform">
        <path d="m9 18 6-6-6-6" />
    </svg>
);
const CheckCircle = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-yellow-400 mr-3 flex-shrink-0">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
);
const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-yellow-400 mb-4">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);
const GroupIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-yellow-400 mb-4">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);
const RocketIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-yellow-400 mb-4">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.3.05-3.1S5.21 15.24 4.5 16.5Z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12 12 0 0 1 22 2c0 2.72-1 5.61-1.61 8.03A22 22 0 0 1 15 12Z" />
    </svg>
);
const BarChartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-yellow-400 mb-4">
        <line x1="12" x2="12" y1="20" y2="10" />
        <line x1="18" x2="18" y1="20" y2="4" />
        <line x1="6" x2="6" y1="20" y2="16" />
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
)


// --- Componente do Modal ---
const WaitlistModal = ({ isOpen, onClose, db }) => {
    const [email, setEmail] = useState('');
    const [track, setTrack] = useState('SAUDE');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) {
            setMessage('Por favor, insira seu e-mail.');
            setStatus('error');
            return;
        }
        setStatus('loading');
        setMessage('');

        try {
            const origin = `Lista de Espera - Mentoria ${track}`;
            await addDoc(collection(db, "waitlist_mentoria"), {
                email: email,
                track: track,
                origin: origin,
                timestamp: new Date()
            });
            setStatus('success');
            setMessage('Inscrição na lista de espera realizada com sucesso!');
            setEmail('');
            setTrack('SAUDE');
            setTimeout(() => {
                 onClose();
                 setStatus('idle');
            }, 3000);
        } catch (error) {
            console.error("Erro ao adicionar documento: ", error);
            setStatus('error');
            setMessage('Ocorreu um erro. Tente novamente mais tarde.');
        }
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-gray-900 border border-yellow-500/30 rounded-2xl shadow-2xl shadow-yellow-500/10 w-full max-w-md p-8 relative transform transition-all duration-300 scale-95" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                    <XIcon />
                </button>
                <h2 className="text-2xl font-bold text-white mb-2">Entre para a Lista de Espera</h2>
                <p className="text-gray-400 mb-6">Seja o primeiro a saber quando as novas turmas abrirem.</p>

                {status !== 'success' && (
                    <form onSubmit={handleSubmit} noValidate>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Seu melhor e-mail</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                placeholder="seu.email@exemplo.com"
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="track" className="block text-sm font-medium text-gray-300 mb-2">Qual trilha você tem interesse?</label>
                            <select
                                id="track"
                                value={track}
                                onChange={(e) => setTrack(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                            >
                                <option value="SAUDE">Saúde e Performance</option>
                                <option value="CARREIRA">Carreira</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full bg-yellow-500 text-gray-900 font-bold py-3 px-6 rounded-lg hover:bg-yellow-400 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
                        >
                            {status === 'loading' ? 'Enviando...' : 'Quero ser avisado!'}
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

// --- Componente Principal da Página ---
export default function Mentoria() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [db, setDb] = useState(null);

    useEffect(() => {
        try {
            const firebaseConfig = {
                apiKey: "YOUR_API_KEY",
                authDomain: "YOUR_AUTH_DOMAIN",
                projectId: "YOUR_PROJECT_ID",
                storageBucket: "YOUR_STORAGE_BUCKET",
                messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
                appId: "YOUR_APP_ID"
            };
            const app = initializeApp(firebaseConfig);
            setDb(getFirestore(app));
        } catch (e) {
            console.error("Erro ao inicializar o Firebase. Verifique suas configurações.", e);
        }
    }, []);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <div className="bg-gray-900 text-white font-sans">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap');
                body {
                    font-family: 'Inter', sans-serif;
                }
            `}</style>
            
            {/* Header */}
            {/* <header className="absolute top-0 left-0 w-full z-10 py-6 px-4 md:px-8">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold tracking-tight">
                        <span className="text-yellow-400">Rafa</span> Barleze
                    </h1>
                </div>
            </header> */}

            <Header />
            {/* Hero Section */}
            <main className="relative overflow-hidden">
                <section className="pt-32 pb-20 md:pt-48 md:pb-28 text-center relative bg-black">
                    <div className="absolute inset-0 bg-grid-yellow-500/10 [mask-image:linear-gradient(to_bottom,white_5%,transparent_80%)]"></div>
                    <div className="container mx-auto px-4 z-10 relative">
                        {/* <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-tight">
                            Mentoria em Grupo <br />
                            <span className="text-yellow-400">Método RB</span>
                        </h2> */}
                        <img
                            src={mentoria}
                            alt="Método RB" 
                            className="w-96 mx-auto mb-8"
                        />
                        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
                            Acelere seus resultados e carreira com o método validado nos maiores clubes do Brasil. 4 semanas de imersão para transformar seu potencial em performance de elite.
                        </p>
                        <button 
                            onClick={openModal}
                            className="group inline-flex items-center justify-center bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-400 transition-all duration-300 shadow-lg shadow-yellow-500/20 transform hover:scale-105"
                        >
                            Entrar na lista de espera
                            <ChevronRight />
                        </button>
                        <p className="mt-4 text-sm text-gray-500">Vagas limitadas. Turmas com apenas 6 alunos.</p>
                    </div>
                </section>

                {/* Seção Estrutura da Mentoria */}
                <section className="py-20 md:py-28 bg-gray-900">
                    <div className="container mx-auto px-4 text-center">
                        <h3 className="text-3xl md:text-4xl font-bold mb-4">Estrutura da Mentoria</h3>
                        <p className="max-w-2xl mx-auto text-gray-400 mb-12">Uma jornada de 4 semanas desenhada para resultados máximos.</p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="bg-gray-800/50 border border-gray-700/50 p-6 rounded-xl text-center">
                                <h4 className="text-yellow-400 font-bold text-lg">Semana 1</h4>
                                <p className="text-gray-300 mt-2">Encontro Individual de Alinhamento e Metas.</p>
                            </div>
                            <div className="bg-gray-800/50 border border-gray-700/50 p-6 rounded-xl text-center">
                                <h4 className="text-yellow-400 font-bold text-lg">Semana 2</h4>
                                <p className="text-gray-300 mt-2">Aula em Grupo - Trilha de Saúde ou Carreira.</p>
                            </div>
                             <div className="bg-gray-800/50 border border-gray-700/50 p-6 rounded-xl text-center">
                                <h4 className="text-yellow-400 font-bold text-lg">Semana 3</h4>
                                <p className="text-gray-300 mt-2">Aula em Grupo - Trilha de Saúde ou Carreira.</p>
                            </div>
                            <div className="bg-gray-800/50 border border-gray-700/50 p-6 rounded-xl text-center">
                                <h4 className="text-yellow-400 font-bold text-lg">Semana 4</h4>
                                <p className="text-gray-300 mt-2">Encontro Individual de Avaliação e Próximos Passos.</p>
                            </div>
                        </div>
                         <p className="mt-10 text-lg text-gray-300">E para finalizar, um <strong className="text-yellow-400">encontro presencial exclusivo</strong> com todos os mentorados.</p>
                    </div>
                </section>
                
                {/* Seção Trilhas */}
                <section className="py-20 md:py-28">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                             <h3 className="text-3xl md:text-4xl font-bold mb-4">Escolha Sua Trilha Para o Sucesso</h3>
                             <p className="max-w-2xl mx-auto text-gray-400">Selecione o caminho que mais se alinha aos seus objetivos atuais.</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            <div className="bg-black border-2 border-yellow-500/50 p-8 rounded-2xl shadow-2xl shadow-yellow-500/10">
                                <BarChartIcon />
                                <h4 className="text-2xl font-bold mb-3">Saúde e Performance</h4>
                                <p className="text-gray-400 mb-6">Para quem busca hipertrofia, emagrecimento ou otimizar resultados no esporte. Transforme seu corpo e sua performance.</p>
                                <ul className="space-y-3">
                                    <li className="flex items-start"><CheckCircle /><span className="flex-1">Planos de treino e nutrição baseados em ciência.</span></li>
                                    <li className="flex items-start"><CheckCircle /><span className="flex-1">Otimização metabólica para queima de gordura e ganho de massa.</span></li>
                                    <li className="flex items-start"><CheckCircle /><span className="flex-1">Estratégias de recuperação e prevenção de lesões.</span></li>
                                </ul>
                            </div>
                            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
                                <RocketIcon />
                                <h4 className="text-2xl font-bold mb-3">Carreira</h4>
                                <p className="text-gray-400 mb-6">Para estudantes e profissionais de Nutrição e Educação Física que desejam absorver 8 anos de experiência na elite do esporte.</p>
                                 <ul className="space-y-3">
                                    <li className="flex items-start"><CheckCircle /><span className="flex-1">Gestão estratégica de equipes multidisciplinares.</span></li>
                                    <li className="flex items-start"><CheckCircle /><span className="flex-1">Implementação de tecnologias e metodologias científicas.</span></li>
                                    <li className="flex items-start"><CheckCircle /><span className="flex-1">Como se posicionar e alcançar o próximo nível profissional.</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Seção Sobre Rafa Barleze */}
                <section className="py-20 md:py-28 bg-black">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col lg:flex-row items-center gap-12">
                            <div className="lg:w-1/3 text-center lg:text-left">
                                <img src="https://placehold.co/400x400/111827/FBBF24?text=RB" alt="Rafael Barleze" className="rounded-full w-48 h-48 lg:w-64 lg:h-64 mx-auto lg:mx-0 mb-6 border-4 border-yellow-500/50" />
                                <h3 className="text-3xl font-bold">Rafael Barleze</h3>
                                <p className="text-yellow-400">Coordenador de Ciência, Saúde e Performance</p>
                            </div>
                            <div className="lg:w-2/3">
                                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                                    "Nos últimos 8 anos, minha rotina foi dentro dos maiores clubes do Brasil. Como Coordenador Científico e de Performance no Grêmio, Athletico Paranaense e Internacional, minha missão era uma só: usar a ciência para gerar resultados e quebrar recordes."
                                </p>
                                <p className="text-lg text-gray-300 leading-relaxed">
                                    "Nessa jornada, desenvolvi e validei um método próprio que integra nutrição, fisiologia e gestão estratégica. Um método que não só ajudou a conquistar títulos, mas que me levou a ser o primeiro sul-americano a palestrar no Barça Sports Science Week. Agora, decidi abrir essa caixa-preta e entregar a você as mesmas ferramentas que usei nos bastidores para transformar sua carreira."
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Seção CTA Final */}
                <section id="investment" className="py-20 md:py-28 text-center bg-gray-900">
                     <div className="container mx-auto px-4 z-10 relative">
                        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-4">
                            Está pronto para o <span className="text-yellow-400">próximo nível</span>?
                        </h2>
                        <p className="max-w-2xl mx-auto text-lg text-gray-300 mb-8">
                            As vagas são extremamente limitadas para garantir a máxima atenção a cada aluno. Entre na lista de espera e não perca a chance de transformar sua jornada.
                        </p>
                        <button 
                            onClick={openModal}
                            className="group inline-flex items-center justify-center bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-400 transition-all duration-300 shadow-lg shadow-yellow-500/20 transform hover:scale-105"
                        >
                            Garantir meu lugar na fila
                            <ChevronRight />
                        </button>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <Footer />
            
            <WaitlistModal isOpen={isModalOpen} onClose={closeModal} db={db} />

        </div>
    );
}
