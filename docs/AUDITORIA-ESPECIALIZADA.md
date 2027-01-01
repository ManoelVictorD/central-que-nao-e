# Auditoria especializada - Central Que Nao E

| Area | Veredito | Evidencia |
|---|---|---|
| Produto | PASSA | Dor e entrega em docs/PRODUTO.md |
| Design | PASSA | Identidade propria em docs/DESIGN.md, screenshots do CI olhados |
| Seguranca | PASSA | THREAT-MODEL.md, CodeQL, Semgrep, Gitleaks, Trivy |
| Testes | PASSA | docs/MATRIZ-TESTES.md |
| Dados e frescor | PASSA | Fonte e data por regra, validade 2027-06-22 |

## Vereditos AUD-01 a AUD-09 (correção 31/12/2026, auditoria das 22:40)
Reauditoria sobre o HEAD publicado, com capturas olhadas e suíte local
conferida; auditor que reprova corrige na mesma passada.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Identidade de lista telefônica antiga em papel, selo vermelho de alerta, Courier nos títulos e Georgia no texto, tokens próprios em `docs/DESIGN.md`; folha de contato contra os irmãos do lote mostra arquétipo de jogo de cenas, sem gêmeo de layout |
| AUD-02 Layout visual | PASSA | Screenshot desktop 1440, tablet 768 e mobile 390 olhados em `tests/visual/resultado-*.png`: placar 600 de 600, cartões sem sobreposição, sem corte e sem overflow; rubrica item a item registrada nesta correção |
| AUD-03 UX/navegação | PASSA | Percurso exercitado das 6 cenas até o veredito nos 3 viewports, foco visível, alvos tocáveis de 44px e estados vazio e erro testados em `tests/ui.test.js` |
| AUD-04 Acessibilidade/performance | PASSA | Axe real no gate visual sem violação critical/serious, contraste AA do selo vermelho sobre papel, budget de performance medido em `scripts/performance-budget.mjs` e CLS travado por teste |
| AUD-05 Front-end/código | PASSA | Console zero no gate, zero innerHTML travado por `scripts/sem-innerhtml.mjs`, lint e typecheck reais, estado só das 6 respostas e dados extremos recusados por validação fechada |
| AUD-06 Back-end/segurança | N/A | Superfície inexistente: sem servidor, API nem banco; o jogo roda só no aparelho e nunca pede dado real |
| AUD-07 Full-stack/contratos | N/A | Superfície inexistente: sem integração front-back; contrato interno das 6 cenas validado em `tests/regras.test.js` |
| AUD-08 Arsenal/referências | PASSA | Cadeia referência, decisão e evidência em `docs/ESPECIALISTAS.md`: princípios de animação no ritmo de pressão das cenas, jogo legível sem som e Playwright no fluxo jogável |
| AUD-09 Cético independente | PASSA | Refutação tentada nesta correção: gabarito refeito à mão cena a cena (600), respostas de golpe zerando, fonte de 471.843 chaves conferida contra o comunicado de 22/12/2026 e segunda verificação das capturas sem defeito escondido |
