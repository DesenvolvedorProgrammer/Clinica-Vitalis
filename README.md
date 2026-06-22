# Clínica Vitalis — Landing Page Premium

Projeto completo em **Next.js 15 + TypeScript + Tailwind CSS + Shadcn UI + Framer Motion + Lucide React + Next/Image + next/font**.

## Como rodar no VSCode

1. Extraia o `.zip`.
2. Abra a pasta `clinica-vitalis-site` no VSCode.
3. No terminal, rode:

```bash
npm install
npm run dev
```

4. Abra no navegador:

```txt
http://localhost:3000
```

## Estrutura

```txt
app/
  layout.tsx
  page.tsx
  globals.css

components/
  ui/
  layout/
  sections/
  shared/

lib/
  constants.ts
  data.ts
  seo.ts
  utils.ts
```

## Onde editar os dados da clínica

- Nome, endereço, telefone, WhatsApp e e-mail: `lib/constants.ts`
- Especialidades, médicos, depoimentos, FAQ e métricas: `lib/data.ts`
- SEO e Schema.org: `lib/seo.ts`

## Observações importantes

Este projeto usa dados fictícios. Antes de publicar:

- Substitua CRM, registros profissionais e nomes pelos dados reais.
- Confirme convênios e formas de atendimento.
- Troque links legais por páginas reais de Política de Privacidade e Termos.
- Conecte o formulário a um serviço real, CRM, e-mail ou WhatsApp.
- Valide as imagens e direitos de uso antes de produção.

As informações da página têm caráter informativo e não substituem avaliação profissional.

## Atualização visual premium

Esta versão inclui uma revisão de direção de arte para evitar repetição excessiva de seções brancas. Foram adicionados fundos alternados em sage, linen quente, grids clínicos sutis, faixas diagonais discretas e cards translúcidos com bordas suaves. As classes principais ficam em `app/globals.css` e podem ser reutilizadas em novas seções.
