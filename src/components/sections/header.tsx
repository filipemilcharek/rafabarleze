import logo from "@/assets/logo.png";

const Logo = () => (
    <img
        src={logo}
        alt="Logo Rafael Barleze" 
        className="w-14 h-full object-cover shadow-2xl"
    />
)

export default function Header() {
    return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Logo />
          <a href="#investment" className="font-bold py-2 px-6 rounded-lg transition-colors duration-300">
            INSCREVA-SE
          </a>
        </div>
    </header>
)}