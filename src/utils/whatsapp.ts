export interface ContactFormValues {
  name: string;
  phone: string;
  equipment: string;
  problem: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

/**
 * Keeps only numeric digits and prefixes Brazilian country code (55) when absent.
 */
export function sanitizeBrazilianPhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('55') && digits.length >= 12) {
    return digits;
  }
  return `55${digits}`;
}

/**
 * Formats a Brazilian phone number cleanly as the user types.
 */
export function formatPhoneInput(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

/**
 * Builds a pre-filled WhatsApp URL opening directly to the business chat.
 */
export function buildWhatsAppUrl(phoneRaw: string, message: string): string {
  const sanitized = sanitizeBrazilianPhone(phoneRaw);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${sanitized}?text=${encoded}`;
}

export function buildServiceInquiryMessage(serviceTitle?: string): string {
  if (!serviceTitle) {
    return 'Olá! Gostaria de solicitar um orçamento para assistência técnica na minha máquina de lavar / lava e seca.';
  }
  return `Olá! Gostaria de conversar sobre o serviço "${serviceTitle}" para minha máquina de lavar / lava e seca.`;
}

export function buildFormWhatsAppMessage(values: ContactFormValues): string {
  return [
    'Olá! Enviei um pedido pelo site da JP Máquinas:',
    `Nome: ${values.name.trim()}`,
    `Telefone: ${values.phone.trim()}`,
    `Equipamento: ${values.equipment.trim()}`,
    `Problema: ${values.problem.trim()}`,
  ].join('\n');
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo.';
  }

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.phone = 'Informe um WhatsApp ou telefone válido com DDD.';
  }

  if (!values.equipment.trim()) {
    errors.equipment = 'Selecione o tipo de equipamento.';
  }

  if (values.problem.trim().length < 8) {
    errors.problem = 'Descreva brevemente o defeito observado.';
  }

  return errors;
}
