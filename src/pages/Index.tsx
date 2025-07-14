import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FlaskConical, 
  GraduationCap, 
  Users, 
  CheckCircle, 
  Star,
  Play,
  Instagram,
  Youtube,
  Linkedin,
  Facebook,
  ChevronDown
} from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import videoThumb1 from "@/assets/video-thumb-1.jpg";
import videoThumb2 from "@/assets/video-thumb-2.jpg";
import videoThumb3 from "@/assets/video-thumb-3.jpg";
import { useState } from "react";
import { FaTiktok } from "react-icons/fa";

const Index = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const baseURL = 'https://app.rafabarleze.com.br'

  const redirectToCreateAccount = () => {
    window.location.href = `${baseURL}/register`;
  };

  const redirectToLogin = () => {
    window.location.href = `${baseURL}/login`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-background/80"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Transformando conhecimento em performance
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-4xl mx-auto">
              A plataforma científica de Rafa Barleze para atletas, treinadores e entusiastas do fitness.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <FlaskConical className="text-accent" size={24} />
                <span className="text-sm">Artigos científicos comentados por especialistas</span>
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <GraduationCap className="text-accent" size={24} />
                <span className="text-sm">Cursos gratuitos e conteúdos premium</span>
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <Users className="text-accent" size={24} />
                <span className="text-sm">Comunidade de membros engajada</span>
              </div>
            </div>
            
            <Button variant="hero" size="lg" className="text-lg px-8 py-4" onClick={redirectToCreateAccount}>
              Crie sua conta gratuita →
            </Button>
          </div>
        </div>
      </section>

      {/* Why Register Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">
            Por que se registrar?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-card border-accent/20 hover:border-accent transition-all duration-300 group">
              <CardHeader className="text-center">
                <FlaskConical className="mx-auto mb-4 text-accent group-hover:animate-float" size={48} />
                <CardTitle className="text-accent">🔬 Ciência Aplicada</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground">
                  Resumos de pesquisas, traduzidos para ações práticas.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card border-accent/20 hover:border-accent transition-all duration-300 group">
              <CardHeader className="text-center">
                <GraduationCap className="mx-auto mb-4 text-accent group-hover:animate-float" size={48} />
                <CardTitle className="text-accent">🎓 Conteúdo Estruturado</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground">
                  Trilhas de aprendizado progressivas e certificadas.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card border-accent/20 hover:border-accent transition-all duration-300 group">
              <CardHeader className="text-center">
                <Users className="mx-auto mb-4 text-accent group-hover:animate-float" size={48} />
                <CardTitle className="text-accent">🗣️ Comunidade Exclusiva</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground">
                  Fóruns e lives mensais com Rafa Barleze & convidados.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-secondary/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">
            Como Funciona
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "1", title: "Crie sua conta", desc: "em menos de 60 s." },
              { number: "2", title: "Escolha", desc: "um curso ou artigo recomendado pelo seu objetivo." },
              { number: "3", title: "Aprenda & Aplique", desc: "usando checklists e planos de treino." },
              { number: "4", title: "Compartilhe resultados", desc: "na comunidade e receba feedback contínuo." }
            ].map((step, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-primary">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">
            Destaques da Comunidade
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-card border-accent/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-accent fill-current" size={16} />
                  ))}
                </div>
                <blockquote className="text-lg mb-4">
                  "Os resumos do Rafa economizam horas de leitura acadêmica."
                </blockquote>
                <cite className="text-accent font-semibold">— João P., Fisiologista</cite>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card border-accent/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-accent fill-current" size={16} />
                  ))}
                </div>
                <blockquote className="text-lg mb-4">
                  "Em 3 meses, melhorei meu VO₂ máx seguindo as orientações do Rafa."
                </blockquote>
                <cite className="text-accent font-semibold">— Marina L., Triatleta</cite>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card border-accent/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-accent fill-current" size={16} />
                  ))}
                </div>
                <blockquote className="text-lg mb-4">
                  "A troca de experiências dentro da comunidade é o diferencial."
                </blockquote>
                <cite className="text-accent font-semibold">— Carlos R., Personal Trainer</cite>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="py-20 px-6 bg-secondary/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">
            Depoimentos em Vídeo
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { thumb: videoThumb1, name: "João P." },
              { thumb: videoThumb2, name: "Marina L." },
              { thumb: videoThumb3, name: "Carlos R." }
            ].map((video, index) => (
              <div key={index} className="relative group cursor-pointer">
                <img 
                  src={video.thumb} 
                  alt={`Depoimento ${video.name}`}
                  className="w-full aspect-video object-cover rounded-lg shadow-card group-hover:shadow-glow transition-all duration-300"
                />
                <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center group-hover:bg-black/20 transition-all duration-300">
                  <Play className="text-accent w-16 h-16 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">
            Planos & Preços
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Free Plan */}
            <Card className="bg-gradient-card border-accent/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Free</CardTitle>
                <div className="text-4xl font-bold text-accent">R$ 0</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-accent" size={16} />
                    <span className="text-sm">Artigos selecionados</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-accent" size={16} />
                    <span className="text-sm">1 curso introdutório</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-accent" size={16} />
                    <span className="text-sm">🎟️ Comunidade Pública</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Começar Grátis
                </Button>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="bg-gradient-card border-accent shadow-glow relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-accent text-accent-foreground">Mais Popular</Badge>
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Pro</CardTitle>
                <div className="text-4xl font-bold text-accent">R$ 39<span className="text-lg">/mês</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-accent" size={16} />
                    <span className="text-sm">Todos os artigos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-accent" size={16} />
                    <span className="text-sm">Cursos completos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-accent" size={16} />
                    <span className="text-sm">Certificados</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-accent" size={16} />
                    <span className="text-sm">✔️ Comunidade Premium</span>
                  </div>
                </div>
                <Button variant="cta" className="w-full">
                  Escolher Pro
                </Button>
              </CardContent>
            </Card>

            {/* Elite Plan */}
            <Card className="bg-gradient-card border-accent/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Elite</CardTitle>
                <div className="text-4xl font-bold text-accent">R$ 99<span className="text-lg">/mês</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-accent" size={16} />
                    <span className="text-sm">Tudo do Pro</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-accent" size={16} />
                    <span className="text-sm">Mentorias quinzenais</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-accent" size={16} />
                    <span className="text-sm">💎 VIP Lounge</span>
                  </div>
                </div>
                <Button variant="premium" className="w-full">
                  Escolher Elite
                </Button>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center mt-12">
            <Button variant="cta" size="lg" className="text-lg px-8 py-4" onClick={redirectToCreateAccount}>
              Começar Agora →
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-secondary/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">
            Perguntas Frequentes
          </h2>
          
          <div className="space-y-4">
            {[
              {
                question: "O conteúdo gratuito é realmente gratuito?",
                answer: "Sim. Basta criar uma conta para acessar a seção Free sem cartão de crédito."
              },
              {
                question: "Posso cancelar quando quiser?",
                answer: "Claro. Sem taxas de cancelamento – basta um clique em \"Gerenciar Assinatura\"."
              },
              {
                question: "Receberei certificado nos cursos?",
                answer: "Todos os cursos Pro e Elite emitem certificado digital ao concluir o quiz final."
              }
            ].map((faq, index) => (
              <Card key={index} className="bg-gradient-card border-accent/20 overflow-hidden">
                <CardHeader 
                  className="cursor-pointer hover:bg-accent/10 transition-colors duration-200"
                  onClick={() => toggleFaq(index)}
                >
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                    <ChevronDown 
                      className={`transform transition-transform duration-200 ${
                        openFaq === index ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </CardHeader>
                {openFaq === index && (
                  <CardContent className="animate-fade-in">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary">
            Pronto para transformar ciência em performance?
          </h2>
          <Button variant="hero" size="lg" className="text-xl px-12 py-6" onClick={redirectToCreateAccount}>
            Crie sua conta e comece hoje →
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-secondary border-t border-accent/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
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
    </div>
  );
};

export default Index;