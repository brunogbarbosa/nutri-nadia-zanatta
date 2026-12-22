# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente sem erros antes da entrega.
- Prints do hero em desktop (1440×900) e mobile (390×844) gerados e inspecionados visualmente (nav sem sombra/faixa escura no topo, rosto livre, CTA visível).
- A suíte completa de interface (Chromium, axe, capturas responsivas) roda no GitHub Actions via `.github/workflows/verify.yml`, com `scripts/verify-site.cjs` já adaptado aos dados da Nádia Zanatta (foto do hero, WhatsApp wa.me/5554981069530, Instagram @nutrinadiapzanatta e âncora `#nadia`).
- WhatsApp confirmado no link da bio do Instagram; modalidade de atendimento, CRN, endereço e valores não afirmados por não estarem confirmados nas fontes públicas.
