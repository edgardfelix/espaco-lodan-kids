export const WHATSAPP_NUMBER = '5511939053135';

export interface QuoteRequest {
  name: string;
  partyType: string;
  date: string;
  guests: string;
  message: string;
}

export const PARTY_TYPES = [
  'Aniversário infantil',
  'Festa de 15 anos',
  'Casamento',
  'Evento corporativo',
  'Confraternização',
] as const;

/** Converte yyyy-mm-dd para dd/mm/aaaa sem depender de fuso. */
export function formatDateBr(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate.trim();
  const [, year, month, day] = match;
  return `${day}/${month}/${year}`;
}

export function buildQuoteMessage(request: QuoteRequest): string {
  const lines: string[] = ['Olá! Quero pedir um orçamento no Espaço Lodan Kids.'];
  const name = request.name.trim();
  const partyType = request.partyType.trim();
  const date = request.date.trim();
  const guests = request.guests.trim();
  const message = request.message.trim();

  if (name) lines.push(`Nome: ${name}`);
  if (partyType) lines.push(`Tipo de festa: ${partyType}`);
  if (date) lines.push(`Data desejada: ${formatDateBr(date)}`);
  if (guests) lines.push(`Número de convidados: ${guests}`);
  if (message) lines.push(`Mensagem: ${message}`);
  lines.push('Pode me passar mais informações e a disponibilidade da agenda?');
  return lines.join('\n');
}

export function buildQuoteWhatsAppUrl(
  request: QuoteRequest,
  phone: string = WHATSAPP_NUMBER,
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(buildQuoteMessage(request))}`;
}

export function buildSimpleWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
