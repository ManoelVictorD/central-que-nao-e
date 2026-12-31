
import { describe, it, expect } from 'vitest';
import { avaliar, validarEntrada, formatarData } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';
import { normalizarEntrada } from '../src/lib/validators.js';
import { montarRelatorio } from '../src/lib/relatorio.js';
describe('central', () => {
  it('gabarito faz 600 pontos', () => {
    const r = avaliar(EXEMPLO, '2026-12-27');
    expect(r.ok).toBe(true); expect(r.metricas[0].valor).toBe('600');
    expect(r.veredito).toBe('protegido');
  });
  it('respostas de golpe zeram e mandam treinar', () => {
    const r = avaliar({ cena: 'transfere', codigo: 'passa', app: 'instala', pressao: 'corre', numero: 'prova', depois: 'retorna' });
    expect(r.metricas[0].valor).toBe('0'); expect(r.veredito).toBe('treinar');
    expect(r.sinais.every((s) => s.nivel === 'grave')).toBe(true);
  });
  it('parcial pontua metade', () => {
    const r = avaliar({ ...EXEMPLO, app: 'abre-app', pressao: 'pede-familia' });
    expect(r.metricas[0].valor).toBe('500');
  });
  it('validacao e datas', () => {
    expect(validarEntrada({}).length).toBeGreaterThan(0);
    expect(avaliar(null).ok).toBe(false);
    expect(formatarData('2026-12-22')).toBe('22/12/2026');
    expect(normalizarEntrada(EXEMPLO)).toEqual(EXEMPLO);
    expect(montarRelatorio(EXEMPLO, avaliar(EXEMPLO))).toContain('CENTRAL QUE NAO E');
  });
});
