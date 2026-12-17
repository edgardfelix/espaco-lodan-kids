import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import styled from 'styled-components';
import { buildSimpleWhatsAppUrl } from '../quote';
import { Reveal } from './Reveal';
import {
  ButtonGhost,
  ButtonPrimary,
  Container,
  Icon,
  Kicker,
  Section,
  SectionLead,
  SectionTitle,
} from './ui';

const Grid = styled.div<{ $cols?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $cols }) => $cols ?? 3}, 1fr);
  gap: 20px;
  perspective: 1000px;
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article<{ $accent: string; $soft: string }>`
  position: relative;
  height: 100%;
  background: ${({ theme }) => theme.colors.paper};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-top: 5px solid ${({ $accent }) => $accent};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 28px 24px;
  box-shadow: ${({ theme }) => theme.shadow.card};
  transform-style: preserve-3d;
  transition: box-shadow 0.3s ease;
  overflow: hidden;
  &::after {
    content: '';
    position: absolute;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: ${({ $soft }) => $soft};
    right: -60px;
    top: -60px;
    opacity: 0.75;
    pointer-events: none;
  }
  &:hover {
    box-shadow: ${({ theme }) => theme.shadow.lift};
  }
  h3 {
    font-family: ${({ theme }) => theme.font.display};
    font-size: 1.18rem;
    color: ${({ theme }) => theme.colors.night};
    margin: 16px 0 8px;
    position: relative;
    z-index: 1;
    transform: translateZ(26px);
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
    position: relative;
    z-index: 1;
    transform: translateZ(18px);
  }
`;

const IconBadge = styled.span<{ $accent: string; $soft: string }>`
  position: relative;
  z-index: 1;
  width: 54px;
  height: 54px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: ${({ $soft }) => $soft};
  color: ${({ $accent }) => $accent};
  transform: translateZ(34px);
  box-shadow: 0 10px 22px rgba(18, 48, 58, 0.12);
`;

