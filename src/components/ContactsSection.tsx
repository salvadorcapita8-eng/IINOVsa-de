import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Reveal } from './Reveal';

export function ContactsSection() {
  const [addressCopied, setAddressCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.fullAddress);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2500);
    } catch {
      setAddressCopied(false);
    }
  };

  return (
    <section
      id="contactos"
      aria-labelledby="contactos-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#FCFBFA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-[13px] tracking-[0.04em] text-[#0F4C54] font-medium mb-3">
              06. Contactos
            </p>
            <h2
              id="contactos-heading"
              className="font-display text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#1A2426]"
            >
              Estamos em Viana do Castelo, prontos para o receber.
            </h2>
          </div>

          <p className="text-[14px] text-[#526061] max-w-[44ch] leading-[1.6]">
            {CLINIC_INFO.hoursNote}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-9 md:gap-7">
          {/* Telefones */}
          <Reveal className="border-t border-[#D8D0C1] pt-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[12.5px] tracking-[0.03em] text-[#526061] mb-3">Telefone</p>
              <a
                href={CLINIC_INFO.phonePrimaryHref}
                aria-label={`Ligar para o telefone principal ${CLINIC_INFO.phonePrimary}`}
                className="block font-display text-[28px] leading-[1.2] text-[#1A2426] hover:text-[#0F4C54] transition-colors tabular-nums"
              >
                {CLINIC_INFO.phonePrimary}
              </a>
              <p className="mt-3 text-[12.5px] text-[#526061]">Telefone alternativo</p>
              <a
                href={CLINIC_INFO.phoneSecondaryHref}
                aria-label={`Ligar para o telefone alternativo ${CLINIC_INFO.phoneSecondary}`}
                className="block text-[17px] font-medium text-[#3C4A4B] hover:text-[#0F4C54] transition-colors tabular-nums mt-0.5"
              >
                {CLINIC_INFO.phoneSecondary}
              </a>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <a
                href={CLINIC_INFO.phonePrimaryHref}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-medium text-white bg-[#0F4C54] hover:bg-[#0A373D] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ligar (fixo)</span>
              </a>
              <a
                href={CLINIC_INFO.phoneSecondaryHref}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-medium text-[#1A2426] border border-[#D4CBB9] hover:border-[#0F4C54] hover:text-[#0F4C54] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ligar (móvel)</span>
              </a>
            </div>
          </Reveal>

          {/* Email */}
          <Reveal
            delayMs={60}
            className="border-t border-[#D8D0C1] pt-6 flex flex-col justify-between gap-6"
          >
            <div>
              <p className="text-[12.5px] tracking-[0.03em] text-[#526061] mb-3">Email</p>
              <a
                href={CLINIC_INFO.emailHref}
                aria-label={`Enviar email para ${CLINIC_INFO.email}`}
                className="block font-display text-[28px] leading-[1.2] text-[#1A2426] hover:text-[#0F4C54] transition-colors break-all"
              >
                {CLINIC_INFO.email}
              </a>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#526061]">
                Para informações sobre consultas, tratamentos ou disponibilidade da clínica.
              </p>
            </div>

            <div>
              <a
                href={CLINIC_INFO.emailHref}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-medium text-[#1A2426] border border-[#D4CBB9] hover:border-[#0F4C54] hover:text-[#0F4C54] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Enviar email</span>
              </a>
            </div>
          </Reveal>

          {/* Morada */}
          <Reveal
            delayMs={120}
            className="border-t border-[#D8D0C1] pt-6 flex flex-col justify-between gap-6"
          >
            <div>
              <p className="text-[12.5px] tracking-[0.03em] text-[#526061] mb-3">Morada</p>
              <address className="not-italic font-display text-[25px] leading-[1.25] text-[#1A2426]">
                {CLINIC_INFO.addressLine1}
                <br />
                {CLINIC_INFO.addressLine2}
                <br />
                {CLINIC_INFO.country}
              </address>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir localização da clínica no Google Maps"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-medium text-[#1A2426] border border-[#D4CBB9] hover:border-[#0F4C54] hover:text-[#0F4C54] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Abrir no Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                aria-label="Copiar morada completa"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-medium text-[#526061] hover:text-[#0F4C54] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {addressCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0F4C54]" aria-hidden="true" />
                    <span className="text-[#0F4C54]">Copiada</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiar morada</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
