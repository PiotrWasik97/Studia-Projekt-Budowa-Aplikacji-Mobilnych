import { Wykonanie } from '../../types';
import { obliczSerie } from '../seria';

const DZIS = '2026-03-02';

function wpis(data: string, wykonano = true): Wykonanie {
  return { id: data, parentId: 'nawyk-1', data, wykonano };
}

describe('obliczSerie (BR-02)', () => {
  test('liczy kolejne dni z wykonaniem, także na przełomie miesięcy', () => {
    const wykonania = [wpis('2026-02-28'), wpis('2026-03-02'), wpis('2026-03-01')];
    expect(obliczSerie(wykonania, DZIS)).toBe(3);
  });

  test('brak dzisiejszego wpisu nie przerywa serii', () => {
    const wykonania = [wpis('2026-02-28'), wpis('2026-03-01')];
    expect(obliczSerie(wykonania, DZIS)).toBe(2);
  });

  test('pominięty dzień przerywa serię', () => {
    const wykonania = [wpis('2026-02-27'), wpis('2026-02-28'), wpis('2026-03-02')];
    expect(obliczSerie(wykonania, DZIS)).toBe(1);
  });

  test('wpis „nie wykonano” przerywa serię', () => {
    const wykonania = [wpis('2026-02-28'), wpis('2026-03-01'), wpis('2026-03-02', false)];
    expect(obliczSerie(wykonania, DZIS)).toBe(0);
  });

  test('brak wpisów oznacza serię równą 0', () => {
    expect(obliczSerie([], DZIS)).toBe(0);
  });
});
