import React from 'react';
import { BRAND_INFO } from '../data/content';
import { ArrowUpRight } from 'lucide-react';

interface FinalCTAProps {
  onOpenContact?: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenContact }) => {
  const handleClick = (e: React.MouseEvent) => {
    if (onOpenContact) {
      e.preventDefault();
      onOpenContact();
    }
  };

  return (
    <section
      id="contato"
      className="py-24 sm:py-32 lg:py-40 bg-[#ECE6DC] border-t border-[#D9D0C5]"
      aria-label="Iniciar Conversa"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-[760px] mx-auto text-center flex flex-col items-center">
          
          <span className="text-[11px] tracking-[0.18em] uppercase text-[#8C796A] font-semibold mb-4 block">
            NOVO PROJETO
          </span>

          <h2 className="font-serif-editorial text-[42px] sm:text-[56px] lg:text-[68px] leading-[0.96] tracking-[-0.03em] text-[#28231F] mb-6">
            {BRAND_INFO.closingStatement}
          </h2>

          <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[#28231F]/80 max-w-[500px] mb-10">
            {BRAND_INFO.closingDescription}
          </p>

          <a
            id="final-cta-button"
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className="group inline-flex items-center justify-center gap-3 bg-[#28231F] text-[#F4F0E9] px-9 py-4 text-[13px] tracking-widest uppercase font-medium hover:bg-[#3E3630] transition-all duration-300 rounded-none cursor-pointer text-center"
          >
            <span>{BRAND_INFO.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

        </div>
      </div>
    </section>
  );
};
