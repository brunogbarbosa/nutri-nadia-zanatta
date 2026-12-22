# Nádia Zanatta | Nutricionista funcional em Caxias do Sul

Site editorial de Nádia Pasqualon Zanatta (@nutrinadiapzanatta), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta a nutrição funcional com foco em emagrecimento, bariátrica, saúde metabólica e saúde da mulher — com a proposta de emagrecer sem viver de dieta —, o processo de agendamento pelo WhatsApp, respostas a dúvidas e o contato. Caxias do Sul (RS), conforme o perfil público dela.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- WhatsApp confirmado no link da bio do Instagram: +55 54 98106-9530 (wa.me/5554981069530). Todos os CTAs apontam para ele, com mensagem pré-preenchida.
- Nome, cidade, nutrição funcional e focos (emagrecimento, bariátrica, saúde metabólica, saúde da mulher) conforme nome e bio do perfil público.
- Modalidade de atendimento (presencial/on-line), CRN, endereço do consultório e valores NÃO confirmados nas fontes públicas — não afirmados no site.
- Paleta extraída das fotos públicas dela (carvão azulado #2b3038, ardósia #4a5563, dourado suave #d9b98a, bordô #7e2233 e marfim) — interpretação visual.
- Monograma "NZ" vetorial criado para este site (arco + NZ + ponto bordô); não é logo oficial — substituir pelo arquivo oficial se ela fornecer.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: modalidade, CRN, endereço, valores e textos antes da divulgação oficial.
