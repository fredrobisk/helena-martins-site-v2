import { useState, useEffect, useCallback } from 'react';
import { PortfolioItem, PortfolioCategory } from '../types';
import { X, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Instagram } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface PortfolioProps {
  portfolioItems: PortfolioItem[];
}

const INITIAL_ALL_COUNT = 9;

const CATEGORIES: PortfolioCategory[] = [
  'Todos',
  'Maquiagem',
  'Cabelo & Penteados',
  'Produções completas',
];

export default function Portfolio({ portfolioItems }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('Todos');
  const [isExpanded, setIsExpanded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = portfolioItems.filter((item) => {
    if (selectedCategory === 'Todos') return true;
    return item.category === selectedCategory;
  });

  const isAllTab = selectedCategory === 'Todos';
  const hasMoreItems = isAllTab && filteredItems.length > INITIAL_ALL_COUNT;
  const displayedItems =
    isAllTab && !isExpanded ? filteredItems.slice(0, INITIAL_ALL_COUNT) : filteredItems;

  const handleCategoryChange = (category: PortfolioCategory) => {
    setSelectedCategory(category);
    setIsExpanded(false);
    setLightboxIndex(null);
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const nextImage = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || displayedItems.length === 0) return null;
      return (prev + 1) % displayedItems.length;
    });
  }, [displayedItems.length]);

  const prevImage = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || displayedItems.length === 0) return null;
      return (prev - 1 + displayedItems.length) % displayedItems.length;
    });
  }, [displayedItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        nextImage();
      } else if (event.key === 'ArrowLeft') {
        prevImage();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, nextImage, prevImage]);

  const activeLightboxItem =
    lightboxIndex !== null && displayedItems[lightboxIndex]
      ? displayedItems[lightboxIndex]
      : null;

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89A5E] block mb-2">
            Galeria
          </span>
          <h2 className="font-serif text-3xl sm:text-[2.5rem] font-medium text-[#312A25] tracking-[-0.01em] leading-tight">
            Portfólio
          </h2>
        </div>

        {/* Categories Navigation */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filtrar portfólio por categoria"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A5E] focus-visible:ring-offset-2 ${
                selectedCategory === category
                  ? 'bg-[#312A25] text-white shadow-xs'
                  : 'bg-[#F8F5EF] text-[#312A25]/80 hover:bg-[#E9E1D5]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid: 2 cols on mobile, 3 cols on desktop, uniform 3:4 portrait cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {displayedItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`Ampliar foto: ${item.altText}`}
              className="group block w-full text-left cursor-pointer aspect-[3/4] rounded-xl overflow-hidden bg-[#E9E1D5] relative shadow-xs hover:shadow-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A5E] focus-visible:ring-offset-2"
            >
              <img
                src={item.imageUrl}
                alt={item.altText}
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-xs font-medium text-white tracking-wide">
                  {item.categoryLabel}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Expand / Collapse Button (Todos tab only) */}
        {hasMoreItems && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 border border-[#312A25]/20 hover:border-[#B89A5E] text-[#312A25] hover:text-[#B89A5E] text-sm font-medium px-6 py-3 rounded-full transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A5E] focus-visible:ring-offset-2"
            >
              <span>{isExpanded ? 'Mostrar menos' : 'Ver mais fotos'}</span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 text-[#B89A5E] shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#B89A5E] shrink-0" />
              )}
            </button>
          </div>
        )}

        {/* See more on Instagram Link */}
        <div className="mt-12 text-center">
          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#312A25] hover:text-[#B89A5E] border border-[#E9E1D5] hover:border-[#B89A5E] px-6 py-3 rounded-full transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A5E] focus-visible:ring-offset-2"
          >
            <Instagram className="w-4 h-4 text-[#B89A5E] shrink-0" />
            <span>Veja mais trabalhos no Instagram</span>
          </a>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activeLightboxItem.categoryLabel}`}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-3 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A5E]"
            aria-label="Fechar galeria"
          >
            <X className="w-6 h-6" />
          </button>

          {displayedItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A5E]"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <div
            className="relative flex flex-col items-center max-w-4xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxItem.imageUrl}
              alt={activeLightboxItem.altText}
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
            />
            <div className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-white/85 tracking-wide">
              <span>{activeLightboxItem.categoryLabel}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="tabular-nums text-white/70">
                {lightboxIndex + 1} / {displayedItems.length}
              </span>
            </div>
          </div>

          {displayedItems.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A5E]"
              aria-label="Próxima foto"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}