function TiltCard({
  accent,
  soft,
  icon,
  title,
  children,
}: {
  accent: string;
  soft: string;
  icon: Parameters<typeof Icon>[0]['name'];
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [transform, setTransform] = useState('perspective(900px)');

  const onMove = (event: MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia('(hover: none)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(900px) rotateY(${(px * 9).toFixed(2)}deg) rotateX(${(-py * 9).toFixed(2)}deg) translateY(-5px)`,
    );
  };

  return (
    <Card
      ref={ref}
      $accent={accent}
      $soft={soft}
      style={{ transform, transition: 'transform 0.18s ease-out, box-shadow 0.3s ease' }}
      onMouseMove={onMove}
      onMouseLeave={() => setTransform('perspective(900px)')}
    >
      <IconBadge $accent={accent} $soft={soft}>
        <Icon name={icon} size={27} />
      </IconBadge>
      <h3>{title}</h3>
      <p>{children}</p>
    </Card>
  );
}

const diferenciais = [
  {
    icon: 'cake' as const,
    accent: '#FF6B4A',
    soft: '#FFE9E2',
    title: 'Feito para celebrar',
    text: 'Um espaço pensado para festa infantil, 15 anos, casamento e evento corporativo, tudo em Cotia.',
  },
  {
    icon: 'calendar' as const,
    accent: '#0A5C73',
    soft: '#E2F1F4',
    title: 'Agenda aberta',
    text: 'As datas estão abertas para reserva. Chame no WhatsApp, confira a disponibilidade e garanta a sua.',
  },
  {
    icon: 'chat' as const,
    accent: '#D99A12',
    soft: '#FFF3D6',
    title: 'Atendimento direto',
    text: 'Você fala direto com a equipe pelo WhatsApp, sem intermediários, para tirar dúvidas e pedir o orçamento.',
  },
  {
    icon: 'visit' as const,
    accent: '#0E7C96',
    soft: '#E2F1F4',
    title: 'Visita agendada',
    text: 'Antes de fechar, agende uma visita e conheça o espaço pessoalmente, com calma e sem compromisso.',
  },
  {
    icon: 'pin' as const,
    accent: '#FF6B4A',
    soft: '#FFE9E2',
    title: 'Em Cotia, SP',
    text: 'Na Estrada da Roselândia, no Parque Rizzo II. Fácil de explicar para os convidados e de chegar.',
  },
  {
    icon: 'people' as const,
    accent: '#0A5C73',
    soft: '#FFF3D6',
    title: 'Para a família toda',
    text: 'Do aniversário do pequeno à confraternização da empresa, um lugar para reunir quem você ama.',
  },
];

export function Espaco() {
  return (
    <Section id="espaco">
      <Container>
        <Reveal>
          <Kicker>O espaço</Kicker>
          <SectionTitle>Alegria para as crianças, confiança para os pais</SectionTitle>
          <SectionLead>
            O Espaço para eventos Lodan Kids chegou a Cotia para você comemorar sem se preocupar
            com o lugar da festa.
          </SectionLead>
        </Reveal>
        <Grid>
          {diferenciais.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 110}>
              <TiltCard accent={item.accent} soft={item.soft} icon={item.icon} title={item.title}>
                {item.text}
              </TiltCard>
            </Reveal>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}

const festas = [
  {
    icon: 'cake' as const,
    accent: '#FF6B4A',
    soft: '#FFE9E2',
    title: 'Aniversário infantil',
    text: 'A festa do seu pequeno com espaço para a família e os amiguinhos comemorarem juntos.',
  },
  {
    icon: 'sparkle' as const,
    accent: '#D99A12',
    soft: '#FFF3D6',
    title: 'Festa de 15 anos',
    text: 'Uma data única merece um lugar à altura. Celebre os 15 anos com quem faz parte da história.',
  },
  {
    icon: 'rings' as const,
    accent: '#0A5C73',
    soft: '#E2F1F4',
    title: 'Casamento',
    text: 'O começo de uma nova história, comemorado perto de casa, em Cotia.',
  },
  {
    icon: 'briefcase' as const,
    accent: '#0E7C96',
    soft: '#E2F1F4',
    title: 'Evento corporativo',
    text: 'Reúna sua equipe fora da rotina, em um espaço feito para eventos.',
  },
  {
    icon: 'people' as const,
    accent: '#FF6B4A',
    soft: '#FFF3D6',
    title: 'Confraternização',
    text: 'Fim de ano, reencontro ou aquela comemoração que não precisa de motivo.',
  },
];

export function Festas() {
  return (
    <Section id="festas" $alt>
      <Container>
        <Reveal>
          <Kicker>Tipos de festa</Kicker>
          <SectionTitle>Qual é a sua comemoração?</SectionTitle>
          <SectionLead>Escolha o tipo de festa e peça o orçamento direto no WhatsApp.</SectionLead>
        </Reveal>
        <Grid $cols={3}>
          {festas.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 110}>
              <TiltCard accent={item.accent} soft={item.soft} icon={item.icon} title={item.title}>
                {item.text}
              </TiltCard>
            </Reveal>
          ))}
          <Reveal delay={220}>
            <Card $accent="#FFC53D" $soft="#FFF3D6">
              <IconBadge $accent="#D99A12" $soft="#FFF3D6">
                <Icon name="chat" size={27} />
              </IconBadge>
              <h3>Outro tipo de evento?</h3>
              <p>Conte para a gente o que você está planejando e veja como o espaço pode atender.</p>
              <p style={{ marginTop: 16 }}>
                <ButtonPrimary
                  href={buildSimpleWhatsAppUrl('Olá! Quero informações sobre um evento no Espaço Lodan Kids.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="whatsapp" size={19} />
                  Falar no WhatsApp
                </ButtonPrimary>
              </p>
            </Card>
          </Reveal>
        </Grid>
      </Container>
    </Section>
  );
}

const Steps = styled.ol`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  counter-reset: step;
  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const Step = styled.li`
  position: relative;
  background: ${({ theme }) => theme.colors.paper};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 34px 26px 28px;
  box-shadow: ${({ theme }) => theme.shadow.card};
  text-align: center;
  h3 {
    font-family: ${({ theme }) => theme.font.display};
    color: ${({ theme }) => theme.colors.night};
    margin: 14px 0 8px;
    font-size: 1.15rem;
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const StepNumber = styled.span`
  width: 58px;
  height: 58px;
  margin: 0 auto;
  border-radius: 16px;
  display: grid;
  place-items: center;
  font-family: ${({ theme }) => theme.font.display};
  font-size: 1.5rem;
  font-weight: 900;
  color: #fff;
  background: linear-gradient(145deg, #0e7c96, #0a5c73);
  box-shadow: ${({ theme }) => theme.shadow.glowTeal};
  transform: rotate(-4deg);
`;

export function ComoFunciona() {
  const steps = [
    {
      title: 'Peça o orçamento',
      text: 'Preencha o formulário desta página ou chame direto no WhatsApp com a data e o tipo de festa.',
    },
    {
      title: 'Agende uma visita',
      text: 'Conheça o espaço pessoalmente, tire suas dúvidas e imagine a festa acontecendo ali.',
    },
    {
      title: 'Reserve sua data',
      text: 'Com tudo certo, sua data fica garantida na agenda. Aí é só contar os dias para a festa.',
    },
  ];
  return (
    <Section id="como-funciona">
      <Container>
        <Reveal>
          <Kicker>Como funciona</Kicker>
          <SectionTitle>Reservar é simples, em 3 passos</SectionTitle>
          <SectionLead>Sem burocracia: do primeiro contato à data reservada, tudo pelo WhatsApp.</SectionLead>
        </Reveal>
        <Steps>
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 130}>
              <Step>
                <StepNumber aria-hidden="true">{index + 1}</StepNumber>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Step>
            </Reveal>
          ))}
        </Steps>
      </Container>
    </Section>
  );
}

