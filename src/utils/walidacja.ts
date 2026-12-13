import { Wykonanie } from '../types';
import { odczytajDate, pokazDate } from './daty';

export const MAKS_DLUGOSC_NAZWY = 60;

export type BledyNawyku = {
  nazwa?: string;
  dataStartu?: string;
};

// Sprawdza pola formularza. Pusty obiekt oznacza brak błędów.
// wykonaniaNawyku to istniejące wpisy edytowanego nawyku (dla nowego: pusta lista).
export function walidujNawyk(
  nazwa: string,
  dataStartu: string,
  wykonaniaNawyku: Wykonanie[],
): BledyNawyku {
  const bledy: BledyNawyku = {};

  const dlugosc = nazwa.trim().length;
  if (dlugosc === 0) {
    bledy.nazwa = 'Podaj nazwę nawyku.';
  } else if (dlugosc > MAKS_DLUGOSC_NAZWY) {
    bledy.nazwa = `Nazwa może mieć najwyżej ${MAKS_DLUGOSC_NAZWY} znaków.`;
  }

  const data = odczytajDate(dataStartu);
  if (!data) {
    bledy.dataStartu = 'Podaj istniejącą datę w formacie DD.MM.RRRR (lata 2000–2100).';
  } else {
    // Nawyk nie może zaczynać się później niż jego najstarszy wpis.
    const najstarszyWpis = wykonaniaNawyku.map((w) => w.data).sort()[0];
    if (najstarszyWpis && data > najstarszyWpis) {
      bledy.dataStartu = `Ten nawyk ma już wpis z dnia ${pokazDate(najstarszyWpis)}. Data startu nie może być późniejsza.`;
    }
  }

  return bledy;
}
