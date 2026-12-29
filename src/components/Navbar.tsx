import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#hero' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Contato', href: '#localizacao' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F8F5EF]/95 backdrop-blur-md shadow-xs border-b border-[#E9E1D5] py-3'
          : 'bg-[#F8F5EF]/80 backdrop-blur-xs py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="group flex flex-col focus:outline-hidden focus:ring-1 focus:ring-[#B89A5E] rounded-xs p-1 shrink-0"
            aria-label="Helena Martins Cabelo e Maquiagem - Início"
          >
            <span className="font-serif text-2xl sm:text-[1.65rem] font-medium tracking-normal text-[#312A25] group-hover:text-[#B89A5E] transition-colors whitespace-nowrap">
              Helena Martins
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#B89A5E] font-medium -mt-1 whitespace-nowrap">
              Cabelo &amp; Maquiagem
            </span>
          </a>

          {/* Desktop Navigation aligned right */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Navegação Principal">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#312A25]/80 hover:text-[#B89A5E] transition-colors relative py-1 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B89A5E] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#312A25] hover:text-[#B89A5E] focus:outline-hidden focus:ring-1 focus:ring-[#B89A5E] rounded-md"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F8F5EF] border-b border-[#E9E1D5] px-4 pt-3 pb-5 shadow-md">
          <nav className="flex flex-col space-y-2" aria-label="Navegação Mobile">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#312A25] hover:text-[#B89A5E] py-2 px-3 rounded-md hover:bg-[#E9E1D5]/30 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

