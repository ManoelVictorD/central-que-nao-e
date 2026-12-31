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
