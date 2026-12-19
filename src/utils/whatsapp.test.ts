import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeBrazilianPhone,
  formatPhoneInput,
  buildWhatsAppUrl,
  buildServiceInquiryMessage,
  buildFormWhatsAppMessage,
  validateContactForm,
} from './whatsapp';

test('sanitizeBrazilianPhone adds 55 prefix and strips formatting', () => {
  assert.equal(sanitizeBrazilianPhone('(43) 99838-8090'), '5543998388090');
  assert.equal(sanitizeBrazilianPhone('+55 43 99838-8090'), '5543998388090');
  assert.equal(sanitizeBrazilianPhone(''), '');
});

test('formatPhoneInput formats mobile and landline Brazilian numbers', () => {
  assert.equal(formatPhoneInput('43998388090'), '(43) 99838-8090');
  assert.equal(formatPhoneInput('4333221100'), '(43) 3322-1100');
  assert.equal(formatPhoneInput('43'), '43');
});

test('buildWhatsAppUrl generates properly encoded wa.me URL', () => {
  const url = buildWhatsAppUrl('(43) 99838-8090', 'Olá, preciso de orçamento!');
  assert.equal(
    url,
    'https://wa.me/5543998388090?text=Ol%C3%A1%2C%20preciso%20de%20or%C3%A7amento!'
  );
});

test('buildServiceInquiryMessage handles general and service-specific copy', () => {
  assert.match(buildServiceInquiryMessage(), /orçamento/i);
  assert.match(
    buildServiceInquiryMessage('Reparo de placa inverter'),
    /Reparo de placa inverter/
  );
});

test('buildFormWhatsAppMessage includes all submitted fields', () => {
  const msg = buildFormWhatsAppMessage({
    name: 'Carlos Silva',
    phone: '(43) 99838-8090',
    equipment: 'Lava e Seca',
    problem: 'Não está drenando água na centrifugação.',
  });
  assert.match(msg, /Carlos Silva/);
  assert.match(msg, /Lava e Seca/);
  assert.match(msg, /drenando água/);
});

test('validateContactForm rejects empty or invalid submissions', () => {
  const errors = validateContactForm({
    name: 'A',
    phone: '123',
    equipment: '',
    problem: 'Curto',
  });
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.equipment);
  assert.ok(errors.problem);
});

test('validateContactForm accepts valid Brazilian contact payload', () => {
  const errors = validateContactForm({
    name: 'Mariana Costa',
    phone: '(43) 99838-8090',
    equipment: 'Lava e Seca',
    problem: 'A máquina faz barulho alto na hora de centrifugar.',
  });
  assert.deepEqual(errors, {});
});
