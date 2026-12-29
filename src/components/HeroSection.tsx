import { ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { ImageWithFallback } from './ImageWithFallback';

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-30 lg:pb-20 bg-[#FCFBFA] border-b border-[#E4DDD0]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6">
            <div className="space-y-5 sm:space-y-6 lg:space-y-7">
              <p className="text-[13px] tracking-[0.03em] text-[#526061] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>Viana do Castelo</span>
                <span aria-hidden="true" className="text-[#0F4C54]/50">
                  ·
                </span>
                <span>Medicina Dentária</span>
                <span aria-hidden="true" className="text-[#0F4C54]/50">
                  ·
                </span>
                <span>Cheque-Dentista</span>
              </p>

              <h1
                id="hero-heading"
                className="font-display text-[clamp(2.35rem,4.2vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#1A2426]"
              >
                O seu sorriso merece um cuidado especial.
              </h1>

              <p className="text-[15.5px] sm:text-[16px] leading-[1.7] text-[#526061] max-w-[44ch]">
                Cuidamos da sua saúde oral com dedicação, experiência e atenção personalizada.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href="#tratamentos"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3.5 text-[14px] font-medium text-white bg-[#0F4C54] hover:bg-[#0A373D] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0"
                >
                  <span>Conheça os nossos tratamentos</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#contactos"
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-3.5 text-[14px] font-medium text-[#1A2426] border border-[#D4CBB9] hover:border-[#0F4C54] hover:text-[#0F4C54] bg-transparent transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0"
                >
                  Entre em contacto
                </a>
              </div>
            </div>

            {/* Quiet grounded clinic reference strip */}
            <div className="pt-8 lg:pt-12 mt-8 lg:mt-0 border-t border-[#E4DDD0] grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px] text-[#526061]">
              <div>
                <p className="text-[#1A2426] font-medium">Localização</p>
                <p className="mt-0.5">{CLINIC_INFO.addressLine1}</p>
                <p>{CLINIC_INFO.addressLine2}</p>
              </div>
              <div>
                <p className="text-[#1A2426] font-medium">Contacto direto</p>
                <a
                  href={CLINIC_INFO.phonePrimaryHref}
                  className="mt-0.5 block tabular-nums hover:text-[#0F4C54] transition-colors"
                >
                  {CLINIC_INFO.phonePrimary}
                </a>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="block hover:text-[#0F4C54] transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Dominant Realistic Dental Clinic Media */}
          <figure className="lg:col-span-7 flex flex-col">
            <div className="relative h-[260px] sm:h-[380px] lg:h-full lg:min-h-[520px] w-full overflow-hidden rounded-sm bg-[#F4F0E8] border border-[#E4DDD0]/70">
              <ImageWithFallback
                src={CLINIC_INFO.heroImage}
                alt={CLINIC_INFO.heroImageAlt}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-2.5 text-[12px] text-[#526061] text-right">
              Imagem meramente ilustrativa · não corresponde a fotografia real das instalações da
              INOVSaúde
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
