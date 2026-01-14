
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavLinkClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();

    if (location.pathname === '/') {
      const element = document.getElementById(targetId);
      if (element) {
        const offset = 80;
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
  };

  return (
    <footer className="bg-white text-slate-900 pt-16 md:pt-32 pb-12 md:pb-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16">
        <div className="max-w-xs w-full">
          <Link to="/" className="flex items-center gap-2 mb-6 md:mb-8">
            <div className="w-6 h-6 bg-[#ff4d4d] rounded-full"></div>
            <span className="text-xl md:text-2xl font-display font-extrabold tracking-tighter">SILVA STUDIO</span>
          </Link>
          <p className="text-slate-400 text-xs md:text-sm font-light leading-relaxed">
            Redefinindo o luxo através do design tátil e da inovação material. O futuro é manuscrito.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-16 w-full lg:w-auto">
          <div className="space-y-4 md:space-y-6">
            <h4 className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Explorar</h4>
            <ul className="space-y-2 md:space-y-4 text-xs md:text-sm font-medium text-slate-600">
              <li><a href="#edicoes" onClick={(e) => handleNavLinkClick(e, 'edicoes')} className="hover:text-[#ff4d4d] transition-colors">Coleções</a></li>
              <li><a href="#lab" onClick={(e) => handleNavLinkClick(e, 'lab')} className="hover:text-[#ff4d4d] transition-colors">Lab Manifesto</a></li>
              <li><a href="#estudios" onClick={(e) => handleNavLinkClick(e, 'estudios')} className="hover:text-[#ff4d4d] transition-colors">Estúdios</a></li>
            </ul>
          </div>
          <div className="space-y-4 md:space-y-6">
            <h4 className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Social</h4>
            <ul className="space-y-2 md:space-y-4 text-xs md:text-sm font-medium text-slate-600">
              <li><a href="#" className="hover:text-[#ff4d4d] transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-[#ff4d4d] transition-colors">Pinterest</a></li>
              <li><a href="#" className="hover:text-[#ff4d4d] transition-colors">Behance</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 md:mt-32 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-slate-300 gap-4">
        <p>© 2025 Silva Creative Studio. All Rights Reserved.</p>
        <div className="flex gap-4 md:gap-8">
          <Link to="/privacidade" className="hover:text-slate-900">Privacidade</Link>
          <Link to="/termos" className="hover:text-slate-900">Termos</Link>
          <Link to="/cookies" className="hover:text-slate-900">Cookies</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
