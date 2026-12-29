import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'legal') => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0F4C54] text-[#F4F0E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-14 border-b border-white/15">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#inicio"
              className="font-display text-3xl font-semibold tracking-tight text-white inline-block"
            >
              {CLINIC_INFO.name}
            </a>
            <p className="text-[14.5px] leading-[1.7] text-[#E2ECEB]/85 max-w-[38ch]">
              Clínica dentária em Viana do Castelo dedicada à saúde oral, estética do sorriso e
              acompanhamento personalizado.
            </p>
            <p className="text-[13px] text-[#E2ECEB]/75">
              Website oficial:{' '}
              <a
                href={CLINIC_INFO.sourceWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                inovsaude.pt/Odonto
              </a>
            </p>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-sans text-[13px] font-medium tracking-[0.04em] text-white/90">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#E2ECEB]/85">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#marcacao" className="hover:text-white transition-colors">
                  Marcar Consulta
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-sans text-[13px] font-medium tracking-[0.04em] text-white/90">
              Contactos
            </h3>
            <div className="space-y-2 text-[14px] text-[#E2ECEB]/85 leading-[1.6]">
              <p>
                {CLINIC_INFO.addressLine1}
                <br />
                {CLINIC_INFO.addressLine2}, {CLINIC_INFO.country}
              </p>
              <p className="pt-1 tabular-nums">
                <a href={CLINIC_INFO.phonePrimaryHref} className="hover:text-white transition-colors">
                  {CLINIC_INFO.phonePrimary}
                </a>
                <br />
                <a
                  href={CLINIC_INFO.phoneSecondaryHref}
                  className="hover:text-white transition-colors"
                >
                  {CLINIC_INFO.phoneSecondary}
                </a>
              </p>
              <p className="pt-1">
                <a href={CLINIC_INFO.emailHref} className="hover:text-white transition-colors">
                  {CLINIC_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Legal bottom row — zero unconfirmed social links, zero invented corporate IDs */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#E2ECEB]/75">
          <p>
            © {year} {CLINIC_INFO.name} · Viana do Castelo
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Política de privacidade
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('legal')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Informação legal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
