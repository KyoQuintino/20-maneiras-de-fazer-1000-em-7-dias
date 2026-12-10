# 20 Maneiras de Fazer R$ 1.000,00 em 7 Dias

Landing page premium, cinematográfica e mobile-first para o e-book **“20 Maneiras de Fazer R$ 1.000,00 em 7 Dias — Guia Prático de Ideias para Gerar Renda Extra”**.

## O que está incluído

A página contém hero de vendas, capa visual gerada por IA, benefícios, mapa com as 20 ideias do e-book, mecanismo em quatro movimentos, seção de autor, placeholders honestos para depoimentos reais, oferta, bônus sugeridos, garantia, FAQ e CTAs de conversão.

O ativo visual principal está em `client/public/ebook-cover.png`. O preço, o link de checkout, os dados do autor, os depoimentos e as condições da garantia estão sinalizados como placeholders para atualização antes da publicação.

## Executar localmente

```bash
pnpm install
pnpm dev:static
```

Para validar o bundle de produção:

```bash
pnpm check
pnpm build:static
```

O preview local usa a porta `3000` por padrão. O projeto também preserva a estrutura React / Express / tRPC / Drizzle do starter WebDev para futuras integrações.

## Estrutura principal

- `client/src/pages/Home.tsx`: landing page e interações de FAQ/CTA.
- `client/src/index.css`: sistema visual, responsividade e animações.
- `client/public/ebook-cover.png`: capa do e-book.
- `client/public/manus-routes.json`: manifesto da rota pública.
- `app.config.ts`: identidade visual do projeto no WebDev.
- `TODO.md`: critérios e dados que ainda precisam ser preenchidos.
