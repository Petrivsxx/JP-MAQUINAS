import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ChevronDown, MapPin, Phone } from 'lucide-react';
import { BUSINESS, EQUIPMENT_OPTIONS } from '../data/business';
import {
  buildFormWhatsAppMessage,
  buildServiceInquiryMessage,
  buildWhatsAppUrl,
  formatPhoneInput,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/whatsapp';

const VIEWPORT = { once: true, amount: 0.15 } as const;
const EASE = [0.16, 1, 0.3, 1] as const;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  phone: '',
  equipment: '',
  problem: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const directWhatsAppUrl = buildWhatsAppUrl(
    BUSINESS.phoneRaw,
    buildServiceInquiryMessage()
  );

  const handleFieldChange = (field: keyof ContactFormValues, rawValue: string) => {
    const nextValue = field === 'phone' ? formatPhoneInput(rawValue) : rawValue;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setSubmittedUrl(null);
      return;
    }

    const message = buildFormWhatsAppMessage(values);
    const url = buildWhatsAppUrl(BUSINESS.phoneRaw, message);
    setErrors({});
    setSubmittedUrl(url);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedUrl(null);
  };

  return (
    <section
      id="contato"
      className="scroll-mt-[72px] border-t border-[hsl(var(--border)/0.75)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Direct Contact Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <div>
            <p className="text-sm font-medium text-[hsl(var(--primary))]">Contato</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[hsl(var(--foreground))]">
              Fale direto com a bancada.
            </h2>
            <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-[hsl(var(--foreground-muted))]">
              Envie os detalhes do aparelho pelo formulário ou inicie uma conversa
              imediata no WhatsApp.
            </p>

            <div className="mt-10 space-y-6 border-t border-[hsl(var(--border))] pt-8">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-[hsl(var(--primary))]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[hsl(var(--foreground-subtle))]">
                    Endereço
                  </p>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm leading-relaxed text-[hsl(var(--foreground))] transition-colors hover:text-[hsl(var(--primary))] sm:text-[15px]"
                  >
                    {BUSINESS.address}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-1 h-5 w-5 shrink-0 text-[hsl(var(--secondary))]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[hsl(var(--foreground-subtle))]">
                    WhatsApp e telefone
                  </p>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech mt-1 block text-base font-medium text-[hsl(var(--foreground))] transition-colors hover:text-[hsl(var(--secondary))]"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[hsl(var(--secondary))] px-6 py-3 text-sm font-semibold text-[hsl(var(--secondary-foreground))] transition-all duration-200 hover:bg-[hsl(var(--secondary-hover))] active:scale-[0.98] sm:w-auto"
            >
              Conversar no WhatsApp
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Validated Lead Capture Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          className="lg:col-span-7"
        >
          <div className="glass-panel rounded-[var(--surface-radius-xl)] p-6 sm:p-10">
            {submittedUrl ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-start gap-5 py-4"
              >
                <CheckCircle2
                  className="h-10 w-10 text-[hsl(var(--secondary))]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[hsl(var(--foreground))]">
                    Mensagem pronta para envio.
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-[hsl(var(--foreground-muted))]">
                    Seus dados foram validados. Clique abaixo para abrir a conversa
                    com o resumo preenchido no WhatsApp da {BUSINESS.brandShort}.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[hsl(var(--secondary))] px-6 py-3 text-sm font-semibold text-[hsl(var(--secondary-foreground))] transition-colors hover:bg-[hsl(var(--secondary-hover))]"
                  >
                    Abrir WhatsApp com pedido
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[48px] items-center rounded-lg border border-[hsl(var(--border-strong))] px-5 py-3 text-sm font-medium text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--surface-elevated))]"
                  >
                    Novo envio
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[hsl(var(--foreground))]"
                    >
                      Nome completo
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Ex.: Carlos Oliveira"
                      className="mt-2 h-12 w-full rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--background)/0.75)] px-4 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--foreground-subtle))] transition-colors focus:border-[hsl(var(--primary))] focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[hsl(var(--danger))]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[hsl(var(--foreground))]"
                    >
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      placeholder="(43) 99999-9999"
                      className="font-mono-tech mt-2 h-12 w-full rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--background)/0.75)] px-4 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--foreground-subtle))] transition-colors focus:border-[hsl(var(--primary))] focus:outline-none"
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[hsl(var(--danger))]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-equipment"
                    className="block text-sm font-medium text-[hsl(var(--foreground))]"
                  >
                    Tipo de equipamento
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="contact-equipment"
                      name="equipment"
                      required
                      value={values.equipment}
                      onChange={(e) => handleFieldChange('equipment', e.target.value)}
                      aria-invalid={Boolean(errors.equipment)}
                      aria-describedby={
                        errors.equipment ? 'contact-equipment-error' : undefined
                      }
                      className="h-12 w-full appearance-none rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--background))] px-4 pr-11 text-sm text-[hsl(var(--foreground))] transition-colors focus:border-[hsl(var(--primary))] focus:outline-none"
                    >
                      <option value="">Selecione o modelo</option>
                      {EQUIPMENT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--foreground-muted))]"
                    />
                  </div>
                  {errors.equipment && (
                    <p
                      id="contact-equipment-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[hsl(var(--danger))]"
                    >
                      {errors.equipment}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-problem"
                    className="block text-sm font-medium text-[hsl(var(--foreground))]"
                  >
                    Problema observado
                  </label>
                  <textarea
                    id="contact-problem"
                    name="problem"
                    rows={4}
                    required
                    value={values.problem}
                    onChange={(e) => handleFieldChange('problem', e.target.value)}
                    aria-invalid={Boolean(errors.problem)}
                    aria-describedby={
                      errors.problem ? 'contact-problem-error' : undefined
                    }
                    placeholder="Ex.: Não está centrifugando, faz barulho alto ou exibe erro no painel."
                    className="mt-2 w-full resize-none rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--background)/0.75)] p-4 text-sm leading-relaxed text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--foreground-subtle))] transition-colors focus:border-[hsl(var(--primary))] focus:outline-none"
                  />
                  {errors.problem && (
                    <p
                      id="contact-problem-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[hsl(var(--danger))]"
                    >
                      {errors.problem}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[hsl(var(--primary))] px-6 py-3 text-sm font-semibold text-[hsl(var(--primary-foreground))] transition-all duration-200 hover:bg-[hsl(var(--primary-hover))] active:scale-[0.98] sm:w-auto"
                  >
                    Preparar envio no WhatsApp
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
