import { type FormEvent, useEffect, useState } from 'react';
import { AlertCircle, Check, Copy, Mail, Phone } from 'lucide-react';
import { CLINIC_INFO, TREATMENT_OPTIONS } from '../data/clinicData';
import { Reveal } from './Reveal';

interface AppointmentSectionProps {
  preselectedTreatment: string;
}

interface FormState {
  nome: string;
  email: string;
  telefone: string;
  tratamento: string;
  mensagem: string;
}

interface FormErrors {
  nome?: string;
  email?: string;
  telefone?: string;
  tratamento?: string;
  mensagem?: string;
}

const MAX_MESSAGE_LENGTH = 800;

export function AppointmentSection({ preselectedTreatment }: AppointmentSectionProps) {
  const [form, setForm] = useState<FormState>({
    nome: '',
    email: '',
    telefone: '',
    tratamento: preselectedTreatment || TREATMENT_OPTIONS[0],
    mensagem: '',
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmittedInvalid, setHasSubmittedInvalid] = useState(false);
  const [preparedRequest, setPreparedRequest] = useState<FormState | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  useEffect(() => {
    if (preselectedTreatment) {
      setForm((prev) => ({ ...prev, tratamento: preselectedTreatment }));
      setPreparedRequest(null);
      setCopyStatus('idle');
    }
  }, [preselectedTreatment]);

  const validateField = (field: keyof FormState, value: string): string | undefined => {
    if (field === 'nome') {
      const trimmed = value.trim();
      if (!trimmed) return 'Indique o seu nome.';
      if (trimmed.length < 2) return 'O nome deve ter pelo menos 2 caracteres.';
    }
    if (field === 'email') {
      const trimmed = value.trim();
      if (!trimmed) return 'Indique o seu endereço de email.';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(trimmed)) {
        return 'Introduza um email válido (ex.: nome@exemplo.pt).';
      }
    }
    if (field === 'telefone') {
      const trimmed = value.trim();
      if (!trimmed) return 'Indique um número de telefone para contacto.';
      const digitsOnly = trimmed.replace(/\D/g, '');
      if (digitsOnly.length < 9 || digitsOnly.length > 15) {
        return 'Introduza um número de telefone válido (entre 9 e 15 dígitos).';
      }
    }
    if (field === 'tratamento' && !value) {
      return 'Selecione o tratamento pretendido.';
    }
    if (field === 'mensagem' && value.length > MAX_MESSAGE_LENGTH) {
      return `A mensagem não deve exceder ${MAX_MESSAGE_LENGTH} caracteres.`;
    }
    return undefined;
  };

  const validateAll = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    (Object.keys(values) as Array<keyof FormState>).forEach((key) => {
      const msg = validateField(key, values[key]);
      if (msg) nextErrors[key] = msg;
    });
    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field] || hasSubmittedInvalid) {
      const msg = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: msg }));
    }
  };

  const handleFieldBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateField(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: msg }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateAll(form);
    setErrors(validationErrors);
    setTouched({ nome: true, email: true, telefone: true, tratamento: true, mensagem: true });

    const errorKeys = Object.keys(validationErrors) as Array<keyof FormState>;
    if (errorKeys.length > 0) {
      setHasSubmittedInvalid(true);
      setPreparedRequest(null);
      const firstInvalidId = `campo-${errorKeys[0]}`;
      window.setTimeout(() => {
        document.getElementById(firstInvalidId)?.focus();
      }, 20);
      return;
    }

    setHasSubmittedInvalid(false);
    // Não simulamos envio para servidor: preparamos o pedido real para envio por email ou cópia
    setPreparedRequest({
      nome: form.nome.trim(),
      email: form.email.trim(),
      telefone: form.telefone.trim(),
      tratamento: form.tratamento,
      mensagem: form.mensagem.trim(),
    });
    setCopyStatus('idle');
  };

  const buildRequestText = (req: FormState) => {
    return [
      `Pedido de marcação — ${CLINIC_INFO.name}`,
      '',
      `Nome: ${req.nome}`,
      `Email: ${req.email}`,
      `Telefone: ${req.telefone}`,
      `Tratamento pretendido: ${req.tratamento}`,
      req.mensagem ? `Mensagem: ${req.mensagem}` : 'Mensagem: (sem observações adicionais)',
    ].join('\n');
  };

  const buildMailtoHref = (req: FormState) => {
    const subject = `Pedido de consulta — ${req.tratamento}`;
    const body = buildRequestText(req);
    return `mailto:${CLINIC_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopy = async () => {
    if (!preparedRequest) return;
    try {
      await navigator.clipboard.writeText(buildRequestText(preparedRequest));
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 3500);
    } catch {
      setCopyStatus('error');
    }
  };

  const handleReset = () => {
    setForm({
      nome: '',
      email: '',
      telefone: '',
      tratamento: TREATMENT_OPTIONS[0],
      mensagem: '',
    });
    setTouched({});
    setErrors({});
    setHasSubmittedInvalid(false);
    setPreparedRequest(null);
    setCopyStatus('idle');
  };

  const activeErrorCount = Object.values(errors).filter(Boolean).length;

  return (
    <section
      id="marcacao"
      aria-labelledby="marcacao-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#F4F0E8]/75 border-b border-[#E4DDD0]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left editorial introduction */}
          <Reveal className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div>
              <p className="text-[13px] tracking-[0.04em] text-[#0F4C54] font-medium mb-3">
                05. Marcação de consultas
              </p>
              <h2
                id="marcacao-heading"
                className="font-display text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#1A2426]"
              >
                Envie o seu pedido de contacto ou avaliação.
              </h2>
            </div>

            <p className="text-[15px] sm:text-[15.5px] leading-[1.72] text-[#526061] max-w-[46ch]">
              Preencha os seus dados e indique o tratamento pretendido. O botão{' '}
              <strong>Enviar Pedido</strong> valida a informação introduzida e prepara a sua
              mensagem para envio direto por email ou cópia — ainda não existe envio automático.
            </p>

            {/* Patient-facing alternative contact summary */}
            <div className="pt-5 border-t border-[#DCD4C5] space-y-3 text-[14px] text-[#526061]">
              <p className="font-medium text-[#1A2426]">Prefere contactar diretamente?</p>
              <div className="flex flex-col gap-2">
                <a
                  href={CLINIC_INFO.phonePrimaryHref}
                  className="inline-flex items-center gap-2.5 tabular-nums text-[#3C4A4B] hover:text-[#0F4C54] transition-colors w-fit"
                >
                  <Phone className="w-4 h-4 text-[#0F4C54] shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.phonePrimary}</span>
                </a>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 text-[#3C4A4B] hover:text-[#0F4C54] transition-colors w-fit"
                >
                  <Mail className="w-4 h-4 text-[#0F4C54] shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.email}</span>
                </a>
              </div>
              <p className="text-[12.5px] leading-[1.55] text-[#526061] pt-1">
                {CLINIC_INFO.hoursNote}
              </p>
            </div>
          </Reveal>

          {/* Right Form Surface */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="bg-white border border-[#E4DDD0] rounded-sm p-5 sm:p-8 lg:p-9">
              {preparedRequest ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="space-y-2 pb-5 border-b border-[#E4DDD0]">
                    <p className="text-[13px] font-medium text-[#0F4C54]">
                      Dados validados · Envio manual necessário
                    </p>
                    <h3 className="font-display text-[26px] sm:text-[28px] font-medium leading-[1.18] text-[#1A2426]">
                      Pedido pronto para enviar para {CLINIC_INFO.email}
                    </h3>
                    <p className="text-[14.5px] leading-[1.68] text-[#526061]">
                      Atenção: o pedido <strong>não foi enviado automaticamente</strong>, pois este
                      formulário ainda não dispõe de envio automático. Utilize uma das opções abaixo
                      para concluir o contacto com a clínica.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-[14px]">
                    <div>
                      <dt className="text-[12px] text-[#526061]">Nome</dt>
                      <dd className="text-[#1A2426] font-medium mt-0.5">{preparedRequest.nome}</dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#526061]">Tratamento pretendido</dt>
                      <dd className="text-[#1A2426] font-medium mt-0.5">
                        {preparedRequest.tratamento}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#526061]">Email</dt>
                      <dd className="text-[#1A2426] mt-0.5 break-all">{preparedRequest.email}</dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#526061]">Telefone</dt>
                      <dd className="text-[#1A2426] tabular-nums mt-0.5">
                        {preparedRequest.telefone}
                      </dd>
                    </div>
                    {preparedRequest.mensagem && (
                      <div className="sm:col-span-2">
                        <dt className="text-[12px] text-[#526061]">Mensagem</dt>
                        <dd className="text-[#3C4A4B] mt-0.5 whitespace-pre-wrap">
                          {preparedRequest.mensagem}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {copyStatus === 'error' && (
                    <p
                      role="alert"
                      className="text-[13px] text-[#8E2A2A] flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        Não foi possível copiar automaticamente. Utilize o botão de email ou
                        selecione o texto manualmente.
                      </span>
                    </p>
                  )}

                  <div className="pt-4 border-t border-[#E4DDD0] flex flex-col sm:flex-row flex-wrap gap-3">
                    <a
                      href={buildMailtoHref(preparedRequest)}
                      className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-[#0F4C54] hover:bg-[#0A373D] transition-colors rounded-sm whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Abrir no cliente de email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-[#1A2426] border border-[#D4CBB9] hover:border-[#0F4C54] hover:text-[#0F4C54] transition-colors rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copyStatus === 'copied' ? (
                        <>
                          <Check className="w-4 h-4 text-[#0F4C54]" aria-hidden="true" />
                          <span>Resumo copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copiar resumo do pedido</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-2 sm:ml-auto">
                      <button
                        type="button"
                        onClick={() => setPreparedRequest(null)}
                        className="min-h-[44px] inline-flex items-center justify-center px-3.5 py-2.5 text-[14px] font-medium text-[#526061] hover:text-[#1A2426] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Editar dados
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="min-h-[44px] inline-flex items-center justify-center px-3.5 py-2.5 text-[14px] font-medium text-[#526061] hover:text-[#1A2426] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Novo pedido
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between gap-4 text-[12.5px] text-[#526061] pb-2 border-b border-[#EEE8DC]">
                    <span>* Campos obrigatórios</span>
                    {preselectedTreatment && form.tratamento === preselectedTreatment && (
                      <span className="text-[#0F4C54] font-medium">
                        Tratamento pré-selecionado
                      </span>
                    )}
                  </div>

                  {hasSubmittedInvalid && activeErrorCount > 0 && (
                    <div
                      role="alert"
                      className="p-3.5 bg-[#FDF4F4] border border-[#E5C7C7] rounded-sm text-[13.5px] text-[#7E2424] flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        Por favor, reveja{' '}
                        {activeErrorCount === 1
                          ? 'o campo assinalado'
                          : `os ${activeErrorCount} campos assinalados`}{' '}
                        antes de preparar o pedido.
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="campo-nome"
                        className="block text-[13px] font-medium text-[#1A2426] mb-1.5"
                      >
                        Nome <span className="text-[#0F4C54]">*</span>
                      </label>
                      <input
                        id="campo-nome"
                        name="nome"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.nome}
                        onChange={(e) => handleFieldChange('nome', e.target.value)}
                        onBlur={() => handleFieldBlur('nome')}
                        placeholder="O seu nome completo"
                        aria-invalid={Boolean(errors.nome)}
                        aria-describedby={errors.nome ? 'erro-nome' : undefined}
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-[15px] bg-[#FCFBFA] border rounded-sm text-[#1A2426] placeholder:text-[#7D8A8B] focus:outline-none transition-colors ${
                          errors.nome
                            ? 'border-[#B84A4A] focus:border-[#8E2A2A]'
                            : 'border-[#D9D1C2] focus:border-[#0F4C54]'
                        }`}
                      />
                      {errors.nome && (
                        <p id="erro-nome" className="mt-1.5 text-[12.5px] text-[#8E2A2A]">
                          {errors.nome}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="campo-telefone"
                        className="block text-[13px] font-medium text-[#1A2426] mb-1.5"
                      >
                        Telefone <span className="text-[#0F4C54]">*</span>
                      </label>
                      <input
                        id="campo-telefone"
                        name="telefone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        required
                        value={form.telefone}
                        onChange={(e) => handleFieldChange('telefone', e.target.value)}
                        onBlur={() => handleFieldBlur('telefone')}
                        placeholder="+351 9XX XXX XXX"
                        aria-invalid={Boolean(errors.telefone)}
                        aria-describedby={errors.telefone ? 'erro-telefone' : undefined}
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-[15px] tabular-nums bg-[#FCFBFA] border rounded-sm text-[#1A2426] placeholder:text-[#7D8A8B] focus:outline-none transition-colors ${
                          errors.telefone
                            ? 'border-[#B84A4A] focus:border-[#8E2A2A]'
                            : 'border-[#D9D1C2] focus:border-[#0F4C54]'
                        }`}
                      />
                      {errors.telefone && (
                        <p id="erro-telefone" className="mt-1.5 text-[12.5px] text-[#8E2A2A]">
                          {errors.telefone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="campo-email"
                        className="block text-[13px] font-medium text-[#1A2426] mb-1.5"
                      >
                        Email <span className="text-[#0F4C54]">*</span>
                      </label>
                      <input
                        id="campo-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        required
                        value={form.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        onBlur={() => handleFieldBlur('email')}
                        placeholder="nome@exemplo.pt"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'erro-email' : undefined}
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-[15px] bg-[#FCFBFA] border rounded-sm text-[#1A2426] placeholder:text-[#7D8A8B] focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-[#B84A4A] focus:border-[#8E2A2A]'
                            : 'border-[#D9D1C2] focus:border-[#0F4C54]'
                        }`}
                      />
                      {errors.email && (
                        <p id="erro-email" className="mt-1.5 text-[12.5px] text-[#8E2A2A]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="campo-tratamento"
                        className="block text-[13px] font-medium text-[#1A2426] mb-1.5"
                      >
                        Tratamento pretendido <span className="text-[#0F4C54]">*</span>
                      </label>
                      <select
                        id="campo-tratamento"
                        name="tratamento"
                        value={form.tratamento}
                        onChange={(e) => handleFieldChange('tratamento', e.target.value)}
                        onBlur={() => handleFieldBlur('tratamento')}
                        aria-invalid={Boolean(errors.tratamento)}
                        aria-describedby={errors.tratamento ? 'erro-tratamento' : undefined}
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-[15px] bg-[#FCFBFA] border rounded-sm text-[#1A2426] focus:outline-none transition-colors ${
                          errors.tratamento
                            ? 'border-[#B84A4A] focus:border-[#8E2A2A]'
                            : 'border-[#D9D1C2] focus:border-[#0F4C54]'
                        }`}
                      >
                        {TREATMENT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.tratamento && (
                        <p id="erro-tratamento" className="mt-1.5 text-[12.5px] text-[#8E2A2A]">
                          {errors.tratamento}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-1.5">
                      <label
                        htmlFor="campo-mensagem"
                        className="block text-[13px] font-medium text-[#1A2426]"
                      >
                        Mensagem
                      </label>
                      <span className="text-[12px] text-[#526061] tabular-nums">
                        {form.mensagem.length}/{MAX_MESSAGE_LENGTH}
                      </span>
                    </div>
                    <textarea
                      id="campo-mensagem"
                      name="mensagem"
                      rows={4}
                      maxLength={MAX_MESSAGE_LENGTH}
                      value={form.mensagem}
                      onChange={(e) => handleFieldChange('mensagem', e.target.value)}
                      onBlur={() => handleFieldBlur('mensagem')}
                      placeholder="Partilhe brevemente a sua dúvida ou preferência de horário."
                      aria-invalid={Boolean(errors.mensagem)}
                      aria-describedby={errors.mensagem ? 'erro-mensagem' : undefined}
                      className={`w-full px-3.5 py-2.5 text-[15px] bg-[#FCFBFA] border rounded-sm text-[#1A2426] placeholder:text-[#7D8A8B] focus:outline-none transition-colors resize-y ${
                        errors.mensagem
                          ? 'border-[#B84A4A] focus:border-[#8E2A2A]'
                          : 'border-[#D9D1C2] focus:border-[#0F4C54]'
                      }`}
                    />
                    {errors.mensagem && (
                      <p id="erro-mensagem" className="mt-1.5 text-[12.5px] text-[#8E2A2A]">
                        {errors.mensagem}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3.5 text-[14px] font-medium text-white bg-[#0F4C54] hover:bg-[#0A373D] transition-colors rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Enviar Pedido
                    </button>

                    <p className="text-[12.5px] text-[#526061] leading-[1.5]">
                      Sem envio automático · prepara o pedido para enviar para{' '}
                      <span className="text-[#1A2426]">{CLINIC_INFO.email}</span>.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
