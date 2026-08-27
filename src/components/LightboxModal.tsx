import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  image: {
    url: string;
    alt: string;
    caption?: string;
  } | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ image, onClose }) => {
  useEffect(() => {
    if (!image) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      id="image-lightbox-modal"
      className="fixed inset-0 z-50 bg-[#28231F]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de Fotografia"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-6 right-6 text-[#F4F0E9] hover:text-[#D9D0C5] p-3 transition-colors cursor-pointer"
        aria-label="Fechar visualizador"
      >
        <X className="w-6 h-6" />
      </button>

      <div
        className="relative max-w-[1200px] max-h-[88vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.url}
          alt={image.alt}
          className="max-h-[80vh] w-auto max-w-full object-contain select-none shadow-2xl"
        />
        {image.caption && (
          <p className="mt-4 text-[#F4F0E9]/80 text-[13px] tracking-wider font-light text-center">
            {image.caption}
          </p>
        )}
      </div>
    </div>
  );
};
