import React from 'react';
import { HERO_DATA, BRAND_INFO } from '../data/content';
import { ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onOpenContact?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const handleCtaClick = (e: React.MouseEvent) => {
    if (onOpenContact) {
      e.preventDefault();
      onOpenContact();
    }
  };

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#projetos');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[92vh] lg:min-h-screen pt-[105px] pb-16 lg:pb-24 flex items-center"
      aria-label="Introdução"
    >
      <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          
          {/* Left Column: Editorial Positioning & Typography (45% on desktop: 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Eyebrow Label */}
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#8C796A] font-semibold mb-6 block">
              {HERO_DATA.eyebrow}
            </span>

            {/* Headline */}
            <h1 className="font-serif-editorial text-[48px] sm:text-[62px] md:text-[72px] lg:text-[76px] xl:text-[84px] leading-[0.95] tracking-[-0.03em] text-[#28231F] mb-7">
              Casas sofisticadas <br className="hidden sm:inline" />
              com alma e intenção.
            </h1>

            {/* Supporting Text */}
            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#28231F]/80 max-w-[440px] mb-10">
              {HERO_DATA.text}
            </p>

            {/* Call to Actions: 1 Primary Button + 1 Textual Link */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
              <a
                id="hero-primary-cta"
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCtaClick}
                className="group inline-flex items-center justify-center gap-2.5 bg-[#28231F] text-[#F4F0E9] px-7 py-4 text-[13px] tracking-wider uppercase font-medium hover:bg-[#3E3630] transition-all duration-300 rounded-none cursor-pointer w-full sm:w-auto text-center"
              >
                <span>{HERO_DATA.ctaPrimary}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                id="hero-secondary-link"
                href="#projetos"
                onClick={handleScrollToProjects}
                className="text-[14px] font-medium text-[#28231F] hover:text-[#6B4E3D] link-editorial py-2 transition-colors inline-flex items-center gap-1.5 self-start sm:self-center"
              >
                <span>{HERO_DATA.ctaSecondary}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Hero Real Photography (55% on desktop: 7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/11] editorial-img-container shadow-[0_20px_40px_-20px_rgba(40,35,31,0.12)]">
              <img
                src={HERO_DATA.image}
                alt={HERO_DATA.imageAlt}
                className="w-full h-full object-cover editorial-img"
                loading="eager"
                decoding="async"
              />
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-[#F4F0E9]/90 backdrop-blur-sm px-3 py-1.5 text-[10px] tracking-widest uppercase text-[#28231F]/80">
                Residência A|J • Sala de Estar
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
