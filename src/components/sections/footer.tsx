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
        <footer className="bg-gray-900 py-12 px-6 border-t border-amber-500/20">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    {/* Logo and Copyright */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                        <Logo />
                        <p className="text-sm text-gray-400">
                            © {new Date().getFullYear()} Rafa Barleze • 
                            <a href="#" className="hover:text-amber-400 transition-colors"> Termos</a> • 
                            <a href="#" className="hover:text-amber-400 transition-colors"> Privacidade</a> • 
                            <a href="#" className="hover:text-amber-400 transition-colors"> Contato</a>
                        </p>
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-4">
                        <a href="https://www.instagram.com/rafabarleze" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
                            <Instagram className="w-6 h-6" />
                        </a>
                        <a href="https://www.youtube.com/@rafa.barleze" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
                            <Youtube className="w-6 h-6" />
                        </a>
                        <a href="https://www.facebook.com/esp.rafabarleze" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
                            <Facebook className="w-6 h-6" />
                        </a>
                        <a href="https://www.tiktok.com/@rafa.barleze" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
                            <FaTiktok className="w-6 h-6" />
                        </a>
                        <a href="https://www.linkedin.com/in/rafael-barleze-057a19114/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
                            <Linkedin className="w-6 h-6" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
)}