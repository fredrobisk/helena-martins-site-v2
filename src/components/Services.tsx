import { SERVICE_GROUPS, SITE_INFO } from '../data/siteData';
import { Check, Compass, Sparkles, Clock, MessageCircle, ArrowRight } from 'lucide-react';

export default function Services() {
  const getHighlightIcon = (id: string) => {
    switch (id) {
      case 'cabelo':
        return <Compass className="w-4 h-4 text-[#B89A5E]" />;
      case 'maquiagem':
        return <Sparkles className="w-4 h-4 text-[#B89A5E]" />;
      case 'penteados-ocasioes':
        return <Clock className="w-4 h-4 text-[#B89A5E]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#B89A5E]" />;
    }
  };
  return (
    <section id="servicos" className="py-20 lg:py-28 bg-[#F8F5EF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89A5E] block mb-2">
            Especialidades
          </span>
          <h2 className="font-serif text-3xl sm:text-[2.5rem] font-medium text-[#312A25] tracking-[-0.01em] leading-tight">
            Serviços &amp; Especialidades
          </h2>
        </div>

        {/* 3 Cohesive Editorial Video Cards */}
        <div className="space-y-5 sm:space-y-6">
          {SERVICE_GROUPS.map((group, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={group.id}
                className={`flex flex-col ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-8 md:gap-12 bg-[#FFFFFF] rounded-2xl p-5 sm:p-7 lg:p-8 shadow-xs border border-[#E9E1D5]`}
              >
                {/* Vertical 9:16 Silent Looping Video */}
                <div className="w-full max-w-[260px] sm:max-w-[270px] mx-auto shrink-0 aspect-[9/16]">
                  <video
                    src={group.videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    controls={false}
                    disablePictureInPicture
                    aria-label={group.altText}
                    className="w-full h-full object-cover object-center rounded-[24px] shadow-md border border-black/5 bg-[#E9E1D5] block"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 w-full flex flex-col justify-center space-y-5">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89A5E] block mb-2">
                      {group.eyebrow}
                    </span>
                    <h3 className="font-serif text-3xl md:text-[2.4rem] font-semibold text-[#2C221E] tracking-[-0.01em] leading-tight">
                      {group.title}
                    </h3>
                    <div
                      className="w-10 h-[1.5px] bg-[#B89A5E] mt-3"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-base text-[#312A25]/80 leading-relaxed">
                    {group.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E9E1D5]">
                    {group.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-[#312A25]">
                        <span className="w-4 h-4 rounded-full bg-[#F8F5EF] text-[#B89A5E] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Subtle Human Service Highlight Mini-Card */}
                  <div className="bg-[#FAF7F2] border border-[#E9E1D5] rounded-xl p-4 flex items-start gap-3.5">
                    <div className="p-2 rounded-full bg-[#FFFFFF] border border-[#E9E1D5] shrink-0 mt-0.5">
                      {getHighlightIcon(group.id)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#2C221E]">
                        {group.highlightTitle}
                      </p>
                      <p className="text-xs sm:text-sm text-[#312A25]/75 leading-relaxed mt-0.5">
                        {group.highlightText}
                      </p>
                    </div>
                  </div>

                  {/* Service-Specific WhatsApp CTA */}
                  <div className="pt-1">
                    <a
                      href={`https://wa.me/${SITE_INFO.phoneRaw}?text=${encodeURIComponent(group.whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 border border-[#B89A5E] text-[#312A25] hover:bg-[#B89A5E] hover:text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A5E] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="w-4 h-4 text-[#B89A5E] group-hover:text-white transition-colors shrink-0" />
                      <span>{group.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

