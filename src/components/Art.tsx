import styled from 'styled-components';
import { floatY } from '../styles/GlobalStyle';

/** Arte própria em SVG: balões geométricos e confetes, sem foto do espaço. */
export function Balloons({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 260" role="img" aria-label="Balões de festa coloridos">
      <ellipse cx="62" cy="66" rx="42" ry="54" fill="#FF6B4A" />
      <ellipse cx="48" cy="46" rx="13" ry="22" fill="#FF9A82" opacity="0.75" />
      <path d="M62 120l-6 10h12l-6-10z" fill="#D94F30" />
      <path d="M62 130c-10 22 12 30 2 52-8 18 6 26 0 44" stroke="#0A5C73" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="146" cy="52" rx="36" ry="47" fill="#FFC53D" />
      <ellipse cx="134" cy="35" rx="11" ry="18" fill="#FFDF8A" opacity="0.8" />
      <path d="M146 99l-6 10h12l-6-10z" fill="#D99A12" />
      <path d="M146 109c-10 24 12 32 2 56-8 18 6 26 0 44" stroke="#0A5C73" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="108" cy="112" rx="30" ry="39" fill="#0E7C96" />
      <ellipse cx="98" cy="97" rx="9" ry="15" fill="#5FB6C9" opacity="0.8" />
      <path d="M108 151l-5 9h10l-5-9z" fill="#073E4E" />
      <path d="M108 160c-8 20 10 27 2 46-6 15 5 22 0 36" stroke="#D94F30" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const ConfettiSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

export function Confetti() {
  const pieces = [
    { x: 4, y: 12, r: 24, c: '#FF6B4A', s: 'rect' },
    { x: 12, y: 68, r: -18, c: '#FFC53D', s: 'circle' },
    { x: 20, y: 30, r: 40, c: '#0E7C96', s: 'rect' },
    { x: 82, y: 16, r: -30, c: '#FFC53D', s: 'rect' },
    { x: 90, y: 58, r: 18, c: '#FF6B4A', s: 'circle' },
    { x: 74, y: 78, r: 52, c: '#0E7C96', s: 'rect' },
    { x: 34, y: 84, r: -42, c: '#FF6B4A', s: 'rect' },
    { x: 64, y: 8, r: 12, c: '#FF6B4A', s: 'circle' },
    { x: 8, y: 42, r: 64, c: '#0E7C96', s: 'circle' },
    { x: 94, y: 34, r: -52, c: '#FFC53D', s: 'circle' },
  ] as const;
  return (
    <ConfettiSvg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {pieces.map((p, i) =>
        p.s === 'circle' ? (
          <circle key={i} cx={p.x} cy={p.y} r="0.9" fill={p.c} opacity="0.75" />
        ) : (
          <rect
            key={i}
            x={p.x}
            y={p.y}
            width="2.4"
            height="1.1"
            rx="0.4"
            fill={p.c}
            opacity="0.75"
            transform={`rotate(${p.r} ${p.x} ${p.y})`}
          />
        ),
      )}
    </ConfettiSvg>
  );
}

export const FloatingBalloons = styled(Balloons)<{ $delay?: string }>`
  animation: ${floatY} 6s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay ?? '0s'};
  filter: drop-shadow(0 22px 26px rgba(18, 48, 58, 0.22));
`;
