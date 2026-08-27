import React from 'react';
import { BRAND_INFO } from '../data/content';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className="bg-[#F4F0E9] border-t border-[#D9D0C5] py-16 sm:py-20"
      aria-label="Rodapé"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-16 items-start">
          
          {/* Brand & Descriptor */}
          <div className="md:col-span-5">
            <span className="font-serif-editorial text-[30px] sm:text-[34px] text-[#28231F] block mb-2 leading-none">
              {BRAND_INFO.name}
            </span>
            <p className="text-[13px] tracking-widest uppercase text-[#8C796A]">
              {BRAND_INFO.descriptor}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 flex flex-col sm:flex-row gap-6 sm:gap-10">
            <nav className="flex flex-col gap-2.5" aria-label="Links do Rodapé">
              <a
                href="#projetos"
                className="text-[14px] text-[#28231F]/80 hover:text-[#28231F] link-editorial py-0.5 self-start"
              >
                Projetos
              </a>
              <a
                href="#atuacao"
                className="text-[14px] text-[#28231F]/80 hover:text-[#28231F] link-editorial py-0.5 self-start"
              >
                Atuação
              </a>
              <a
                href="#sobre"
                className="text-[14px] text-[#28231F]/80 hover:text-[#28231F] link-editorial py-0.5 self-start"
              >
                Sobre
              </a>
              <a
                href="#contato"
                className="text-[14px] text-[#28231F]/80 hover:text-[#28231F] link-editorial py-0.5 self-start"
              >
                Contato
              </a>
            </nav>
          </div>

          {/* Location & Social */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] text-[#28231F]/80 hover:text-[#6B4E3D] link-editorial self-start"
            >
              Instagram
            </a>
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] text-[#28231F]/80 hover:text-[#6B4E3D] link-editorial self-start"
            >
              {BRAND_INFO.phone}
            </a>
            <span className="text-[14px] text-[#8C796A] pt-1">
              {BRAND_INFO.location}
            </span>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-[#D9D0C5] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#8C796A]">
          <span>© {new Date().getFullYear()} {BRAND_INFO.name}</span>
          
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[12px] tracking-wider uppercase text-[#28231F] hover:text-[#6B4E3D] transition-colors cursor-pointer py-1"
            aria-label="Voltar ao topo da página"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
