// dados.js - fatos, fontes e validade de Central Que Nao E.
// Cada regra carrega fonte e data. validoAte e a marca de frescor: o
// teste de frescor falha quando a data passa. Numero que a fonte nao
// publica nao e inventado.
export const FRESCOR = { atualizadoEm: '2026-12-31', validoAte: "2027-06-22" };
export const REGRAS = {
  exposicao: { fonte: "Banco Central, comunicado de 22/12/2026: exposicao de dados cadastrais ligados a 471.843 chaves Pix da Neon, incluindo nome, CPF, instituicao, agencia, conta e chave, sem senha nem saldo", dataFonte: "2026-12-22" },
  "regra-ouro": { fonte: "Orientacao oficial de seguranca bancaria reforçada em dezembro de 2026: banco nao pede senha, codigo nem transferencia de seguranca por ligacao recebida; desligue e ligue por conta propria no numero do cartao", dataFonte: "2026-12-22" },
  "aviso-app": { fonte: "Aviso oficial sobre a exposicao e feito dentro do aplicativo da instituicao, conforme comunicado de 22/12/2026; ligacao pedindo transferencia ou codigo e golpe", dataFonte: "2026-12-22" }
};
export const OPCOES = {
  "cena": [
    "desliga",
    "transfere",
    "confirma"
  ],
  "codigo": [
    "nao-passa",
    "passa",
    "print"
  ],
  "app": [
    "recusa",
    "instala",
    "abre-app"
  ],
  "pressao": [
    "respira",
    "corre",
    "pede-familia"
  ],
  "numero": [
    "nada",
    "prova",
    "quase"
  ],
  "depois": [
    "liga-cartao",
    "retorna",
    "espera"
  ]
};
export const ROTULOS_OPCAO = {
  "cena": {
    "desliga": "Desligo e ligo no numero do cartao",
    "transfere": "Transfiro para a conta segura indicada",
    "confirma": "Confirmo os dados para provar que sou eu"
  },
  "codigo": {
    "nao-passa": "Nao passo codigo nenhum e desligo",
    "passa": "Passo o codigo, pois chegou do banco",
    "print": "Mando print da tela para ajudar"
  },
  "app": {
    "recusa": "Recuso e desligo",
    "instala": "Instalo, a pessoa sabe meus dados",
    "abre-app": "Abro meu aplicativo oficial sozinho, sem compartilhar tela"
  },
  "pressao": {
    "respira": "Respiro, desligo e confiro no aplicativo oficial",
    "corre": "Decido rapido para nao perder o dinheiro",
    "pede-familia": "Chamo um familiar para decidir comigo, sem transferir"
  },
  "numero": {
    "nada": "Nada: numero pode ser falsificado",
    "prova": "Prova que e o banco",
    "quase": "Quase prova, se souber meu CPF"
  },
  "depois": {
    "liga-cartao": "Ligar por conta propria no numero do cartao",
    "retorna": "Retornar para o numero que ligou",
    "espera": "Esperar ligarem de novo"
  }
};
export const CAMPOS_TEXTO = [];
export const EXEMPLO = {
  "cena": "desliga",
  "codigo": "nao-passa",
  "app": "recusa",
  "pressao": "respira",
  "numero": "nada",
  "depois": "liga-cartao"
};
export const AVISO = "Jogo de treino com personagens e valores ficticios. Nunca informe senha, codigo ou CPF de verdade em ligacao recebida: desligue e ligue por conta propria no numero do cartao ou do aplicativo oficial.";
