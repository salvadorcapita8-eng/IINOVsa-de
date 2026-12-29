import { ArrowUpRight } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import { HarmonizacaoArtwork } from './HarmonizacaoArtwork';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';

interface TreatmentsSectionProps {
  onRequestInfo: (treatmentTitle: string) => void;
}

export function TreatmentsSection({ onRequestInfo }: TreatmentsSectionProps) {
  return (
    <section
      id="tratamentos"
      aria-labelledby="tratamentos-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#FCFBFA] border-b border-[#E4DDD0]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-[13px] tracking-[0.04em] text-[#0F4C54] font-medium mb-3">
              02. Tratamentos
            </p>
            <h2
              id="tratamentos-heading"
              className="font-display text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#1A2426]"
            >
              Especialidades orientadas para saúde, função e naturalidade.
            </h2>
          </div>
          <p className="text-[14.5px] sm:text-[15px] leading-[1.68] text-[#526061] max-w-[42ch]">
            Cada tratamento é ajustado à avaliação individual, privilegiando o conforto e a clareza
            em todas as etapas.
          </p>
        </Reveal>

        {/* Single column on smartphones (<768px), 2 columns on tablets, 3 on wide desktops */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-7 md:gap-x-7 md:gap-y-9">
          {TREATMENTS.map((treatment, idx) => (
            <Reveal key={treatment.id} delayMs={Math.min(idx * 45, 180)} className="h-full">
              <article className="group h-full flex flex-col bg-white border border-[#E4DDD0] rounded-sm overflow-hidden transition-colors duration-200 hover:border-[#C7BFA9]">
                <figure className="flex flex-col">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F0E8] border-b border-[#E4DDD0]/70">
                    {treatment.featuredArtwork ? (
                      <HarmonizacaoArtwork />
                    ) : (
                      <ImageWithFallback
                        src={treatment.image ?? ''}
                        alt={treatment.imageAlt ?? treatment.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <figcaption className="px-5 sm:px-6 pt-3 text-[11.5px] text-[#526061]">
                    {treatment.featuredArtwork
                      ? 'Ilustração editorial'
                      : 'Fotografia ilustrativa'}
                  </figcaption>
                </figure>

                <div className="px-5 pb-5 pt-3 sm:px-6 sm:pb-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <p className="text-[12px] tracking-[0.03em] text-[#526061] flex items-center gap-2 mb-2">
                      <span className="tabular-nums text-[#0F4C54] font-medium">
                        {treatment.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{treatment.category}</span>
                    </p>

                    <h3 className="font-display text-[25px] sm:text-[26px] font-medium leading-[1.18] text-[#1A2426]">
                      {treatment.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#526061]">
                      {treatment.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EEE8DC] flex flex-col gap-3.5">
                    <p className="text-[12.5px] text-[#526061] leading-[1.5]">
                      {treatment.focusPoints.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => onRequestInfo(treatment.title)}
                      className="self-start min-h-[40px] inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0F4C54] hover:text-[#0A373D] transition-colors nav-link-underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Pedir informações</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
