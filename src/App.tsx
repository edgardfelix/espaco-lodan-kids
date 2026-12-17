import { useEffect, useRef, useState } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { GlobalStyle, breathe, breatheMirror, kenburns, marquee } from './styles/GlobalStyle';
import { theme } from './styles/theme';
import { media } from './data/media';
import { PARTY_TYPES, buildQuoteMessage, buildQuoteWhatsAppUrl, buildSimpleWhatsAppUrl } from './quote';

const WA = (t: string) => buildSimpleWhatsAppUrl(t);
const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Espaço Lodan Kids, Estrada da Roselândia 1960, Cotia, SP');

function useParallax() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      if (ref.current) ref.current.style.transform = `translateY(${window.scrollY * 0.22}px)`;
    }); };
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  return ref;
}

const Header = styled.header`
  position: fixed; inset: 0 0 auto 0; z-index: 50;
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 18px;
  background: rgba(8,19,31,.55); backdrop-filter: blur(14px) saturate(1.4);
  border-bottom: 1px solid rgba(255,255,255,.14);
`;
const Logo = styled.a`font-family:${({theme})=>theme.font.display};font-weight:800;letter-spacing:.02em;font-size:1.05rem;
  span{color:${({theme})=>theme.colors.amber}} small{display:block;font-size:.62rem;font-weight:600;letter-spacing:.28em;color:rgba(255,255,255,.75)}`;
const HeaderCta = styled.a`
  background:${({theme})=>theme.colors.coral};color:#fff;font-weight:700;padding:10px 16px;
  border-radius:${({theme})=>theme.radius.sm};box-shadow:0 8px 24px rgba(255,90,95,.45);
`;

const HeroWrap = styled.div`position:relative;min-height:100svh;overflow:hidden;display:flex;align-items:flex-end;`;
const HeroBg = styled.div`position:absolute;inset:-12% 0;will-change:transform;
  img{width:100%;height:100%;object-fit:cover;animation:${kenburns} 14s ease-out both}
  &::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,19,31,.42),rgba(8,19,31,.08) 38%,rgba(8,19,31,.88) 88%)}`;
const HeroInner = styled.div`position:relative;z-index:2;width:min(1120px,100%);margin:0 auto;padding:120px 20px 42px;text-align:center;`;
const Badge = styled.span`display:inline-block;padding:7px 14px;border-radius:${({theme})=>theme.radius.sm};
  background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(10px);
  font-size:.78rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase`;
const H1 = styled.h1`font-family:${({theme})=>theme.font.display};font-size:clamp(2.3rem,8vw,4.6rem);line-height:1.04;font-weight:850;margin:18px auto 14px;max-width:820px;text-shadow:0 4px 34px rgba(0,0,0,.45);
  em{font-style:normal;color:${({theme})=>theme.colors.amber}}`;
