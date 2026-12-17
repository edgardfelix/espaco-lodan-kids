import styled from 'styled-components';
import { buildSimpleWhatsAppUrl } from '../quote';
import { Icon } from './ui';

const Bar = styled.header`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  background: rgba(255, 248, 238, 0.82);
  backdrop-filter: blur(10px) saturate(1.3);
  -webkit-backdrop-filter: blur(10px) saturate(1.3);
  border-bottom: 1px solid rgba(240, 226, 206, 0.9);
`;

const Inner = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 11px;
  font-family: ${({ theme }) => theme.font.display};
  font-weight: 900;
  color: ${({ theme }) => theme.colors.night};
  line-height: 1.1;
  small {
    display: block;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.coralDark};
  }
`;

const Mark = styled.span`
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: ${({ theme }) => theme.colors.teal};
  display: grid;
  place-items: center;
  box-shadow: ${({ theme }) => theme.shadow.glowTeal};
  flex: none;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 26px;
  font-weight: 700;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.tealDark};
  a:hover {
    color: ${({ theme }) => theme.colors.coralDark};
  }
  @media (max-width: 820px) {
    a:not(.cta) {
      display: none;
    }
  }
`;

const Cta = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.colors.coral};
  color: #fff;
  padding: 10px 16px;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.glowCoral};
  transition: transform 0.25s ease, background 0.25s ease;
  &:hover {
    background: ${({ theme }) => theme.colors.coralDark};
    color: #fff;
    transform: translateY(-2px);
  }
`;

export function Header() {
  return (
    <Bar>
      <Inner>
        <Brand href="#inicio" aria-label="Espaço Lodan Kids, voltar ao início">
          <Mark aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 64 64">
              <ellipse cx="24" cy="24" rx="11" ry="14" fill="#FF6B4A" />
              <ellipse cx="42" cy="20" rx="9" ry="12" fill="#FFC53D" />
              <path d="M24 42c-3 5 3 7 0 12M42 36c-3 5 3 7 0 12" stroke="#FFF8EE" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
          </Mark>
          <span>
            Lodan Kids
            <small>Espaço para eventos</small>
          </span>
        </Brand>
        <Nav aria-label="Navegação principal">
          <a href="#espaco">O espaço</a>
          <a href="#festas">Tipos de festa</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#localizacao">Localização</a>
          <Cta
            className="cta"
            href={buildSimpleWhatsAppUrl('Olá! Quero pedir um orçamento no Espaço Lodan Kids.')}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="whatsapp" size={18} />
            Orçamento
          </Cta>
        </Nav>
      </Inner>
    </Bar>
  );
}
