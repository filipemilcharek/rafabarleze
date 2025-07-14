import logo from "@/assets/logo.png";
import { Youtube, Facebook, Instagram, Linkedin } from "lucide-react";
import { FaTiktok } from "react-icons/fa";

const links = [
  {
    label: "Landing Page Oficial",
    icon: "🌐",
    href: "https://rafabarleze.com.br",
    description:
      "Acesse agora e faça parte da nossa comunidade.",
  },
  {
    label: "Plataforma de Cursos",
    icon: "🎓",
    href: "https://app.rafabarleze.com.br/",
    description:
      "Acesse cursos, artigos científicos comentados e comunidade exclusiva.",
  },
  {
    label: "YouTube",
    icon: <Youtube className="w-5 h-5" />,
    href: "https://www.youtube.com/@rafa.barleze",
    description:
      "Vídeos semanais de análises científicas, treinos e entrevistas.",
  },
  {
    label: "Facebook",
    icon: <Facebook className="w-5 h-5" />,
    href: "https://www.facebook.com/esp.rafabarleze",
    description:
      "Atualizações, lives e discussões diárias sobre performance esportiva.",
  },
  {
    label: "Instagram",
    icon: <Instagram className="w-5 h-5" />,
    href: "https://www.instagram.com/rafabarleze/",
    description:
      "Muito conteúdo diário sobre saúde e performance.",
  },  
  {
    label: "TikTok",
    icon: <FaTiktok className="w-5 h-5" />,
    href: "https://www.tiktok.com/@rafa.barleze",
    description:
      "Clipes curtos, trends e dicas rápidas de performance.",
  },
  {
    label: "LinkedIn",
    icon: <Linkedin className="w-5 h-5" />,
    href: "https://www.linkedin.com/in/rafael-barleze-057a19114/",
    description:
      "Conecte-se comigo no LinkedIn.",
  },
];

export default function LinkTree() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#171c26] text-[#f5d6a4] px-4">
      <img
        src={logo}
        alt="Rafa Barleze logo"
        className="w-28 md:w-32 mt-8 mb-8"
      />

      {/* Headline */}
      <h1 className="text-2xl md:text-3xl font-semibold text-center mb-2">
        Conecte-se com todo o ecossistema de conhecimento do Rafa Barleze
      </h1>
      <p className="text-center text-[#ebb95e] mb-8">
        Ciência, performance e comunidade — escolha onde quer chegar.
      </p>

      {/* Link buttons */}
      <div className="w-full max-w-md space-y-4">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block py-4 px-6 border border-[#454545] rounded-2xl bg-[#171c26] hover:bg-gradient-to-r hover:from-[#f5d6a4] hover:to-[#ebb95e] hover:text-[#171c26] transition-colors"
          >
            <div className="flex items-center">
              {typeof l.icon === "string" ? (
                <span className="text-xl mr-3">{l.icon}</span>
              ) : (
                <span className="mr-3 text-[#ebb95e]">{l.icon}</span>
              )}
              <span className="font-medium">{l.label}</span>
            </div>
            <p className="text-sm mt-1 opacity-80">{l.description}</p>
          </a>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-12 mb-8 text-xs text-[#454545] text-center">
        © {new Date().getFullYear()} Rafa Barleze • Termos • Privacidade • Contato
      </footer>
    </div>
  );
}