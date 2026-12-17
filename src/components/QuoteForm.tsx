import { useMemo, useState, type FormEvent } from 'react';
import styled from 'styled-components';
import { PARTY_TYPES, buildQuoteMessage, buildQuoteWhatsAppUrl } from '../quote';
import { Confetti } from './Art';
import { Reveal } from './Reveal';
import { Container, Icon, Kicker, Section, SectionLead, SectionTitle } from './ui';

const Shell = styled.div`
  position: relative;
  max-width: 880px;
  margin: 0 auto;
  background: linear-gradient(150deg, #0a5c73, #073e4e);
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: clamp(18px, 4vw, 38px);
  box-shadow: ${({ theme }) => theme.shadow.lift}, ${({ theme }) => theme.shadow.glowTeal};
  overflow: hidden;
`;

const Card = styled.form`
  position: relative;
  z-index: 1;
  background: ${({ theme }) => theme.colors.paper};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: clamp(24px, 4vw, 38px);
  box-shadow: ${({ theme }) => theme.shadow.lift};
`;

const Fields = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.label<{ $full?: boolean }>`
  display: grid;
  gap: 7px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.night};
  font-size: 0.94rem;
  ${({ $full }) => $full && 'grid-column: 1 / -1;'}
  input,
  select,
  textarea {
    width: 100%;
    border: 1.5px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.md};
    padding: 13px 14px;
    background: ${({ theme }) => theme.colors.cream};
    color: ${({ theme }) => theme.colors.ink};
    font-weight: 500;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }
  textarea {
    min-height: 104px;
    resize: vertical;
  }
  input:focus,
  select:focus,
  textarea:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.teal};
    box-shadow: 0 0 0 4px rgba(10, 92, 115, 0.16);
    background: #fff;
  }
`;

const Preview = styled.div`
  margin-top: 22px;
  background: ${({ theme }) => theme.colors.tealSoft};
  border: 1px solid #c8e2e8;
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 16px 18px;
  strong {
    display: block;
    color: ${({ theme }) => theme.colors.tealDark};
    margin-bottom: 8px;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  pre {
    white-space: pre-wrap;
    font-family: ${({ theme }) => theme.font.body};
    color: ${({ theme }) => theme.colors.night};
    font-size: 0.96rem;
  }
`;

const Submit = styled.button`
  margin-top: 24px;
  width: 100%;
  border: 0;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: ${({ theme }) => theme.colors.coral};
  color: #fff;
  font-weight: 900;
  font-size: 1.05rem;
  padding: 16px 26px;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.glowCoral};
  transition: transform 0.25s ease, background 0.25s ease;
  &:hover {
    background: ${({ theme }) => theme.colors.coralDark};
    transform: translateY(-3px);
  }
  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.sun};
    outline-offset: 3px;
  }
`;

const Note = styled.p`
  margin-top: 14px;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.92rem;
`;

export function QuoteForm() {
  const [form, setForm] = useState({
    name: '',
    partyType: 'Aniversário infantil',
    date: '',
    guests: '',
    message: '',
  });

  const preview = useMemo(() => buildQuoteMessage(form), [form]);
  const update = (key: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    window.open(buildQuoteWhatsAppUrl(form), '_blank', 'noopener,noreferrer');
  };

  return (
    <Section id="orcamento">
      <Container>
        <Reveal>
          <Kicker>Orçamento</Kicker>
          <SectionTitle>Peça seu orçamento em menos de um minuto</SectionTitle>
          <SectionLead>
            Preencha os dados da festa e envie direto para o WhatsApp da equipe. Sem compromisso.
          </SectionLead>
        </Reveal>
        <Reveal delay={120}>
          <Shell>
            <Confetti />
            <Card onSubmit={onSubmit}>
              <Fields>
                <Field>
                  Seu nome
                  <input
                    name="name"
                    autoComplete="name"
                    placeholder="Como podemos te chamar?"
                    value={form.name}
                    onChange={update('name')}
                    required
                  />
                </Field>
                <Field>
                  Tipo de festa
                  <select name="partyType" value={form.partyType} onChange={update('partyType')} required>
                    {PARTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field>
                  Data desejada
                  <input name="date" type="date" value={form.date} onChange={update('date')} />
                </Field>
                <Field>
                  Número de convidados
                  <input
                    name="guests"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    placeholder="Ex.: 80"
                    value={form.guests}
                    onChange={update('guests')}
                  />
                </Field>
                <Field $full>
                  Mensagem
                  <textarea
                    name="message"
                    placeholder="Conte um pouco sobre a festa que você está planejando."
                    value={form.message}
                    onChange={update('message')}
                  />
                </Field>
              </Fields>
              <Preview aria-live="polite">
                <strong>Mensagem que será enviada</strong>
                <pre>{preview}</pre>
              </Preview>
              <Submit type="submit">
                <Icon name="whatsapp" size={21} />
                Enviar orçamento no WhatsApp
              </Submit>
              <Note>Você confere a mensagem no WhatsApp antes de enviar. Nada é enviado sem você apertar o botão.</Note>
            </Card>
          </Shell>
        </Reveal>
      </Container>
    </Section>
  );
}
