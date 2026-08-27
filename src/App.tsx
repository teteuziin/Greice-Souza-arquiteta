import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedProjects } from './components/SelectedProjects';
import { WorkPillars } from './components/WorkPillars';
import { AboutGreice } from './components/AboutGreice';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { BRAND_INFO } from './data/content';
import { ArrowUpRight } from 'lucide-react';

export function App() {
  const [activeImage, setActiveImage] = useState<{
    url: string;
    alt: string;
    caption?: string;
  } | null>(null);

  const handleOpenContact = () => {
    window.open(BRAND_INFO.whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#F4F0E9] text-[#28231F] relative flex flex-col font-sans-ui selection:bg-[#D9D0C5] selection:text-[#28231F]">
      {/* 01 Header */}
      <Navbar onOpenContact={handleOpenContact} />

      <main className="flex-grow">
        {/* 02 Hero */}
        <Hero onOpenContact={handleOpenContact} />

        {/* 03 Projetos Selecionados */}
        <SelectedProjects onOpenLightbox={(img) => setActiveImage(img)} />

        {/* 04 Atuação */}
        <WorkPillars />

        {/* 05 Sobre Greice */}
        <AboutGreice />

        {/* 06 CTA Final */}
        <FinalCTA onOpenContact={handleOpenContact} />
      </main>

      {/* 07 Footer */}
      <Footer />

      {/* Discrete Mobile-Only Bottom Sticky Action Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 p-3 bg-[#F4F0E9]/90 backdrop-blur-md border-t border-[#D9D0C5] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a
          href={BRAND_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[#28231F] text-[#F4F0E9] py-3 px-4 text-[12px] tracking-widest uppercase font-medium flex items-center justify-center gap-2 hover:bg-[#3E3630] transition-colors"
        >
          <span>{BRAND_INFO.ctaLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Minimal Photo Viewer */}
      <LightboxModal image={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  );
}

export default App;
