# Especialistas - Central Que Nao E

| Area | Veredito | Evidencia |
|---|---|---|
| Produto e requisitos | PASSA | docs/PRODUTO.md |
| Arquitetura | PASSA | docs/architecture.md |
| UX e design | PASSA | docs/DESIGN.md |
| Seguranca e privacidade | PASSA | THREAT-MODEL.md, PRIVACY.md |
| Testes e qualidade | PASSA | docs/MATRIZ-TESTES.md |
| Dados | PASSA | Fonte, data e frescor por regra |
| Operacao | PASSA | docs/RUNBOOK.md, docs/SLO.md |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| dylantarre/animation-principles (A108, 31/12) | ritmo de cena com pressao crescente e respiro na regra de ouro | seis cenas em src/lib/regras.js |
| pixijs/sound (A108, 31/12) | jogo legivel sem som, decisao visual | cenas em texto com placar, sem dependencia de audio |
| microsoft/playwright (arsenal, testes) | fluxo jogavel conferido em navegador real | gate visual do CI |