const Sub = styled.p`max-width:620px;margin:0 auto 26px;font-size:clamp(1rem,3.6vw,1.2rem);color:rgba(255,255,255,.92)`;
const CtaRow = styled.div`display:flex;gap:12px;justify-content:center;flex-wrap:wrap`;
const Cta = styled.a<{ $ghost?: boolean }>`
  padding:15px 24px;border-radius:${({theme})=>theme.radius.md};font-weight:800;font-size:1rem;
  ${({ $ghost, theme }) => $ghost
    ? `background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.4);backdrop-filter:blur(12px);color:#fff`
    : `background:linear-gradient(135deg,${theme.colors.coral},#FF7A45);color:#fff;box-shadow:0 14px 36px rgba(255,90,95,.5)`}
  transition:transform .25s ease; &:hover{transform:translateY(-3px)}`;
const Stats = styled.div`display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:34px auto 0;max-width:760px;
  @media(min-width:720px){grid-template-columns:repeat(4,1fr)}`;
const Stat = styled.div`padding:16px 10px;border-radius:${({theme})=>theme.radius.md};
  background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.26);backdrop-filter:blur(14px) saturate(1.5);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 18px 40px rgba(0,0,0,.28);
  b{display:block;font-family:${({theme})=>theme.font.display};font-size:1.45rem}
  span{font-size:.8rem;color:rgba(255,255,255,.82)}`;

const Marquee = styled.div`overflow:hidden;background:${({theme})=>theme.colors.teal};color:#04231D;padding:12px 0;
  div{display:flex;gap:0;width:max-content;animation:${marquee} 26s linear infinite;font-family:${({theme})=>theme.font.display};font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:.9rem}
  span{padding:0 22px;white-space:nowrap}`;

const Section = styled.section<{ $light?: boolean }>`
  padding:76px 20px;position:relative;
  ${({ $light, theme }) => $light ? `background:${theme.colors.paper};color:${theme.colors.ink}` : `background:radial-gradient(900px 480px at 85% -10%,rgba(0,194,168,.22),transparent 60%),radial-gradient(800px 460px at 8% 110%,rgba(255,90,95,.18),transparent 60%),${theme.colors.night}`}`;
const Wrap = styled.div`width:min(1120px,100%);margin:0 auto`;
const Kicker = styled.p`text-align:center;font-weight:800;letter-spacing:.24em;text-transform:uppercase;font-size:.75rem;color:${({theme})=>theme.colors.teal}`;
const H2 = styled.h2`font-family:${({theme})=>theme.font.display};text-align:center;font-size:clamp(1.8rem,6vw,3rem);line-height:1.12;margin:10px auto 14px;max-width:760px`;
const Lead = styled.p`text-align:center;max-width:640px;margin:0 auto 40px;opacity:.85`;

const Gallery = styled.div`display:grid;grid-template-columns:repeat(2,1fr);gap:14px;perspective:1100px;
  @media(min-width:860px){grid-template-columns:repeat(4,1fr)}`;
const Shot = styled.figure<{ $mirror?: boolean; $tall?: boolean }>`
  position:relative;border-radius:${({theme})=>theme.radius.lg};overflow:hidden;aspect-ratio:${({$tall})=>$tall?'3/4':'1/1'};
  box-shadow:0 24px 50px rgba(0,0,0,.4);transform-style:preserve-3d;
  animation:${({$mirror})=>$mirror?breatheMirror:breathe} 5.6s ease-in-out infinite;
  transition:transform .45s ease;
  img{width:100%;height:100%;object-fit:cover;filter:saturate(1.12) contrast(1.04)}
  &::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.34) 48%,transparent 62%);transform:translateX(-120%);transition:transform 1.1s ease}
  &:hover{transform:rotateY(-7deg) rotateX(4deg) translateY(-6px)} &:hover::after{transform:translateX(120%)}
  figcaption{position:absolute;left:10px;right:10px;bottom:10px;padding:9px 12px;border-radius:${({theme})=>theme.radius.sm};
    background:rgba(8,19,31,.48);border:1px solid rgba(255,255,255,.3);backdrop-filter:blur(10px);
    font-size:.82rem;font-weight:700;color:#fff}`;

const Cards = styled.div`display:grid;gap:16px;@media(min-width:860px){grid-template-columns:repeat(3,1fr)}`;
const Card = styled.article`
  border-radius:${({theme})=>theme.radius.lg};padding:26px;
  background:rgba(255,255,255,.72);border:1px solid rgba(11,27,42,.08);backdrop-filter:blur(14px);
  box-shadow:0 22px 48px rgba(11,27,42,.12);transition:transform .35s ease;
  &:hover{transform:translateY(-6px) rotateX(2deg)}
  h3{font-family:${({theme})=>theme.font.display};font-size:1.22rem;margin-bottom:8px}
  p{color:${({theme})=>theme.colors.muted};font-size:.96rem}
  .n{font-family:${({theme})=>theme.font.display};font-weight:850;font-size:2rem;color:${({theme})=>theme.colors.tealDark}}`;

const Feature = styled.div`display:grid;gap:22px;align-items:center;@media(min-width:900px){grid-template-columns:1.05fr .95fr}`;
const FeatureImg = styled.div`position:relative;border-radius:${({theme})=>theme.radius.lg};overflow:hidden;aspect-ratio:4/3;box-shadow:0 30px 70px rgba(0,0,0,.45);
  img{width:100%;height:100%;object-fit:cover}
  div{position:absolute;left:14px;bottom:14px;right:14px;padding:14px 16px;border-radius:${({theme})=>theme.radius.md};
    background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.34);backdrop-filter:blur(14px) saturate(1.5);color:#fff;font-weight:700}`;
const List = styled.ul`list-style:none;display:grid;gap:12px;margin-top:18px;
  li{padding:14px 16px;border-radius:${({theme})=>theme.radius.md};background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px)}
  b{color:${({theme})=>theme.colors.amber}}`;

const FormCard = styled.div`display:grid;gap:26px;border-radius:${({theme})=>theme.radius.lg};padding:26px;
  background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(18px) saturate(1.5);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 34px 80px rgba(0,0,0,.42);
  @media(min-width:900px){grid-template-columns:1fr 1fr;padding:38px}`;
const Field = styled.label`display:grid;gap:6px;font-weight:700;font-size:.9rem;margin-bottom:14px;
  input,select,textarea{padding:13px 14px;border-radius:${({theme})=>theme.radius.sm};border:1px solid rgba(255,255,255,.32);
    background:rgba(8,19,31,.42);color:#fff;outline:none}
  input:focus,select:focus,textarea:focus{border-color:${({theme})=>theme.colors.teal}}
  select option{color:#0B1B2A}`;
const Preview = styled.div`border-radius:${({theme})=>theme.radius.md};padding:20px;background:rgba(8,19,31,.55);border:1px solid rgba(255,255,255,.2);
  white-space:pre-wrap;font-size:.95rem;color:rgba(255,255,255,.94);align-self:start;
  h3{font-family:${({theme})=>theme.font.display};margin-bottom:12px;color:${({theme})=>theme.colors.amber}}`;

const Footer = styled.footer`padding:44px 20px 110px;text-align:center;background:#050D16;color:rgba(255,255,255,.78);font-size:.92rem;
  b{color:#fff}`;
const Float = styled.a`position:fixed;right:16px;bottom:16px;z-index:60;padding:15px 20px;border-radius:${({theme})=>theme.radius.md};
  background:#22C55E;color:#fff;font-weight:850;box-shadow:0 16px 40px rgba(34,197,94,.5)`;

export default function App() {
  const [loading, setLoading] = useState(true);
  const bg = useParallax();
  const [form, setForm] = useState({ name: '', partyType: 'Aniversário infantil', date: '', guests: '', message: '' });
  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Header>
        <Logo href="#inicio">LODAN <span>KIDS</span><small>ESPAÇO PARA EVENTOS</small></Logo>
        <HeaderCta href="#orcamento">Pedir orçamento</HeaderCta>
      </Header>
      <main id="inicio">
        <HeroWrap>
          <HeroBg ref={bg}><img src={media['dinossauro']} alt="Decoração de festa infantil no Espaço Lodan Kids, em Cotia" /></HeroBg>
          <HeroInner>
            <Badge>Agenda aberta em Cotia, SP</Badge>
            <H1>A festa que seu pequeno merece, <em>sem dor de cabeça</em></H1>
            <Sub>Salão completo de 250m², brinquedão, mobília fina e estrutura pronta. Você só chega e comemora.</Sub>
            <CtaRow>
              <Cta href="#orcamento">Pedir orçamento no WhatsApp</Cta>
              <Cta $ghost href="#galeria">Ver o espaço</Cta>
            </CtaRow>
            <Stats>
              <Stat><b>250m²</b><span>de salão</span></Stat>
              <Stat><b>80</b><span>convidados sentados</span></Stat>
              <Stat><b>3</b><span>pacotes pra escolher</span></Stat>
              <Stat><b>Cotia</b><span>Parque Rizzo II</span></Stat>
            </Stats>
          </HeroInner>
        </HeroWrap>

        <Marquee aria-hidden="true"><div>
          {[0,1].map((i) => <span key={i}>Aniversário infantil • Festa de 15 anos • Casamento • Chá de bebê • Formatura • Corporativo • Confraternização •&nbsp;</span>)}
        </div></Marquee>

        <Section id="galeria">
          <Wrap>
            <Kicker>Fotos reais do espaço</Kicker>
            <H2>Veja como sua festa pode ficar</H2>
            <Lead>Registros reais de festas que já aconteceram aqui, direto do Instagram do Lodan Kids.</Lead>
            <Gallery>
              <Shot $tall><img src={media['fazendinha']} alt="Decoração fazendinha no Lodan Kids" loading="lazy" width={900} height={1200} /><figcaption>Tema fazendinha</figcaption></Shot>
              <Shot $mirror><img src={media['brinquedao']} alt="Crianças na piscina de bolinhas do brinquedão" loading="lazy" width={1200} height={1200} /><figcaption>Brinquedão com piscina de bolinhas</figcaption></Shot>
              <Shot $tall><img src={media['pokemon']} alt="Festa temática Pokémon no Lodan Kids" loading="lazy" width={900} height={1200} /><figcaption>Festa temática completa</figcaption></Shot>
              <Shot $mirror><img src={media['dinossauro']} alt="Decoração dinossauro para festa de 1 aninho" loading="lazy" width={1200} height={1200} /><figcaption>1 aninho inesquecível</figcaption></Shot>
              <Shot><img src={media['tour']} alt="Salão do Lodan Kids com mesas e cadeiras" loading="lazy" width={540} height={960} /><figcaption>Salão amplo e climatizado</figcaption></Shot>
              <Shot $mirror $tall><img src={media['patrulha']} alt="Personagem vivo em festa no Lodan Kids" loading="lazy" width={900} height={1200} /><figcaption>Personagens vivos</figcaption></Shot>
              <Shot><img src={media['salao']} alt="Fachada do Espaço Lodan Kids em Cotia" loading="lazy" width={1200} height={1200} /><figcaption>Nossa fachada em Cotia</figcaption></Shot>
              <Shot $mirror $tall><img src={media['cha-bebe']} alt="Chá de bebê no Lodan Kids" loading="lazy" width={900} height={1200} /><figcaption>Chá de bebê</figcaption></Shot>
            </Gallery>
          </Wrap>
        </Section>

        <Section $light>
          <Wrap>
            <Kicker>Estrutura completa</Kicker>
            <H2>Tudo pronto pra você só comemorar</H2>
            <Lead>Do brinquedão ao fraldário, cada detalhe foi pensado pra família inteira aproveitar.</Lead>
            <Cards>
              <Card><div className="n">01</div><h3>Diversão garantida</h3><p>Brinquedão com piscina de bolinhas, escorregador e tombo legal para as crianças gastarem energia com segurança.</p></Card>
              <Card><div className="n">02</div><h3>Salão completo</h3><p>250m² para até 80 pessoas sentadas, mobília fina, bar ilha, som, microfone e tela de projeção para retrospectiva.</p></Card>
              <Card><div className="n">03</div><h3>Conforto pra família</h3><p>Cozinha completa equipada, banheiros amplos e fraldário completo para o conforto das mamães e dos bebês.</p></Card>
            </Cards>
          </Wrap>
        </Section>

        <Section>
          <Wrap>
            <Feature>
              <FeatureImg>
                <img src={media['quinze-anos']} alt="Debutante em festa de 15 anos no Lodan Kids" loading="lazy" width={640} height={1138} />
                <div>15 anos, casamento e formatura também têm lugar aqui</div>
              </FeatureImg>
              <div>
                <Kicker style={{ textAlign: 'left' }}>Muito além do infantil</Kicker>
                <H2 style={{ textAlign: 'left', marginLeft: 0 }}>Um espaço, todas as celebrações</H2>
                <List>
                  <li><b>Aniversário infantil e chá de bebê</b>, com brinquedão e temas que encantam.</li>
                  <li><b>Festa de 15 anos e casamento intimista</b>, para até 80 convidados com mobília fina.</li>
                  <li><b>Formatura, corporativo e confraternização</b>, com som e tela de projeção.</li>
                  <li><b>3 pacotes</b> para escolher o que cabe no seu momento, sem hora pra acabar.</li>
                </List>
              </div>
            </Feature>
          </Wrap>
        </Section>

        <Section id="orcamento">
          <Wrap>
            <Kicker>Orçamento rápido</Kicker>
            <H2>Garanta sua data na agenda</H2>
            <Lead>Preencha e envie. A mensagem chega prontinha no WhatsApp do Lodan Kids.</Lead>
            <FormCard>
              <form onSubmit={(e) => { e.preventDefault(); window.open(buildQuoteWhatsAppUrl(form), '_blank'); }}>
                <Field>Seu nome<input value={form.name} onChange={set('name')} placeholder="Como podemos te chamar?" /></Field>
                <Field>Tipo de festa
                  <select value={form.partyType} onChange={set('partyType')}>
                    {PARTY_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field>Data desejada<input type="date" value={form.date} onChange={set('date')} /></Field>
                <Field>Número de convidados<input inputMode="numeric" value={form.guests} onChange={set('guests')} placeholder="Ex.: 60" /></Field>
                <Field>Mensagem<textarea rows={3} value={form.message} onChange={set('message')} placeholder="Tema da festa, dúvidas, o que você imaginar" /></Field>
                <Cta as="button" type="submit" style={{ border: 0, cursor: 'pointer', width: '100%' }}>Enviar pedido no WhatsApp</Cta>
              </form>
              <Preview>
                <h3>Prévia da sua mensagem</h3>
                {buildQuoteMessage(form)}
              </Preview>
            </FormCard>
          </Wrap>
        </Section>

        <Section $light>
          <Wrap>
            <Kicker>Visite a gente</Kicker>
            <H2>Estamos em Cotia, pertinho de você</H2>
            <Lead>Estrada da Roselândia, 1960, Parque Rizzo II, Cotia, SP. Agende uma visita e conheça o espaço pessoalmente.</Lead>
            <CtaRow>
              <Cta href={MAPS} target="_blank" rel="noreferrer">Traçar rota no Google Maps</Cta>
              <Cta $ghost style={{ color: theme.colors.ink, borderColor: 'rgba(11,27,42,.3)', background: 'rgba(255,255,255,.7)' }}
                href={WA('Olá! Quero agendar uma visita ao Espaço Lodan Kids.')} target="_blank" rel="noreferrer">Agendar visita</Cta>
            </CtaRow>
            <Lead style={{ marginTop: 34 }}>
              O Lodan Kids faz parte do grupo Donizetti, que também oferece chácaras para temporada, festas e eventos em Ibiúna.
            </Lead>
          </Wrap>
        </Section>
      </main>
      <Footer>
        <b>Espaço para eventos Lodan Kids</b><br />
        Estrada da Roselândia, 1960, Parque Rizzo II, Cotia, SP<br />
        WhatsApp (11) 93905-3135 • thaina@donizetticred.com.br • @lodankids<br /><br />
        Prévia desenvolvida pela E.F Solutions
      </Footer>
      <Float href={WA('Olá! Quero um orçamento no Espaço Lodan Kids.')} target="_blank" rel="noreferrer">WhatsApp</Float>
      {loading && <div style={{ position: 'fixed', inset: 0, background: theme.colors.night, zIndex: 100 }} />}
    </ThemeProvider>
  );
}
