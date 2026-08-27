import React from 'react';
import { SOBRE_DATA } from '../data/content';

export const AboutGreice: React.FC = () => {
  return (
    <section
      id="sobre"
      className="py-24 sm:py-32 lg:py-40 bg-[#F4F0E9] border-t border-[#D9D0C5]/60"
      aria-label="Sobre Greice Souza"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
          
          {/* Portrait Column (42% on desktop: 5 cols) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[3/4] w-full max-w-[460px] mx-auto lg:mx-0 editorial-img-container shadow-[0_20px_40px_-20px_rgba(40,35,31,0.1)]">
              <img
                src={SOBRE_DATA.portraitUrl}
                alt={SOBRE_DATA.portraitAlt}
                className="w-full h-full object-cover grayscale-[15%] contrast-[102%] editorial-img"
                loading="lazy"
              />
              <div className="absolute bottom-3 right-3 bg-[#F4F0E9]/90 backdrop-blur-sm px-3 py-1 text-[10px] tracking-widest uppercase text-[#28231F]/80">
                Greice Souza
              </div>
            </div>
          </div>

          {/* Editorial Biography Column (58% on desktop: 7 cols) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#8C796A] font-semibold mb-4 block">
              {SOBRE_DATA.eyebrow}
            </span>

            <h2 className="font-serif-editorial text-[38px] sm:text-[50px] lg:text-[58px] leading-[0.98] tracking-[-0.025em] text-[#28231F] mb-8">
              Interiores conduzidos <br className="hidden sm:inline" />
              com intenção e repertório.
            </h2>

            <div className="space-y-6 text-[16px] sm:text-[17px] leading-[1.68] text-[#28231F]/85 max-w-[560px] mb-10">
              {SOBRE_DATA.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Quiet Principle Note (No quotation marks, no fake attribution) */}
            <div className="pt-8 border-t border-[#D9D0C5] max-w-[560px]">
              <p className="font-serif-editorial text-[20px] sm:text-[22px] text-[#6B4E3D] leading-snug">
                {SOBRE_DATA.thought}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
