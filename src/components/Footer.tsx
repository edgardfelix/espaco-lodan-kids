import styled from 'styled-components';
import { buildSimpleWhatsAppUrl } from '../quote';
import { floatY } from '../styles/GlobalStyle';
import { Container, Icon } from './ui';

const Wrap = styled.footer`
  background: ${({ theme }) => theme.colors.night};
  color: #fff;
  padding: 56px 0 96px;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    width: 420px;
    height: 420px;
    border-radius: 50%;
    background: rgba(255, 107, 74, 0.22);
    filter: blur(70px);
    right: -140px;
    top: -180px;
  }
`;

const Grid = styled(Container)`
  position: relative;
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr;
  gap: 32px;
  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
  h2,
  h3 {
    font-family: ${({ theme }) => theme.font.display};
    margin-bottom: 12px;
  }
  h2 {
    font-size: 1.5rem;
  }
  h3 {
    font-size: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: ${({ theme }) => theme.colors.sun};
  }
  p,
  li {
    color: rgba(255, 255, 255, 0.82);
  }
  ul {
    list-style: none;
    display: grid;
    gap: 10px;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.sun};
    text-decoration: underline;
  }
`;

const Credit = styled(Container)`
  position: relative;
  margin-top: 40px;
  padding-top: 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
  display: flex;
  flex-wrap: wrap;
  gap: 10px 28px;
  justify-content: space-between;
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.92rem;
`;

export function Footer() {
  return (
    <Wrap>
      <Grid>
        <div>
          <h2>Espaço Lodan Kids</h2>
          <p>
            Espaço para eventos em Cotia, SP: festa infantil, festa de 15 anos, casamentos e
            eventos corporativos. Agenda aberta.
          </p>
        </div>
        <div>
          <h3>Contato</h3>
          <ul>
            <li>
              <a
                href={buildSimpleWhatsAppUrl('Olá! Quero pedir um orçamento no Espaço Lodan Kids.')}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp (11) 93905-3135
              </a>
            </li>
            <li>
              <a href="mailto:thaina@donizetticred.com.br">thaina@donizetticred.com.br</a>
            </li>
            <li>
              <a href="https://www.instagram.com/lodankids/" target="_blank" rel="noreferrer">
                Instagram @lodankids
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3>Endereço</h3>
          <p>Estrada da Roselândia, 1960, Parque Rizzo II, Cotia, SP.</p>
        </div>
      </Grid>
      <Credit>
        <span>Espaço para eventos Lodan Kids, Cotia, SP.</span>
        <span>Prévia desenvolvida pela E.F Solutions</span>
      </Credit>
    </Wrap>
  );
}

const FloatButton = styled.a`
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 60;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  background: #1faa55;
  color: #fff;
  font-weight: 900;
  padding: 14px 18px;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: 0 16px 36px rgba(31, 170, 85, 0.42), 0 0 34px rgba(31, 170, 85, 0.35);
  animation: ${floatY} 5.5s ease-in-out infinite;
  transition: transform 0.25s ease, background 0.25s ease;
  &:hover {
    background: #178a45;
  }
  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.sun};
    outline-offset: 3px;
  }
  @media (max-width: 480px) {
    span {
      display: none;
    }
    padding: 15px;
  }
`;

export function FloatingWhatsApp() {
  return (
    <FloatButton
      href={buildSimpleWhatsAppUrl('Olá! Quero pedir um orçamento no Espaço Lodan Kids.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Pedir orçamento no WhatsApp do Espaço Lodan Kids"
    >
      <Icon name="whatsapp" size={24} />
      <span>Orçamento</span>
    </FloatButton>
  );
}
