import { MapPin, Calendar, Clock, ExternalLink } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export default function LocationHours() {
  return (
    <section id="localizacao" className="py-20 lg:py-24 bg-[#FFFFFF]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89A5E] block mb-2">
            Atendimento
          </span>
          <h2 className="font-serif text-3xl sm:text-[2.5rem] font-medium text-[#312A25] tracking-[-0.01em] leading-tight">
            Localização e Horários
          </h2>
        </div>

        <div className="bg-[#F8F5EF] rounded-2xl p-8 sm:p-10 border border-[#E9E1D5] grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Location Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#FFFFFF] rounded-full border border-[#E9E1D5] shrink-0 text-[#B89A5E]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans text-base font-medium text-[#312A25]">
                  Atendimento Presencial
                </h3>
                <p className="text-sm font-medium text-[#312A25] mt-1">
                  {SITE_INFO.address.street} — Caçapava do Sul, RS
                </p>
                <p className="text-sm text-[#312A25]/75 mt-1">
                  Atendimento mediante agendamento prévio.
                </p>
              </div>
            </div>
          </div>

          {/* Working Hours Info */}
          <div className="space-y-6 pt-6 md:pt-0 border-t md:border-t-0 md:border-l border-[#E9E1D5] md:pl-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#FFFFFF] rounded-full border border-[#E9E1D5] shrink-0 text-[#B89A5E]">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans text-base font-medium text-[#312A25]">
                  Atendimento
                </h3>
                <p className="text-sm text-[#312A25]/80 mt-1">
                  Segunda a sábado, em horário comercial, mediante agendamento.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#FFFFFF] rounded-full border border-[#E9E1D5] shrink-0 text-[#B89A5E]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans text-base font-medium text-[#312A25]">
                  Domingos
                </h3>
                <p className="text-sm text-[#312A25]/80 mt-1">
                  Sem atendimento.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Full-Width Interactive Map */}
        <div className="mt-6 rounded-2xl overflow-hidden border border-[#E9E1D5] bg-[#F8F5EF]">
          <iframe
            src={SITE_INFO.address.mapsEmbedUrl}
            title={`Mapa de localização — ${SITE_INFO.address.fullAddress}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="w-full min-h-[320px] sm:min-h-[340px] h-[320px] sm:h-[340px] block border-0"
          />
        </div>

        {/* Direct Google Maps Action */}
        <div className="mt-6 flex justify-center">
          <a
            href={SITE_INFO.address.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-[#312A25]/20 hover:border-[#B89A5E] text-[#312A25] hover:text-[#B89A5E] text-sm font-medium px-6 py-3 rounded-full transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A5E] focus-visible:ring-offset-2"
          >
            <MapPin className="w-4 h-4 text-[#B89A5E] shrink-0" />
            <span>Abrir no Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70 shrink-0" />
          </a>
        </div>

      </div>
    </section>
  );
}

