import { SITE_INFO } from '../data/siteData';

interface HeroProps {
  heroImage: string;
}

export default function Hero({ heroImage }: HeroProps) {
  // Ensure non-empty fallback image to prevent console warning
  const validImage = heroImage && heroImage.trim() !== '' 
    ? heroImage 
    : 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85';

  return (
    <section id="hero" className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#F8F5EF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Text Content Block */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89A5E]">
                Atendimento Personalizado
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] font-medium text-[#312A25] tracking-[-0.015em] leading-[1.05] mb-2">
              Helena Martins
            </h1>

            <h2 className="font-serif italic text-2xl sm:text-3xl font-normal text-[#B89A5E] mb-6">
              Cabelo &amp; Maquiagem
            </h2>

            <p className="text-lg sm:text-xl font-medium text-[#312A25] leading-relaxed mb-3">
              Cuidado, experiência e beleza para cada momento.
            </p>

            <p className="text-base text-[#312A25]/80 leading-relaxed mb-8 max-w-xl">
              Há 20 anos oferecendo atendimento personalizado em Caçapava do Sul e região.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#B89A5E] hover:bg-[#a3864f] text-white text-sm font-medium px-6 py-3.5 rounded-full shadow-xs hover:shadow-md transition-all duration-200 text-center"
              >
                Agendar atendimento
              </a>

              <a
                href="#portfolio"
                className="border border-[#312A25]/20 hover:border-[#B89A5E] text-[#312A25] hover:text-[#B89A5E] text-sm font-medium px-6 py-3.5 rounded-full transition-all duration-200 text-center"
              >
                Conhecer o trabalho
              </a>
            </div>

            {/* Discreet Complementary Line */}
            <div className="pt-4 border-t border-[#E9E1D5]">
              <p className="text-xs sm:text-sm text-[#312A25]/70 tracking-wide">
                Caçapava do Sul — RS • Atendimento com hora marcada • Deslocamento mediante consulta
              </p>
            </div>
          </div>

          {/* Hero Image Block - Clean, no floating badges or seals */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-none">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-md bg-[#E9E1D5]">
                <img
                  src={validImage}
                  alt="Helena Martins de Oliveira - Cabeleireira e Maquiadora"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
