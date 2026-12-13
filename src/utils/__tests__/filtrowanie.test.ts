import { Nawyk, Wykonanie } from '../../types';
import { filtrujNawyki, filtrujWykonania } from '../filtrowanie';

const nawyki: Nawyk[] = [
  { id: 'n1', nazwa: 'Spacer', czestotliwosc: 'tygodniowo', dataStartu: '2026-01-03' },
  { id: 'n2', nazwa: 'Ćwiczenia', czestotliwosc: 'codziennie', dataStartu: '2026-01-02' },
  { id: 'n3', nazwa: 'Czytanie', czestotliwosc: 'codziennie', dataStartu: '2026-01-01' },
];
const wykonania: Wykonanie[] = [
  { id: 'w1', parentId: 'n1', data: '2026-01-10', wykonano: true, notatka: 'Park' },
  { id: 'w2', parentId: 'n1', data: '2026-01-12', wykonano: false },
  { id: 'w3', parentId: 'n2', data: '2026-01-11', wykonano: true, notatka: 'W parku' },
];

const wszystkieNawyki = {
  szukane: '',
  czestotliwosc: null,
  sortowanie: 'nazwa' as const,
  rosnaco: true,
};
const wszystkieWykonania = { szukane: '', nawykId: null, wykonano: null, rosnaco: true };

const idki = (lista: { id: string }[]) => lista.map((element) => element.id);

describe('filtrujNawyki', () => {
  test('sortuje po nazwie według polskiego alfabetu', () => {
    expect(idki(filtrujNawyki(nawyki, wszystkieNawyki))).toEqual(['n3', 'n2', 'n1']);
  });

  test('sortuje po dacie malejąco', () => {
    const wynik = filtrujNawyki(nawyki, {
      ...wszystkieNawyki,
      sortowanie: 'data',
      rosnaco: false,
    });
    expect(idki(wynik)).toEqual(['n1', 'n2', 'n3']);
  });

  test('łączy wyszukiwanie z filtrem częstotliwości', () => {
    const opcje = { ...wszystkieNawyki, szukane: ' CZYT ' };
    expect(idki(filtrujNawyki(nawyki, { ...opcje, czestotliwosc: 'codziennie' }))).toEqual(['n3']);
    expect(filtrujNawyki(nawyki, { ...opcje, czestotliwosc: 'tygodniowo' })).toEqual([]);
  });
});

describe('filtrujWykonania', () => {
  test('sortuje po dacie w obu kierunkach', () => {
    expect(idki(filtrujWykonania(wykonania, wszystkieWykonania))).toEqual(['w1', 'w3', 'w2']);
    expect(
      idki(filtrujWykonania(wykonania, { ...wszystkieWykonania, rosnaco: false })),
    ).toEqual(['w2', 'w3', 'w1']);
  });

  test('filtruje po nawyku i stanie wykonania', () => {
    const wynik = filtrujWykonania(wykonania, {
      ...wszystkieWykonania,
      nawykId: 'n1',
      wykonano: false,
    });
    expect(idki(wynik)).toEqual(['w2']);
  });

  test('szuka w notatkach', () => {
    const wynik = filtrujWykonania(wykonania, { ...wszystkieWykonania, szukane: 'park' });
    expect(idki(wynik)).toEqual(['w1', 'w3']);
  });
});
