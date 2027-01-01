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

## Vereditos ESP-01 a ESP-21 (correção 31/12/2026)
Referência, decisão e evidência por departamento; N/A só por superfície
inexistente, nunca por improbabilidade.

| ID | Departamento | Veredito | Evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | Dor do comunicado do Banco Central de 22/12/2026 (471.843 chaves Pix da Neon) virando 6 cenas jogáveis com regra de ouro em `docs/PRODUTO.md` |
| ESP-02 | Arquitetura de software | PASSA | Núcleo puro em `src/lib/regras.js`, dados com fonte em `src/lib/dados.js`, UI separada em `src/ui.js`, sem servidor |
| ESP-03 | UX/UI/design system | PASSA | Lista telefônica em papel, selo vermelho, tokens em `docs/DESIGN.md`, estados completos |
| ESP-04 | Front-end | PASSA | Typecheck, console zero, textContent sem innerHTML, CSP restritiva |
| ESP-05 | Back-end/API | N/A | Sem servidor nem API: superfície inexistente |
| ESP-06 | Dados/BI | PASSA | Fonte e data por regra, validade 2027-06-22 com gate de frescor que reprova ao vencer |
| ESP-07 | Mobile | PASSA | Captura mobile 390 olhada, alvos de 44px, PWA instalável |
| ESP-08 | Desktop | N/A | Sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT/embarcado | N/A | Sem firmware nem hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | Pages, CI completo, uptime com issue de alerta, custo zero |
| ESP-11 | Segurança ofensiva | PASSA | Fuzz das respostas, dado hostil vira texto, cena de acesso remoto ensinando a recusar |
| ESP-12 | Segurança defensiva/AppSec | PASSA | Canário A49 plantado, CodeQL, Semgrep, Gitleaks e TruffleHog no CI |
| ESP-13 | Privacidade/LGPD | PASSA | Nenhum dado real pedido ou coletado; placar só neste aparelho |
| ESP-14 | QA/testes todas camadas | PASSA | Coverage com threshold, mutação Stryker, axe, regressão visual 3 viewports, antecipatórios metamórficos |
| ESP-15 | Performance | PASSA | Budget medido no gate, fontes auto-hospedadas com subset |
| ESP-16 | Acessibilidade | PASSA | Axe 0 critical/serious, foco visível, forced-colors com cores de sistema |
| ESP-17 | Código limpo/higiene | PASSA | Lint e typecheck reais, sem monolito de UI |
| ESP-18 | Documentação/DX | PASSA | Produto, design, matriz, runbook, SLO e esta tabela de especialistas |
| ESP-19 | Release/supply chain | PASSA | Lockfile com integrity, SBOM, Actions por SHA com actions.lock |
| ESP-20 | Observabilidade/registro | PASSA | Uptime, INCIDENT-RESPONSE e runbook específico, sem telemetria externa |
| ESP-21 | Dados/ML/IA | N/A | Sem modelo de ML nem conjunto de treino: superfície inexistente |
