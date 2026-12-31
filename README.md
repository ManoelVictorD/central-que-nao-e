# Central Que Nao E

Jogo de ligacao simulada contra a falsa central que ja sabe nome, CPF e conta: seis cenas ramificadas, decisao sob pressao, placar por sinal reconhecido e a regra de ouro de desligar e ligar por conta propria no numero do cartao. Local, sem pedir dado real.

**Demo:** https://manoelvictord.github.io/central-que-nao-e/
**Repositorio:** https://github.com/ManoelVictorD/central-que-nao-e

## A dor

Banco Central comunicou em 22/12/2026 a exposicao de dados cadastrais ligados a 471.843 chaves Pix da Neon, com nome, CPF, instituicao, agencia, conta e chave, sem senha nem saldo. A falsa central usa esse conhecimento para parecer funcionario de verdade e pedir Pix de seguranca ou codigo.

## O que a ferramenta faz

Jogo com seis cenas de ligacao: em cada cena a pessoa escolhe a resposta, recebe o sinal explicado em linguagem simples e soma pontos por reconhecer pressao, pedido de codigo, Pix de seguranca, aplicativo de acesso remoto e numero que nao e do cartao. Placar, patente, revisao cena a cena e historico local.

## Numeros do caso, com recorte

- **471.843**: chaves Pix com dados cadastrais expostos
- **22/12/2026**: comunicacao do Banco Central
- **0**: senha ou saldo expostos no comunicado

Numero que a fonte nao publica aparece como nao publicado, nunca como zero inventado.

## Como usar

Abra a demo, responda o formulario e leia o veredito item por item, com fonte e data em cada item. Tudo roda no aparelho: sem cadastro, sem senha, sem coleta e sem envio de dado para servidor. Da para salvar a conferencia neste aparelho, exportar e importar em JSON, copiar o resumo e o texto pronto e imprimir.

## Rodar localmente

```bash
npm ci
npm run dev
npm test
npm run build
```

## Fontes e datas

- Banco Central, comunicado de 22/12/2026: exposicao de dados cadastrais ligados a 471.843 chaves Pix da Neon, incluindo nome, CPF, instituicao, agencia, conta e chave, sem senha nem saldo (conferido em 2026-12-22).
- Orientacao oficial de seguranca bancaria reforçada em dezembro de 2026: banco nao pede senha, codigo nem transferencia de seguranca por ligacao recebida; desligue e ligue por conta propria no numero do cartao (conferido em 2026-12-22).
- Aviso oficial sobre a exposicao e feito dentro do aplicativo da instituicao, conforme comunicado de 22/12/2026; ligacao pedindo transferencia ou codigo e golpe (conferido em 2026-12-22).

Frescor: dados conferidos em 2026-12-31, validos ate 2027-06-22. O gate de frescor falha ao vencer, para a fonte ser reconferida antes de seguir no ar como atual.

## Limites honestos

Jogo de treino com personagens e valores ficticios. Nunca informe senha, codigo ou CPF de verdade em ligacao recebida: desligue e ligue por conta propria no numero do cartao ou do aplicativo oficial.

## Seguranca

- Sem innerHTML com dado externo, sem eval, CSP restritiva e frame-buster.
- Entrada saneada, importacao com tetos e validacao, armazenamento local validado.
- **Canary token (A49) plantado em 31/12/2026:** URL - https://r4jmgkjsgjm7p05rap5z0vf4v.canarytokens.com/
- Detalhes em [THREAT-MODEL.md](THREAT-MODEL.md) e [SECURITY.md](SECURITY.md).

## Licenca

MIT. Veja [LICENSE](LICENSE).