const LocationGrid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 24px;
  align-items: stretch;
  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  background: ${({ theme }) => theme.colors.paper};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 32px 28px;
  box-shadow: ${({ theme }) => theme.shadow.card};
  h3 {
    font-family: ${({ theme }) => theme.font.display};
    color: ${({ theme }) => theme.colors.night};
    font-size: 1.3rem;
    margin-bottom: 12px;
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
    margin-bottom: 14px;
  }
`;

const ContactList = styled.ul`
  list-style: none;
  display: grid;
  gap: 14px;
  margin: 20px 0 26px;
  li {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    color: ${({ theme }) => theme.colors.ink};
    font-weight: 600;
  }
  svg {
    color: ${({ theme }) => theme.colors.coralDark};
    flex: none;
    margin-top: 2px;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.teal};
    text-decoration: underline;
  }
`;

const MapArt = styled.div`
  position: relative;
  min-height: 320px;
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
  background:
    radial-gradient(320px 220px at 78% 18%, rgba(255, 197, 61, 0.55), transparent 65%),
    radial-gradient(360px 260px at 12% 88%, rgba(255, 107, 74, 0.35), transparent 65%),
    linear-gradient(150deg, #0e7c96, #073e4e);
  box-shadow: ${({ theme }) => theme.shadow.lift}, ${({ theme }) => theme.shadow.glowTeal};
  display: grid;
  place-items: center;
  text-align: center;
  color: #fff;
  padding: 36px 24px;
  strong {
    font-family: ${({ theme }) => theme.font.display};
    font-size: 1.45rem;
    display: block;
    margin: 14px 0 6px;
  }
  small {
    color: rgba(255, 255, 255, 0.85);
    font-size: 0.98rem;
  }
`;

const PinBounce = styled.span`
  width: 76px;
  height: 76px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.35);
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.colors.sun};
  margin: 0 auto;
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.25);
  transform: perspective(600px) rotateX(8deg) rotate(-4deg);
