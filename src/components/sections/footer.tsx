import {
  Instagram,
  Youtube,
  Linkedin,
  Facebook
} from "lucide-react";

import { FaTiktok } from "react-icons/fa";
import logo from "@/assets/logo.png";

const Logo = () => (
    <img
        src={logo}
        alt="Logo Rafael Barleze" 
        className="w-14 h-full object-cover shadow-2xl shadow-[#1a1e23]/50"
    />
)

export default function Footer() {
    return (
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
)}