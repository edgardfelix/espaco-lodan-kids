import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuoteMessage,
  buildQuoteWhatsAppUrl,
  formatDateBr,
} from './quote.ts';

const full = {
  name: 'Maria Silva',
  partyType: 'Aniversário infantil',
  date: '2027-03-15',
  guests: '80',
  message: 'Quero conhecer o espaço antes de fechar.',
};

test('formata a data em dd/mm/aaaa', () => {
  assert.equal(formatDateBr('2027-03-15'), '15/03/2027');
  assert.equal(formatDateBr(''), '');
});

test('mensagem completa leva todos os campos do orçamento', () => {
  const msg = buildQuoteMessage(full);
  assert.match(msg, /Nome: Maria Silva/);
  assert.match(msg, /Tipo de festa: Aniversário infantil/);
  assert.match(msg, /Data desejada: 15\/03\/2027/);
  assert.match(msg, /Número de convidados: 80/);
  assert.match(msg, /Mensagem: Quero conhecer o espaço/);
});

test('campos vazios não aparecem na mensagem', () => {
  const msg = buildQuoteMessage({
    name: '  João  ',
    partyType: '',
    date: '',
    guests: '',
    message: '',
  });
  assert.match(msg, /Nome: João/);
  assert.doesNotMatch(msg, /Tipo de festa:/);
  assert.doesNotMatch(msg, /Data desejada:/);
  assert.doesNotMatch(msg, /convidados:/);
});

test('URL do WhatsApp usa o número do Lodan Kids e codifica o texto', () => {
  const url = buildQuoteWhatsAppUrl(full);
  assert.ok(url.startsWith('https://wa.me/5511939053135?text='));
  assert.equal(decodeURIComponent(url.split('text=')[1]), buildQuoteMessage(full));
});
