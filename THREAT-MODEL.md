# Modelo de ameacas - Central Que Nao E

## Superficie

Aplicacao estatica local (PWA) publicada no GitHub Pages. Nenhum dado do usuario sai do aparelho, nenhum servidor recebe formulario, nenhuma credencial e pedida. Nenhum dado real e pedido; as cenas usam nome e conta ficticios declarados.

## Ameacas consideradas

| Ameaca | Prevencao | Deteccao | Teste |
|---|---|---|---|
| XSS por texto colado ou importado | Renderizacao so com textContent, sem innerHTML com dado externo, CSP restritiva | Semgrep e CodeQL no CI | Testes de UI com marcacao hostil |
| Importacao malformada ou gigante | Tetos de tamanho, validacao de forma e de opcoes fechadas | Fuzz com seed fixo | Fuzz e testes de importacao |
| Link forjado mudando veredito | URL aceita so exemplo=1, nenhuma regra vem da URL | Teste estatico | Testes de parametros |
| Framing e clickjacking | Frame-buster em JS, registrado aqui porque Pages nao permite header | Gate visual | Teste estatico |
| Regra vencida exibida como atual | Frescor com validade e gate que falha ao vencer | Workflow diario de frescor | Teste de frescor |
| Vazamento por armazenamento local | So a conferencia salva pela pessoa, exportacao explicita | Revisao de codigo | Testes de store |
| Dependencia comprometida | Lockfile, auditoria, Dependabot, SBOM, actions pinadas por SHA | CI de seguranca | Workflows do repositorio |
| Copia nao autorizada do repositorio | Canary token A49 plantado, nunca acessado pela equipe | Alerta do canario | Workflow canary-trava |

- **Canary token (A49) plantado em 31/12/2026:** URL - https://r4jmgkjsgjm7p05rap5z0vf4v.canarytokens.com/

## Fora de escopo declarado

Jogo de treino com personagens e valores ficticios. Nunca informe senha, codigo ou CPF de verdade em ligacao recebida: desligue e ligue por conta propria no numero do cartao ou do aplicativo oficial.

## Catálogo A57 a A64 aplicado ao jogo da falsa central
A57 entrada validada: as seis respostas das cenas só aceitam as opções
fechadas de `src/lib/dados.js`, validadas em `src/lib/regras.js`.
A58 saída codificada: placar e relatório montam nós de texto, sem HTML
com resposta do jogador. A59 segredo fora do código: o jogo nunca pede
senha, código ou CPF de verdade e não guarda credencial alguma.
A60 dependência auditada: lockfile, Dependabot e auditoria no CI.
A61 log sem dado pessoal: nada sai do aparelho, sem telemetria.
A62 erro sem vazamento: resposta inválida vira lista de pendências em
linguagem comum. A63 limite de tamanho e taxa: sem servidor, o limite é
o próprio formulário fechado. A64 recuperação documentada: rollback da
publicação em `docs/RUNBOOK.md`.

## Matriz de testes por camada (A65)
Detalhe em `docs/MATRIZ-TESTES.md`; resumo conferido em 31/12/2026:
regras e placar em `tests/regras.test.js` (gabarito 600, golpe zera,
parcial 500), interface e estados em `tests/ui.test.js`, conteúdo
estático e frescor em `tests/static.test.js`, infraestrutura e gates em
`tests/infra.test.js`, antecipatórios metamórficos e golden em
`tests/antecipatorios.test.js`, fuzz, mutação Stryker, axe, console
silencioso e regressão visual nos 3 viewports no CI. GAP nomeado: sem
teste com leitor de tela real em aparelho físico; a camada fica com
dono (mantenedor) e prazo (próxima elevação), nunca dada como coberta
pelo axe sozinho.
