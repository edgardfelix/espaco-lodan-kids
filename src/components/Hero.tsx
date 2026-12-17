import styled from 'styled-components';
import { useParallax } from '../hooks/useReveal';
import { buildSimpleWhatsAppUrl } from '../quote';
import { breathe, breatheMirror, pulseGlow } from '../styles/GlobalStyle';
import { Confetti, FloatingBalloons } from './Art';
import { ButtonGhost, ButtonPrimary, Container, Icon } from './ui';

const Wrap = styled.div`
  position: relative;
  padding: 168px 0 0;
  overflow: hidden;
  background:
    radial-gradient(560px 380px at 12% 8%, rgba(255, 197, 61, 0.35), transparent 65%),
    radial-gradient(640px 420px at 88% 0%, rgba(14, 124, 150, 0.22), transparent 65%),
    radial-gradient(520px 360px at 50% 108%, rgba(255, 107, 74, 0.18), transparent 65%),
    ${({ theme }) => theme.colors.cream};
  @media (max-width: 640px) {
    padding-top: 132px;
  }
`;

const Glow = styled.div<{ $color: string; $left: string; $top: string; $size: number }>`
  position: absolute;
  left: ${({ $left }) => $left};
  top: ${({ $top }) => $top};
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  filter: blur(46px);
  animation: ${pulseGlow} 7s ease-in-out infinite;
  pointer-events: none;
`;

const Layer = styled.div<{ $x: string; $y: string; $w: number; $hideMobile?: boolean }>`
  position: absolute;
  left: ${({ $x }) => $x};
  top: ${({ $y }) => $y};
  width: ${({ $w }) => $w}px;
  pointer-events: none;
  @media (max-width: 860px) {
    ${({ $hideMobile }) => $hideMobile && 'display: none;'}
    width: ${({ $w }) => Math.round($w * 0.55)}px;
    opacity: 0.85;
  }
`;

const Center = styled(Container)`
  position: relative;
  z-index: 2;
  text-align: center;
  padding-bottom: 56px;
`;

const Badge = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid ${({ theme }) => theme.colors.line};
  color: ${({ theme }) => theme.colors.tealDark};
  font-weight: 800;
  font-size: 0.86rem;
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radius.sm};
  box-shadow: ${({ theme }) => theme.shadow.card};
  margin-bottom: 24px;
  span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.coral};
    box-shadow: 0 0 12px rgba(255, 107, 74, 0.9);
  }
`;

const H1 = styled.h1`
  font-family: ${({ theme }) => theme.font.display};
  font-size: clamp(2.2rem, 6.4vw, 4.1rem);
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.night};
  max-width: 880px;
  margin: 0 auto 20px;
  em {
    font-style: normal;
    color: ${({ theme }) => theme.colors.coralDark};
    position: relative;
    white-space: nowrap;
  }
  em::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0.04em;
    height: 0.22em;
    background: rgba(255, 197, 61, 0.65);
    z-index: -1;
    border-radius: 4px;
  }
`;

const Sub = styled.p`
  font-size: clamp(1.02rem, 2.4vw, 1.2rem);
  color: ${({ theme }) => theme.colors.muted};
  max-width: 640px;
  margin: 0 auto 34px;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  justify-content: center;
`;

const StripOuter = styled.div`
  position: relative;
  z-index: 2;
  padding: 10px 20px 64px;
`;

const Strip = styled.div`
  position: relative;
  max-width: 1080px;
  margin: 0 auto;
  background: linear-gradient(115deg, #0a5c73 0%, #0e7c96 55%, #0a5c73 100%);
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.lift}, ${({ theme }) => theme.shadow.glowTeal};
  padding: 26px 22px;
  overflow: hidden;
  transform: perspective(900px) rotateX(2deg);
`;

const Shine = styled.div<{ $x: number }>`
  position: absolute;
  inset: -40% auto -40% 0;
  width: 46%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.34), transparent);
  transform: translateX(${({ $x }) => $x}px) skewX(-14deg);
  pointer-events: none;
  will-change: transform;
`;

const StripGrid = styled.ul`
  position: relative;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  @media (max-width: 820px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const StripItem = styled.li<{ $mirror?: boolean }>`
  text-align: center;
  color: #fff;
  padding: 6px 4px;
  animation: ${({ $mirror }) => ($mirror ? breatheMirror : breathe)} 5.2s ease-in-out infinite;
  strong {
    display: block;
    font-family: ${({ theme }) => theme.font.display};
    font-size: 1.02rem;
    margin: 8px 0 2px;
  }
  small {
    color: rgba(255, 255, 255, 0.82);
    font-size: 0.86rem;
  }
  svg {
    margin: 0 auto;
    color: ${({ theme }) => theme.colors.sun};
  }
`;

const highlights = [
  { icon: 'cake' as const, title: 'Festa infantil', text: 'O dia do seu pequeno' },
  { icon: 'sparkle' as const, title: 'Festa de 15 anos', text: 'Uma noite inesquecível' },
  { icon: 'rings' as const, title: 'Casamentos', text: 'Celebre em Cotia' },
  { icon: 'calendar' as const, title: 'Agenda aberta', text: 'Garanta sua data' },
];

export function Hero() {
  const slow = useParallax(0.12);
  const fast = useParallax(0.28);
  const shineX = Math.min(900, Math.max(-260, slow * 2.4 - 220));

  return (
    <Wrap id="inicio">
      <Glow $color="rgba(255,197,61,0.5)" $left="-90px" $top="70px" $size={300} />
      <Glow $color="rgba(255,107,74,0.38)" $left="82%" $top="40px" $size={280} />
      <Confetti />
      <Layer $x="3%" $y="150px" $w={190} style={{ transform: `translateY(${-slow}px)` }}>
        <FloatingBalloons />
      </Layer>
      <Layer $x="84%" $y="190px" $w={150} $hideMobile style={{ transform: `translateY(${-fast}px)` }}>
        <FloatingBalloons $delay="-2.4s" />
      </Layer>
      <Center>
        <Badge>
          <span aria-hidden="true" />
          Agenda aberta em Cotia, SP
        </Badge>
        <H1>
          A festa do seu pequeno <em>sem dor de cabeça</em>, em Cotia
        </H1>
        <Sub>
          Chegou em Cotia o espaço ideal para fazer a festa do seu pequeno, festa de 15 anos,
          casamentos e eventos corporativos.
        </Sub>
        <Actions>
          <ButtonPrimary
            href={buildSimpleWhatsAppUrl('Olá! Quero pedir um orçamento no Espaço Lodan Kids.')}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="whatsapp" size={20} />
            Pedir orçamento no WhatsApp
          </ButtonPrimary>
          <ButtonGhost href="#festas">Ver tipos de festa</ButtonGhost>
        </Actions>
      </Center>
      <StripOuter>
        <Strip aria-label="Destaques do Espaço Lodan Kids">
          <Shine $x={shineX} aria-hidden="true" />
          <StripGrid>
            {highlights.map((item, index) => (
              <StripItem key={item.title} $mirror={index % 2 === 1}>
                <Icon name={item.icon} size={28} />
                <strong>{item.title}</strong>
                <small>{item.text}</small>
              </StripItem>
            ))}
          </StripGrid>
        </Strip>
      </StripOuter>
    </Wrap>
  );
}
