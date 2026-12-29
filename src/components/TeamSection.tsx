import { TEAM_MEMBERS } from '../data/clinicData';
import { Reveal } from './Reveal';

export function TeamSection() {
  return (
    <section
      id="equipa"
      aria-labelledby="equipa-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#F4F0E8]/65 border-b border-[#E4DDD0]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-[13px] tracking-[0.04em] text-[#0F4C54] font-medium mb-3">
              03. Equipa
            </p>
            <h2
              id="equipa-heading"
              className="font-display text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#1A2426]"
            >
              Profissionais dedicadas ao acompanhamento de cada sorriso.
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.68] text-[#526061] max-w-[44ch]">
            Uma equipa próxima e coordenada, unindo competência clínica e atenção cuidada em cada
            etapa da sua visita.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {TEAM_MEMBERS.map((member, idx) => {
            const isLead = idx === 0;
            return (
              <Reveal key={member.id} delayMs={idx * 70} className="h-full">
                <article
                  className={`group h-full flex flex-col bg-[#FCFBFA] border border-[#E4DDD0] rounded-sm p-6 sm:p-8 transition-colors duration-200 hover:border-[#C7BFA9] ${
                    isLead ? 'border-t-2 border-t-[#0F4C54]' : ''
                  }`}
                >
                  {/* Editorial typographic monogram */}
                  <div className="flex items-start justify-between pb-6 mb-6 border-b border-[#E4DDD0]">
                    <div
                      aria-hidden="true"
                      className={`w-16 h-16 sm:w-18 sm:h-18 rounded-sm flex items-center justify-center font-display text-[26px] font-medium tracking-wide border transition-colors duration-200 ${
                        isLead
                          ? 'bg-[#0F4C54] border-[#0F4C54] text-[#FCFBFA]'
                          : 'bg-[#EFEAE0] border-[#DDD5C6] text-[#0F4C54] group-hover:bg-[#E7E0D3]'
                      }`}
                    >
                      {member.initials}
                    </div>
                    <span className="text-[12px] tracking-[0.04em] text-[#526061] tabular-nums pt-1">
                      0{idx + 1} / 0{TEAM_MEMBERS.length}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col justify-between gap-7">
                    <div>
                      <h3 className="font-display text-[26px] sm:text-[28px] font-medium leading-[1.15] text-[#1A2426]">
                        {member.name}
                      </h3>
                      <p className="mt-2 text-[13px] font-medium uppercase tracking-[0.04em] text-[#0F4C54]">
                        {member.role}
                      </p>

                      <div className="mt-6">
                        <p className="text-[11.5px] font-medium uppercase tracking-[0.05em] text-[#6B7778] mb-3">
                          {isLead ? 'Formação' : 'Áreas de atuação'}
                        </p>
                        <ul className="space-y-2.5 text-[14px] leading-[1.62] text-[#3C4A4B]">
                          {member.credentials.map((credential) => (
                            <li key={credential} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-[10px] w-2 h-[1px] bg-[#0F4C54]/70 shrink-0"
                              />
                              <span>{credential}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <p className="pt-5 border-t border-[#E4DDD0]/80 text-[13.5px] leading-[1.65] text-[#526061]">
                      {member.note}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
