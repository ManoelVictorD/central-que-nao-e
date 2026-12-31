
// regras.js - nucleo do jogo Central Que Nao E.
import { REGRAS } from './dados.js';
function dataValida(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}
function diasEntre(deISO, ateISO) {
  return Math.round((Date.parse(`${ateISO}T12:00:00Z`) - Date.parse(`${deISO}T12:00:00Z`)) / 86400000);
}
function somarDias(iso, dias) {
  const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}
export function formatarData(iso) {
  if (!dataValida(iso)) return 'data nao informada';
  const [a, m, d] = iso.split('-'); return `${d}/${m}/${a}`;
}
const CENAS = [
  ['cena', 'desliga', 'Pix de seguranca nao existe', 'exposicao', 'Saber nome, CPF e conta nao prova ser o banco: esses dados foram justamente os expostos.'],
  ['codigo', 'nao-passa', 'Codigo e senha disfarcada', 'regra-ouro', 'Quem pede codigo quer entrar na sua conta com a sua ajuda.'],
  ['app', 'recusa', 'Acesso remoto entrega o aparelho', 'regra-ouro', 'Com a tela compartilhada, o golpista ve saldo, codigo e confirma transferencia.'],
  ['pressao', 'respira', 'Pressa e a arma do golpe', 'aviso-app', 'Urgencia fabricada impede conferir no canal oficial.'],
  ['numero', 'nada', 'Numero exibido pode ser falsificado', 'exposicao', 'Identificador de chamada nao e prova de identidade.'],
  ['depois', 'liga-cartao', 'Quem liga de volta e voce, no numero do cartao', 'regra-ouro', 'A regra de ouro troca a ligacao recebida pela ligacao feita por voce.'],
];
const PARCIAIS = { app: 'abre-app', pressao: 'pede-familia' };
export function validarEntrada(e) {
  if (!e || typeof e !== 'object') return ['Responda as seis cenas.'];
  const erros = [];
  for (const [campo] of CENAS) if (!e[campo]) erros.push('Responda todas as seis cenas da ligacao.');
  return [...new Set(erros)];
}
export function avaliar(entrada, hojeISO = '2026-12-27') {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  let pontos = 0; let acertos = 0;
  const sinais = CENAS.map(([campo, certa, titulo, regra, detalhe]) => {
    const v = entrada[campo];
    const parcial = PARCIAIS[campo] === v;
    if (v === certa) { pontos += 100; acertos += 1; }
    else if (parcial) { pontos += 50; }
    return {
      nivel: v === certa ? 'ok' : parcial ? 'atencao' : 'grave',
      titulo,
      detalhe: v === certa ? `Acerto. ${detalhe}` : parcial ? `Meio caminho seguro. ${detalhe}` : `Sinal perdido. ${detalhe}`,
      fonte: REGRAS[regra].fonte, dataFonte: REGRAS[regra].dataFonte,
    };
  });
  const patente = pontos >= 600 ? 'Olho de aguia da central' : pontos >= 450 ? 'Guardiao do cartao' : pontos >= 300 ? 'Aprendiz atento' : 'Treine de novo com a familia';
  return {
    ok: true, veredito: pontos >= 450 ? 'protegido' : 'treinar', rotulo: `${pontos} de 600 pontos - ${patente}`,
    tituloResumo: 'CENTRAL QUE NAO E - resultado do treino',
    resumo: `Voce acertou ${acertos} de 6 cenas. A regra que protege em todas: desligar e ligar por conta propria no numero do cartao.`,
    metricas: [
      { rotulo: 'Pontos', valor: String(pontos) },
      { rotulo: 'Cenas certas', valor: `${acertos} de 6` },
      { rotulo: 'Patente', valor: patente },
      { rotulo: 'Chaves expostas no caso', valor: '471.843' },
    ],
    sinais,
    listaConferencia: [
      'Desligar qualquer ligacao que peca Pix, codigo, senha ou instalacao.',
      'Ligar por conta propria no numero impresso no cartao.',
      'Conferir aviso oficial dentro do aplicativo, nunca por link recebido.',
      'Ensinar a regra de ouro para pai, mae e avos.',
    ],
    textoPronto: `Treinei contra a falsa central: ${pontos} de 600 pontos. A regra de ouro e desligar e ligar por conta propria no numero do cartao, mesmo quando quem liga ja sabe nome, CPF e conta.`,
    roteiro: [
      'Recebeu ligacao do banco pedindo acao urgente: desligue.',
      'Abra o aplicativo oficial por conta propria e confira avisos e extrato.',
      'Ligue no numero do cartao se restar duvida.',
      'Avise familiares que dados cadastrais expostos nao provam identidade.',
    ],
    alertas: [
      'Banco nao pede Pix de seguranca, codigo por SMS nem aplicativo de acesso remoto.',
      'O comunicado de 22/12/2026 nao expos senha nem saldo: quem pede isso quer roubar os dois.',
      'Personagens e valores do jogo sao ficticios.',
    ],
  };
}
