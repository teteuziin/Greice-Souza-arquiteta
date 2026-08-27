import React from 'react';
import { PROJECTS_DATA } from '../data/content';

interface SelectedProjectsProps {
  onOpenLightbox?: (image: { url: string; alt: string; caption?: string }) => void;
}

export const SelectedProjects: React.FC<SelectedProjectsProps> = ({ onOpenLightbox }) => {
  const araucaria = PROJECTS_DATA.projects[0];
  const aj = PROJECTS_DATA.projects[1];
  const mr = PROJECTS_DATA.projects[2];

  const handleImageClick = (url: string, alt: string, caption?: string) => {
    if (onOpenLightbox) {
      onOpenLightbox({ url, alt, caption });
    }
  };

  return (
    <section
      id="projetos"
      className="py-24 sm:py-32 lg:py-40 bg-[#F4F0E9] border-t border-[#D9D0C5]/60"
      aria-label="Projetos Selecionados"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Section Header */}
        <div className="max-w-[680px] mb-16 sm:mb-24">
          <span className="text-[11px] tracking-[0.18em] uppercase text-[#8C796A] font-semibold mb-4 block">
            {PROJECTS_DATA.eyebrow}
          </span>
          <h2 className="font-serif-editorial text-[38px] sm:text-[52px] lg:text-[62px] leading-[0.98] tracking-[-0.025em] text-[#28231F] mb-6">
            {PROJECTS_DATA.title}
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#28231F]/80">
            {PROJECTS_DATA.intro}
          </p>
        </div>

        {/* ========================================================================= */}
        {/* PROJETO 01: RESIDÊNCIA ARAUCÁRIA (Composição Assimétrica Editorial) */}
        {/* ========================================================================= */}
        <article id="projeto-araucaria" className="mb-28 sm:mb-36 lg:mb-44">
          <div className="border-t border-[#D9D0C5] pt-8 mb-8 sm:mb-12 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
            <div>
              <span className="text-[11px] tracking-widest uppercase text-[#8C796A] block mb-1">
                {araucaria.location}
              </span>
              <h3 className="font-serif-editorial text-[32px] sm:text-[42px] text-[#28231F] leading-tight">
                {araucaria.title}
              </h3>
            </div>
            <div className="max-w-[480px]">
              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#28231F]/85">
                {araucaria.description}
              </p>
              {araucaria.complement && (
                <p className="text-[14px] leading-[1.6] text-[#8C796A] mt-2">
                  {araucaria.complement}
                </p>
              )}
            </div>
          </div>

          {/* Asymmetric Gallery: 62% Large Horizontal + 38% Vertical Offset */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            <div className="lg:col-span-8">
              <div
                className="relative aspect-[16/10] w-full editorial-img-container cursor-pointer group"
                onClick={() =>
                  handleImageClick(
                    araucaria.images[0].url,
                    araucaria.images[0].alt,
                    `${araucaria.title} • ${araucaria.images[0].caption}`
                  )
                }
              >
                <img
                  src={araucaria.images[0].url}
                  alt={araucaria.images[0].alt}
                  className="w-full h-full object-cover editorial-img"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 bg-[#28231F]/80 text-[#F4F0E9] text-[10px] tracking-widest uppercase px-3 py-1 backdrop-blur-xs">
                  {araucaria.images[0].caption}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 lg:-mb-6">
              <div
                className="relative aspect-[4/5] w-full editorial-img-container cursor-pointer group"
                onClick={() =>
                  handleImageClick(
                    araucaria.images[1].url,
                    araucaria.images[1].alt,
                    `${araucaria.title} • ${araucaria.images[1].caption}`
                  )
                }
              >
                <img
                  src={araucaria.images[1].url}
                  alt={araucaria.images[1].alt}
                  className="w-full h-full object-cover editorial-img"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 bg-[#28231F]/80 text-[#F4F0E9] text-[10px] tracking-widest uppercase px-3 py-1 backdrop-blur-xs">
                  {araucaria.images[1].caption}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* ========================================================================= */}
        {/* PROJETO 02: RESIDÊNCIA A|J (Momento de Impacto Monumental Full Width) */}
        {/* ========================================================================= */}
        <article id="projeto-aj" className="mb-28 sm:mb-36 lg:mb-44">
          <div className="border-t border-[#D9D0C5] pt-8 mb-8 sm:mb-12 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
            <div>
              <span className="text-[11px] tracking-widest uppercase text-[#8C796A] block mb-1">
                {aj.location}
              </span>
              <h3 className="font-serif-editorial text-[32px] sm:text-[42px] text-[#28231F] leading-tight">
                {aj.title}
              </h3>
            </div>
            <div className="max-w-[480px]">
              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#28231F]/85">
                {aj.description}
              </p>
              {aj.complement && (
                <p className="text-[14px] leading-[1.6] text-[#8C796A] mt-2">
                  {aj.complement}
                </p>
              )}
            </div>
          </div>

          {/* Full-width editorial image */}
          <div
            className="relative w-full aspect-[16/9] sm:aspect-[21/10] editorial-img-container cursor-pointer group"
            onClick={() =>
              handleImageClick(
                aj.images[0].url,
                aj.images[0].alt,
                `${aj.title} • ${aj.images[0].caption}`
              )
            }
          >
            <img
              src={aj.images[0].url}
              alt={aj.images[0].alt}
              className="w-full h-full object-cover editorial-img"
              loading="lazy"
            />
            <div className="absolute bottom-4 left-4 bg-[#28231F]/80 text-[#F4F0E9] text-[10px] tracking-widest uppercase px-3 py-1.5 backdrop-blur-xs">
              {aj.title} • {aj.images[0].caption}
            </div>
          </div>
        </article>

        {/* ========================================================================= */}
        {/* PROJETO 03: RESIDÊNCIA M|R (Dupla Harmônica de Detalhes) */}
        {/* ========================================================================= */}
        <article id="projeto-mr">
          <div className="border-t border-[#D9D0C5] pt-8 mb-8 sm:mb-12 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
            <div>
              <span className="text-[11px] tracking-widest uppercase text-[#8C796A] block mb-1">
                {mr.location}
              </span>
              <h3 className="font-serif-editorial text-[32px] sm:text-[42px] text-[#28231F] leading-tight">
                {mr.title}
              </h3>
            </div>
            <div className="max-w-[480px]">
              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#28231F]/85">
                {mr.description}
              </p>
              {mr.complement && (
                <p className="text-[14px] leading-[1.6] text-[#8C796A] mt-2">
                  {mr.complement}
                </p>
              )}
            </div>
          </div>

          {/* Side-by-side Dual Photography */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-7">
              <div
                className="relative aspect-[16/11] w-full editorial-img-container cursor-pointer group"
                onClick={() =>
                  handleImageClick(
                    mr.images[0].url,
                    mr.images[0].alt,
                    `${mr.title} • ${mr.images[0].caption}`
                  )
                }
              >
                <img
                  src={mr.images[0].url}
                  alt={mr.images[0].alt}
                  className="w-full h-full object-cover editorial-img"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 bg-[#28231F]/80 text-[#F4F0E9] text-[10px] tracking-widest uppercase px-3 py-1 backdrop-blur-xs">
                  {mr.images[0].caption}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="relative aspect-[4/5] w-full editorial-img-container cursor-pointer group"
                onClick={() =>
                  handleImageClick(
                    mr.images[1].url,
                    mr.images[1].alt,
                    `${mr.title} • ${mr.images[1].caption}`
                  )
                }
              >
                <img
                  src={mr.images[1].url}
                  alt={mr.images[1].alt}
                  className="w-full h-full object-cover editorial-img"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 bg-[#28231F]/80 text-[#F4F0E9] text-[10px] tracking-widest uppercase px-3 py-1 backdrop-blur-xs">
                  {mr.images[1].caption}
                </div>
              </div>
            </div>
          </div>
        </article>

      </div>
    </section>
  );
};
