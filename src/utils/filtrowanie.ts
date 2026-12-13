import { Czestotliwosc, Nawyk, Wykonanie } from '../types';

export type SortowanieNawykow = 'nazwa' | 'data';

// Wyszukiwanie nie zwraca uwagi na wielkość liter i spacje na końcach.
function zawiera(tekst: string, szukane: string): boolean {
  return tekst.toLowerCase().includes(szukane.trim().toLowerCase());
}

export function filtrujNawyki(
  nawyki: Nawyk[],
  opcje: {
    szukane: string;
    czestotliwosc: Czestotliwosc | null; // null oznacza wszystkie
    sortowanie: SortowanieNawykow;
    rosnaco: boolean;
  },
): Nawyk[] {
  const kierunek = opcje.rosnaco ? 1 : -1;

  return nawyki
    .filter((n) => zawiera(n.nazwa, opcje.szukane))
    .filter((n) => opcje.czestotliwosc === null || n.czestotliwosc === opcje.czestotliwosc)
    .sort((a, b) => {
      const wynik =
        opcje.sortowanie === 'nazwa'
          ? a.nazwa.localeCompare(b.nazwa, 'pl')
          : a.dataStartu.localeCompare(b.dataStartu);
      return wynik * kierunek;
    });
}

export function filtrujWykonania(
  wykonania: Wykonanie[],
  opcje: {
    szukane: string;
    nawykId: string | null; // null oznacza wszystkie
    wykonano: boolean | null; // null oznacza wszystkie
    rosnaco: boolean;
  },
): Wykonanie[] {
  const kierunek = opcje.rosnaco ? 1 : -1;

  return wykonania
    .filter((w) => zawiera(w.notatka ?? '', opcje.szukane))
    .filter((w) => opcje.nawykId === null || w.parentId === opcje.nawykId)
    .filter((w) => opcje.wykonano === null || w.wykonano === opcje.wykonano)
    .sort((a, b) => a.data.localeCompare(b.data) * kierunek);
}
