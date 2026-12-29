import { CLINIC_INFO } from '../data/clinicData';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#F4F0E8]/65 border-b border-[#E4DDD0]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Section heading column */}
          <Reveal className="lg:col-span-5">
            <p className="text-[13px] tracking-[0.04em] text-[#0F4C54] font-medium mb-3">
              01. Sobre a clínica
            </p>
            <h2
              id="sobre-heading"
              className="font-display text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#1A2426]"
            >
              Uma prática dentária próxima, serena e dedicada a cada pessoa.
            </h2>
          </Reveal>

          {/* Editorial prose column */}
          <Reveal delayMs={80} className="lg:col-span-7 space-y-6">
            <p className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[#354243] max-w-[64ch]">
              Localizada em Viana do Castelo, a <strong>INOVSaúde</strong> dedica-se à medicina
              dentária com foco no atendimento personalizado e no acompanhamento contínuo da saúde
              oral. Cada plano de cuidado nasce de uma escuta atenta, explicando de forma clara as
              opções clínicas disponíveis para cada necessidade.
            </p>
            <p className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[#526061] max-w-[64ch]">
              A equipa reúne formação e percurso profissional desenvolvido no Brasil e em Portugal,
              garantindo um acompanhamento próximo e integrado. A INOVSaúde é igualmente aderente ao
              programa <strong>Cheque-Dentista</strong>, apoiando o acesso a cuidados de saúde oral
              na região.
            </p>

            {/* Hairline summary facts — strictly verifiable, zero invented metrics */}
            <div className="pt-8 mt-8 border-t border-[#DCD4C5] grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <p className="font-display text-2xl text-[#0F4C54] leading-snug">
                  Atenção individual
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#526061]">
                  Avaliação cuidada e orientação clara antes de cada tratamento.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#0F4C54] leading-snug">
                  Formação PT · BR
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#526061]">
                  Experiência clínica complementar construída em Portugal e no Brasil.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#0F4C54] leading-snug">
                  Cheque-Dentista
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#526061]">
                  Entidade aderente ao programa nacional de saúde oral.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={CLINIC_INFO.sourceWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[13px] font-medium text-[#0F4C54] hover:text-[#0A373D] nav-link-underline transition-colors"
              >
                Website oficial: inovsaude.pt/Odonto
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
