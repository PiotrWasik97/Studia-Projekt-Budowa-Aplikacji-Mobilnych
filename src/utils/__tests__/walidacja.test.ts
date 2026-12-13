import { Nawyk, Wykonanie } from '../../types';
import { powodBlokadyUsuniecia, walidujNawyk, walidujWykonanie } from '../walidacja';

const nawyki: Nawyk[] = [
  { id: 'n1', nazwa: 'Czytanie', czestotliwosc: 'codziennie', dataStartu: '2026-01-01' },
  { id: 'n2', nazwa: 'Bieganie', czestotliwosc: 'tygodniowo', dataStartu: '2026-01-01' },
];
const wykonania: Wykonanie[] = [
  { id: 'w1', parentId: 'n1', data: '2026-01-10', wykonano: true },
];

describe('jeden wpis dziennie (BR-01)', () => {
  test('pozwala dodać wpis w wolnym dniu', () => {
    expect(walidujWykonanie('n1', '11.01.2026', nawyki, wykonania)).toEqual({});
  });

  test('blokuje drugi wpis tego samego nawyku w tym samym dniu', () => {
    const bledy = walidujWykonanie('n1', '10.01.2026', nawyki, wykonania);
    expect(bledy.data).toContain('tylko jeden wpis dziennie');
  });

  test('pozwala dodać wpis innego nawyku w tym samym dniu', () => {
    expect(walidujWykonanie('n2', '10.01.2026', nawyki, wykonania)).toEqual({});
  });

  test('pozwala edytować wpis bez zmiany daty', () => {
    expect(walidujWykonanie('n1', '10.01.2026', nawyki, wykonania, 'w1')).toEqual({});
  });
});

describe('nazwa i data (BR-03)', () => {
  test('przyjmuje poprawny nawyk', () => {
    expect(walidujNawyk('Spacer', '01.01.2026', [])).toEqual({});
  });

  test('odrzuca pustą nazwę i nieistniejącą datę', () => {
    const bledy = walidujNawyk('   ', '31.02.2026', []);
    expect(bledy.nazwa).toBeDefined();
    expect(bledy.dataStartu).toBeDefined();
  });
});

describe('relacja nawyku i wpisów (BR-04)', () => {
  test('odrzuca wpis bez istniejącego nawyku', () => {
    expect(walidujWykonanie('brak', '11.01.2026', nawyki, wykonania).parentId).toBeDefined();
  });

  test('pozwala usunąć nawyk bez wpisów', () => {
    expect(powodBlokadyUsuniecia('n2', wykonania)).toBeNull();
  });

  test('blokuje usunięcie nawyku z wpisami', () => {
    expect(powodBlokadyUsuniecia('n1', wykonania)).not.toBeNull();
  });
});