`;

const ADDRESS = 'Estrada da Roselândia, 1960, Parque Rizzo II, Cotia, SP';
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `Espaço Lodan Kids, ${ADDRESS}`,
)}`;

export function Localizacao() {
  return (
    <Section id="localizacao" $alt>
      <Container>
        <Reveal>
          <Kicker>Localização e visita</Kicker>
          <SectionTitle>Venha conhecer o espaço</SectionTitle>
          <SectionLead>Agende sua visita pelo WhatsApp e veja de perto onde a festa vai acontecer.</SectionLead>
        </Reveal>
        <LocationGrid>
          <Reveal>
            <Panel>
              <h3>Espaço para eventos Lodan Kids</h3>
              <p>Atendimento direto com a equipe, pelo WhatsApp ou e-mail.</p>
              <ContactList>
                <li>
                  <Icon name="pin" size={21} />
                  <span>{ADDRESS}</span>
                </li>
                <li>
                  <Icon name="whatsapp" size={21} />
                  <a
                    href={buildSimpleWhatsAppUrl('Olá! Quero agendar uma visita ao Espaço Lodan Kids.')}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp (11) 93905-3135
                  </a>
                </li>
                <li>
                  <Icon name="mail" size={21} />
                  <a href="mailto:thaina@donizetticred.com.br">thaina@donizetticred.com.br</a>
                </li>
                <li>
                  <Icon name="instagram" size={21} />
                  <a href="https://www.instagram.com/lodankids/" target="_blank" rel="noreferrer">
                    Instagram @lodankids
                  </a>
                </li>
              </ContactList>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <ButtonPrimary href={MAPS_URL} target="_blank" rel="noreferrer">
                  <Icon name="route" size={19} />
                  Como chegar
                </ButtonPrimary>
                <ButtonGhost
                  href={buildSimpleWhatsAppUrl('Olá! Quero agendar uma visita ao Espaço Lodan Kids.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Agendar visita
                </ButtonGhost>
              </div>
            </Panel>
          </Reveal>
          <Reveal delay={140}>
            <MapArt aria-label={`Arte de localização: ${ADDRESS}`}>
              <div>
                <PinBounce>
                  <Icon name="pin" size={38} />
                </PinBounce>
                <strong>Parque Rizzo II, Cotia</strong>
                <small>Estrada da Roselândia, 1960</small>
              </div>
            </MapArt>
          </Reveal>
        </LocationGrid>
      </Container>
    </Section>
  );
}

const GroupWrap = styled.div`
  max-width: 860px;
  margin: 0 auto;
  text-align: center;
  background: ${({ theme }) => theme.colors.paper};
  border: 1px dashed ${({ theme }) => theme.colors.teal};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 36px 28px;
  box-shadow: ${({ theme }) => theme.shadow.card};
  h2 {
    font-family: ${({ theme }) => theme.font.display};
    color: ${({ theme }) => theme.colors.night};
    font-size: clamp(1.35rem, 3.4vw, 1.8rem);
    margin-bottom: 12px;
  }
  p {
    color: ${({ theme }) => theme.colors.muted};
    max-width: 640px;
    margin: 0 auto 20px;
  }
`;

export function GrupoDonizetti() {
  return (
    <Section aria-label="Grupo Donizetti">
      <Container>
        <Reveal>
          <GroupWrap>
            <Kicker>Do grupo Donizetti</Kicker>
            <h2>Quem cuida do Lodan Kids também cuida de outros espaços</h2>
            <p>
              O Lodan Kids faz parte do grupo Donizetti, que também trabalha com locações de
              chácaras para temporada, festas e eventos em Ibiúna e com casas e apartamentos para
              moradia em Cotia.
            </p>
            <ButtonGhost href="https://www.instagram.com/chacarasdonizetti/" target="_blank" rel="noreferrer">
              <Icon name="instagram" size={19} />
              Conhecer @chacarasdonizetti
            </ButtonGhost>
          </GroupWrap>
        </Reveal>
      </Container>
    </Section>
  );
}
