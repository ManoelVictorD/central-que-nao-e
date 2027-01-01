// Testes antecipatorios (A109): metamorfico e golden sobre o placar
// das 6 cenas. Metamorfico: trocar uma resposta certa por errada nunca
// aumenta o placar; golden: o gabarito e o pior caso ficam travados.
import { describe, it, expect } from 'vitest';
import { avaliar } from '../src/lib/regras.js';
import { EXEMPLO, OPCOES } from '../src/lib/dados.js';

const CAMPOS = Object.keys(OPCOES);

describe('antecipatorios metamorficos', () => {
  it('piorar qualquer cena nunca aumenta o placar', () => {
    const base = Number(avaliar(EXEMPLO, '2026-12-27').metricas[0].valor);
    for (const campo of CAMPOS) {
      for (const opcao of OPCOES[campo]) {
        const r = avaliar({ ...EXEMPLO, [campo]: opcao }, '2026-12-27');
        expect(Number(r.metricas[0].valor)).toBeLessThanOrEqual(base);
      }
    }
  });
  it('combinatorial: toda combinacao de respostas pontua entre 0 e 600', () => {
    let combinacoes = 0;
    const montar = (i, atual) => {
      if (i === CAMPOS.length) {
        combinacoes += 1;
        const r = avaliar(atual, '2026-12-27');
        const pontos = Number(r.metricas[0].valor);
        expect(pontos).toBeGreaterThanOrEqual(0);
        expect(pontos).toBeLessThanOrEqual(600);
        return;
      }
      for (const opcao of OPCOES[CAMPOS[i]]) montar(i + 1, { ...atual, [CAMPOS[i]]: opcao });
    };
    montar(0, {});
    expect(combinacoes).toBeGreaterThan(100);
  });
});

describe('golden do veredito', () => {
  it('gabarito dourado: 600 pontos e veredito protegido', () => {
    const r = avaliar(EXEMPLO, '2026-12-27');
    expect(r.metricas[0].valor).toBe('600');
    expect(r.veredito).toBe('protegido');
  });
  it('pior caso dourado: 0 pontos e veredito treinar', () => {
    const r = avaliar(
      { cena: 'transfere', codigo: 'passa', app: 'instala', pressao: 'corre', numero: 'prova', depois: 'retorna' },
      '2026-12-27',
    );
    expect(r.metricas[0].valor).toBe('0');
    expect(r.veredito).toBe('treinar');
  });
});
