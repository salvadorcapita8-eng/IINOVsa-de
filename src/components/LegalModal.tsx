import { useEffect } from 'react';
import { X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface LegalModalProps {
  type: 'privacy' | 'legal' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Política de Privacidade' : 'Informação Legal';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#1A2426]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#FCFBFA] border border-[#E4DDD0] rounded-sm p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E4DDD0]">
          <h2 id="legal-modal-title" className="font-display text-3xl font-medium text-[#1A2426]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="w-9 h-9 inline-flex items-center justify-center text-[#526061] hover:text-[#1A2426] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="pt-6 space-y-4 text-[14.5px] leading-[1.72] text-[#3C4A4B]">
          {isPrivacy ? (
            <>
              <p>
                A <strong>{CLINIC_INFO.name}</strong> respeita a privacidade dos visitantes deste
                website. Atualmente, não existe base de dados nem transmissão automática de
                formulários para servidores externos.
              </p>
              <p>
                Os dados preenchidos no formulário de marcação permanecem exclusivamente no
                navegador do utilizador e são apenas utilizados caso o próprio visitante opte por
                abrir o seu cliente de email ou copiar o resumo para contactar a clínica.
              </p>
              <p>
                A versão definitiva da política de privacidade, incluindo os dados da entidade
                titular, finalidades de tratamento, prazos de conservação e contacto para exercício
                de direitos ao abrigo do RGPD, deve ser disponibilizada pela clínica antes da
                entrada em produção.
              </p>
              <p>
                Contacto da clínica:{' '}
                <a
                  href={CLINIC_INFO.emailHref}
                  className="text-[#0F4C54] underline underline-offset-4"
                >
                  {CLINIC_INFO.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Entidade:</strong> {CLINIC_INFO.name} ({CLINIC_INFO.sourceWebsite}).
              </p>
              <p>
                <strong>Morada:</strong> {CLINIC_INFO.fullAddress}.
              </p>
              <p>
                <strong>Contactos:</strong>{' '}
                <span className="tabular-nums">{CLINIC_INFO.phonePrimary}</span> ·{' '}
                <span className="tabular-nums">{CLINIC_INFO.phoneSecondary}</span> ·{' '}
                {CLINIC_INFO.email}.
              </p>
              <p>
                Os elementos societários e regulatórios obrigatórios (designação legal, NIF,
                registo na Entidade Reguladora da Saúde e números de cédula profissional) devem ser
                fornecidos e confirmados pela clínica antes da publicação definitiva.
              </p>
              <p className="text-[13.5px] text-[#526061]">
                A informação clínica presente neste website tem caráter exclusivamente informativo e
                não substitui a avaliação presencial por um médico dentista.
              </p>
            </>
          )}
        </div>

        <div className="pt-7 mt-7 border-t border-[#E4DDD0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-[13.5px] font-medium text-white bg-[#0F4C54] hover:bg-[#0A373D] transition-colors rounded-sm cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
