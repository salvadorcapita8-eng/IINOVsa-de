import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const scrollPosition = window.scrollY + 140;
      let current = '#inicio';
      for (const link of NAV_LINKS) {
        const element = document.querySelector<HTMLElement>(link.href);
        if (element && element.offsetTop <= scrollPosition) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleMobileNav = (href: string) => {
    setMenuOpen(false);
    setActiveSection(href);
  };

  const handleMobileBook = () => {
    setMenuOpen(false);
    window.setTimeout(() => {
      onBookClick();
    }, 60);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
          scrolled || menuOpen
            ? 'bg-[#FCFBFA]/95 backdrop-blur-md border-[#E4DDD0]'
            : 'bg-[#FCFBFA]/92 backdrop-blur-sm border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-18 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#inicio"
            onClick={() => handleMobileNav('#inicio')}
            className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#0F4C54] whitespace-nowrap shrink-0"
          >
            {CLINIC_INFO.name}
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#3C4A4B]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link-underline transition-colors whitespace-nowrap shrink-0 py-1 ${
                    isActive ? 'text-[#0F4C54]' : 'hover:text-[#0F4C54]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 text-[13px] font-medium tracking-[0.01em] text-white bg-[#0F4C54] hover:bg-[#0A373D] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              Marcar Consulta
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="menu-movel"
              aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-[#1A2426] hover:text-[#0F4C54] hover:bg-[#F4F0E8]/70 transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer rendered outside <header> so backdrop-filter never clips position: fixed */}
      {menuOpen && (
        <div
          id="menu-movel"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação móvel"
          className="lg:hidden fixed inset-x-0 top-18 bottom-0 z-40 bg-[#FCFBFA] border-t border-[#E4DDD0] px-5 sm:px-8 py-6 flex flex-col justify-between overflow-y-auto"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col divide-y divide-[#E4DDD0]/75">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleMobileNav(link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-4 min-h-[52px] flex items-center justify-between font-display text-[26px] font-medium transition-colors ${
                    isActive ? 'text-[#0F4C54]' : 'text-[#1A2426] hover:text-[#0F4C54]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="font-sans text-[12px] font-medium text-[#0F4C54]">Atual</span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="pt-8 mt-6 border-t border-[#E4DDD0] space-y-5">
            <button
              type="button"
              onClick={handleMobileBook}
              className="w-full min-h-[48px] py-3.5 px-6 text-[14px] font-medium text-white bg-[#0F4C54] hover:bg-[#0A373D] transition-colors rounded-sm cursor-pointer"
            >
              Marcar Consulta
            </button>
            <div className="grid grid-cols-1 gap-1.5 text-[14px] text-[#526061]">
              <a
                href={CLINIC_INFO.phonePrimaryHref}
                className="tabular-nums py-1 hover:text-[#0F4C54] transition-colors"
              >
                {CLINIC_INFO.phonePrimary}
              </a>
              <a
                href={CLINIC_INFO.phoneSecondaryHref}
                className="tabular-nums py-1 hover:text-[#0F4C54] transition-colors"
              >
                {CLINIC_INFO.phoneSecondary}
              </a>
              <a
                href={CLINIC_INFO.emailHref}
                className="py-1 hover:text-[#0F4C54] transition-colors"
              >
                {CLINIC_INFO.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
