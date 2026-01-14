
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fechar o menu ao mudar de rota ou redimensionar
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const isHome = location.pathname === '/';

  const navLinks = [
    { name: 'O Lab', href: 'lab' },
    { name: 'Edições', href: 'edicoes' },
    { name: 'Estúdios', href: 'estudios' },
    { name: 'Contato', href: 'contato' },
  ];

  const handleNavLinkClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    
    if (location.pathname === '/') {
      const element = document.getElementById(targetId);
      if (element) {
        const offset = 80; // Offset for fixed navbar
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else {
      navigate('/', { state: { targetId } });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[92%] sm:w-[95%] max-w-6xl rounded-full px-4 sm:px-8 py-2.5 sm:py-3 ${
          isScrolled || isMenuOpen
            ? 'glass shadow-lg border border-white/20' 
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#ff4d4d] rounded-full flex items-center justify-center text-white font-bold group-hover:rotate-90 transition-transform duration-500 text-sm sm:text-base">S</div>
            <span className={`text-base sm:text-xl font-display font-extrabold tracking-tighter transition-colors duration-500 ${
              isScrolled || !isHome || isMenuOpen ? 'text-slate-900' : 'text-white'
            }`}>SILVA STUDIO</span>
          </Link>

          {/* Desktop Menu */}
          <div className={`hidden lg:flex space-x-8 text-[11px] font-bold tracking-[0.2em] uppercase ${
            isScrolled || !isHome ? 'text-slate-600' : 'text-slate-200'
          }`}>
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={`#${link.href}`}
                onClick={(e) => handleNavLinkClick(e, link.href)}
                className="hover:text-[#ff4d4d] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link 
              to="/whatsapp"
              className={`hidden sm:block px-4 sm:px-5 py-1.5 sm:py-2 rounded-full transition-all duration-300 text-[9px] sm:text-[10px] font-bold tracking-widest uppercase ${
                isScrolled || !isHome 
                  ? 'bg-slate-900 text-white hover:bg-[#ff4d4d]' 
                  : 'bg-white text-slate-900 hover:bg-[#ff4d4d] hover:text-white'
              }`}
            >
              Consultoria
            </Link>

            {/* Hamburger Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5 transition-all duration-300 ${
                isScrolled || !isHome || isMenuOpen ? 'text-slate-900' : 'text-white'
              }`}
              aria-label="Toggle Menu"
            >
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-700 ease-in-out ${
        isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}>
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setIsMenuOpen(false)}></div>
        <div className={`absolute top-0 right-0 h-full w-[80%] max-w-sm bg-white shadow-2xl transition-transform duration-700 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col h-full pt-32 px-10">
            <span className="text-[#ff4d4d] font-bold tracking-widest uppercase text-[10px] mb-8">Navegação</span>
            <div className="flex flex-col space-y-6">
              {navLinks.map((link, idx) => (
                <a 
                  key={link.name} 
                  href={`#${link.href}`}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className="text-3xl font-display font-extrabold text-slate-900 hover:text-[#ff4d4d] transition-all transform hover:translate-x-2"
                  style={{ transitionDelay: `${idx * 50}ms` }}
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="mt-auto mb-16 space-y-8">
              <div className="h-px w-12 bg-slate-100"></div>
              <Link 
                to="/whatsapp"
                className="inline-block bg-[#ff4d4d] text-white px-8 py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] shadow-lg shadow-[#ff4d4d]/20"
              >
                Agendar Consultoria
              </Link>
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Atendimento</p>
                <p className="text-slate-600 font-medium">+55 11 99900-1010</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
