# Runbook de operação: Central Que Não É

Jogo de ligação simulada contra a falsa central, publicado como página
estática. Operar aqui é proteger duas coisas: a regra de ouro nunca pode
sair errada (desligar e ligar por conta própria no número do cartão) e
nenhuma cena pode ensinar o comportamento que o golpe quer.

## Subida e publicação
A subida é pelo workflow de Pages a cada push na `main`, depois do CI
verde. Antes de publicar mudança de cena ou de fonte, rode `npm test` e
confira o gabarito de 600 pontos em `tests/regras.test.js`; depois do
deploy, abra a página como jogador, jogue as 6 cenas até o veredito e
confira título e placar. Build local de conferência: `npm run build` e
`node scripts/serve.mjs dist 4173`.

## Saúde e sinais
Saúde é o uptime do Pages abrindo issue se cair, o gate de frescor com
validade até 2027-06-22 e o CI verde no HEAD. Sinal de doença de
conteúdo: fonte vencida, cena ensinando a passar código ou placar
divergindo do gabarito. Métrica que importa é correção do veredito, não
visita: sem telemetria externa por desenho.

## Diagnóstico de incidente
Página fora do ar: confira o run de Pages e o uptime antes de mexer em
código. Placar errado: reproduza com `npm test -- tests/regras.test.js`
e compare cena a cena com `src/lib/dados.js`. Captura visual divergente:
rode o gate visual e olhe o diff em `tests/visual/` antes de atualizar
baseline; baseline só muda com revisão visual registrada. Alerta do
canário A49 é incidente de cópia indevida: nunca acesse a URL, registre
e siga `INCIDENT-RESPONSE.md`.

## Rollback
Rollback é republicar o commit anterior conhecido bom: `git revert` do
commit suspeito na `main`, sem reescrever histórico, CI verde, deploy e
conferência jogando as 6 cenas ao vivo. Se o defeito for uma cena
ensinando errado, o rollback vem antes de qualquer correção fina, porque
treino errado publicado ensina o golpe. Procedimento exercitado em
31/12/2026 contra a suíte: inverter o gabarito de uma cena reprova
`tests/regras.test.js` na hora.

## Escalação e contatos
Mantenedor: Manoel Victor Duarte. Falha de regra ou de fonte vira issue
pública com a cena e a fonte conferida; relato de segurança pelo canal
privado de `SECURITY.md`. Escalação: conteúdo ensinando errado é
contenção imediata com rollback; página fora do ar segue o uptime;
dúvida de fonte nova espera conferência com data antes de entrar.
Ciência registrada em até 7 dias, com dono e prazo na issue.
