# Espaço Lodan Kids (prévia)

Prévia de site do Espaço para eventos Lodan Kids, em Cotia, SP. Feita com React, TypeScript, Vite e styled-components, na mesma arquitetura da prévia do Brazil Plus.

## Como rodar

```bash
npm install
npm run dev
```

## Testes e build

```bash
npm test
npm run build
```

## Estrutura

- `src/quote.ts`: lógica da mensagem de orçamento e da URL do WhatsApp, com teste em `src/quote.test.ts`.
- `src/components/Hero.tsx`: hero com parallax, arte em SVG e faixa de destaques.
- `src/components/Sections.tsx`: o espaço, tipos de festa, como funciona, localização e grupo Donizetti.
- `src/components/QuoteForm.tsx`: formulário de orçamento que monta a mensagem e abre o WhatsApp.
- `src/hooks/useReveal.ts`: hooks de scroll reveal e parallax.
- `index.html`: SEO, Open Graph e schema.org EventVenue.

## Dados usados

Somente dados confirmados: nome, Instagram @lodankids, endereço na Estrada da Roselândia, 1960, Parque Rizzo II, Cotia, SP, WhatsApp (11) 93905-3135, e-mail thaina@donizetticred.com.br e o grupo Donizetti. Capacidade, preços, horários e estrutura interna não foram inventados. Sem fotos reais acessíveis, a arte é toda em SVG e CSS próprios.

Prévia desenvolvida pela E.F Solutions. Sem deploy e sem push nesta etapa.
