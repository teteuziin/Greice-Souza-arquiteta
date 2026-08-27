import React from 'react';
import { ATUACAO_DATA } from '../data/content';

export const WorkPillars: React.FC = () => {
  return (
    <section
      id="atuacao"
      className="py-24 sm:py-32 lg:py-40 bg-[#ECE6DC] border-t border-[#D9D0C5]"
      aria-label="Atuação"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Section Header */}
        <div className="max-w-[720px] mb-16 sm:mb-24">
          <span className="text-[11px] tracking-[0.18em] uppercase text-[#8C796A] font-semibold mb-4 block">
            {ATUACAO_DATA.eyebrow}
          </span>
          <h2 className="font-serif-editorial text-[38px] sm:text-[52px] lg:text-[62px] leading-[0.98] tracking-[-0.025em] text-[#28231F]">
            {ATUACAO_DATA.title}
          </h2>
        </div>

        {/* Editorial Minimalist List (Numbers + Serif + Text + Lines) */}
        <div className="border-t border-[#D9D0C5]">
          {ATUACAO_DATA.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="py-10 sm:py-14 border-b border-[#D9D0C5] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline group"
            >
              {/* Pillar Number */}
              <div className="md:col-span-2">
                <span className="text-[13px] tracking-widest text-[#8C796A] font-mono">
                  {pillar.number}
                </span>
              </div>

              {/* Pillar Title */}
              <div className="md:col-span-4">
                <h3 className="font-serif-editorial text-[28px] sm:text-[34px] text-[#28231F] group-hover:text-[#6B4E3D] transition-colors">
                  {pillar.title}
                </h3>
              </div>

              {/* Pillar Description */}
              <div className="md:col-span-6">
                <p className="text-[16px] leading-[1.65] text-[#28231F]/80 max-w-[540px]">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
