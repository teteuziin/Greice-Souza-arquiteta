import React, { useState, useEffect } from 'react';
import { BRAND_INFO } from '../data/content';
import { ArrowUpRight, X } from 'lucide-react';

interface NavbarProps {
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle ESC key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { label: 'Projetos', href: '#projetos' },
    { label: 'Atuação', href: '#atuacao' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Contato', href: '#contato' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    if (onOpenContact) {
      onOpenContact();
    } else {
      window.open(BRAND_INFO.whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-400 ${
          scrolled
            ? 'bg-[#F4F0E9]/92 backdrop-blur-md border-b border-[#D9D0C5]/60 shadow-[0_4px_20px_-10px_rgba(40,35,31,0.03)]'
            : 'bg-transparent'
        }`}
        style={{ height: '78px' }}
      >
        <div className="max-w-[1360px] h-full mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          {/* Brand Wordmark */}
          <a
            href="#"
            id="brand-link"
            className="group flex flex-col justify-center"
            aria-label="Greice Souza — Página Inicial"
          >
            <span className="font-serif-editorial text-[26px] sm:text-[30px] tracking-[-0.02em] text-[#28231F] leading-none group-hover:text-[#6B4E3D] transition-colors">
              {BRAND_INFO.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            id="desktop-nav"
            className="hidden md:flex items-center gap-10 lg:gap-14"
            aria-label="Navegação Principal"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[14px] text-[#28231F]/80 hover:text-[#28231F] tracking-wide link-editorial transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action Button */}
          <div className="hidden md:flex items-center">
            <a
              id="header-cta-button"
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (onOpenContact) {
                  e.preventDefault();
                  onOpenContact();
                }
              }}
              className="group inline-flex items-center gap-2 bg-[#28231F] text-[#F4F0E9] px-6 py-3 text-[13px] tracking-wider uppercase font-medium hover:bg-[#3E3630] transition-colors duration-300 rounded-none cursor-pointer"
            >
              <span>{BRAND_INFO.ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-trigger"
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden flex items-center gap-2 text-[13px] uppercase tracking-widest text-[#28231F] px-2 py-2 hover:text-[#6B4E3D] transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Abrir menu"
          >
            <span className="font-medium">Menu</span>
          </button>
        </div>
      </header>

      {/* Mobile Minimalist Fullscreen Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`fixed inset-0 z-50 bg-[#F4F0E9] flex flex-col justify-between p-8 sm:p-12 md:hidden transition-all duration-400 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="flex items-center justify-between border-b border-[#D9D0C5] pb-6">
          <span className="font-serif-editorial text-[26px] text-[#28231F]">
            {BRAND_INFO.name}
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 text-[#28231F] hover:text-[#6B4E3D] transition-colors"
            aria-label="Fechar menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-6 my-auto">
          {navLinks.map((link, idx) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLinkClick(link.href)}
              className="text-left font-serif-editorial text-[38px] text-[#28231F] hover:text-[#6B4E3D] transition-colors flex items-baseline justify-between group"
            >
              <span>{link.label}</span>
              <span className="text-[12px] font-sans tracking-widest text-[#8C796A] font-normal">
                0{idx + 1}
              </span>
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-[#D9D0C5] flex flex-col gap-4">
          <button
            type="button"
            onClick={handleCtaClick}
            className="w-full bg-[#28231F] text-[#F4F0E9] py-4 text-[13px] tracking-widest uppercase font-medium flex items-center justify-center gap-2 hover:bg-[#3E3630] transition-colors cursor-pointer"
          >
            <span>{BRAND_INFO.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <p className="text-[12px] text-center text-[#8C796A] tracking-wider uppercase">
            {BRAND_INFO.descriptor}
          </p>
        </div>
      </div>
    </>
  );
};
