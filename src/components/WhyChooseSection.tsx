import { WHY_CHOOSE_US } from '../data/clinicData';
import { Reveal } from './Reveal';

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="porque-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#FCFBFA] border-b border-[#E4DDD0]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <Reveal className="max-w-2xl mb-10 sm:mb-14 lg:mb-16">
          <p className="text-[13px] tracking-[0.04em] text-[#0F4C54] font-medium mb-3">
            04. Porquê escolher-nos?
          </p>
          <h2
            id="porque-heading"
            className="font-display text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#1A2426]"
          >
            Rigor clínico aliado a um ambiente que inspira tranquilidade.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {WHY_CHOOSE_US.map((pillar, idx) => (
            <Reveal
              key={pillar.index}
              delayMs={idx * 60}
              className="pt-6 border-t border-[#D8D0C1] flex flex-col gap-3"
            >
              <span className="text-[13px] font-medium tabular-nums text-[#0F4C54]">
                {pillar.index}.
              </span>
              <h3 className="font-display text-[25px] font-medium leading-[1.2] text-[#1A2426]">
                {pillar.title}
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#526061]">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
