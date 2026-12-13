import { Nawyk, Wykonanie } from '../types';
import { dzisiaj, odczytajDate, pokazDate } from './daty';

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

export const MAKS_DLUGOSC_NOTATKI = 200;

export type BledyWykonania = {
  parentId?: string;
  data?: string;
};

// Sprawdza wpis przed zapisem.
// wykonanieId podajemy przy edycji, żeby wpis nie był porównywany sam ze sobą.
export function walidujWykonanie(
  parentId: string | undefined,
  dataTekst: string,
  nawyki: Nawyk[],
  wykonania: Wykonanie[],
  wykonanieId?: string,
): BledyWykonania {
  const bledy: BledyWykonania = {};

  // BR-04: wpis musi należeć do istniejącego nawyku.
  const nawyk = nawyki.find((n) => n.id === parentId);
  if (!nawyk) {
    bledy.parentId = 'Wybierz nawyk.';
  }

  const data = odczytajDate(dataTekst);
  if (!data) {
    bledy.data = 'Podaj istniejącą datę w formacie DD.MM.RRRR (lata 2000–2100).';
  } else if (data > dzisiaj()) {
    bledy.data = 'Data wpisu nie może być z przyszłości.';
  } else if (nawyk && data < nawyk.dataStartu) {
    bledy.data = `Ten nawyk zaczyna się ${pokazDate(nawyk.dataStartu)}. Wpis nie może być wcześniejszy.`;
  } else if (
    // BR-01: najwyżej jeden wpis na dzień dla jednego nawyku.
    wykonania.some((w) => w.parentId === parentId && w.data === data && w.id !== wykonanieId)
  ) {
    bledy.data = `Ten nawyk ma już wpis z dnia ${pokazDate(data)}. Możesz dodać tylko jeden wpis dziennie.`;
  }

  return bledy;
}

// BR-04: nawyku z wpisami nie można usunąć.
// Zwraca powód blokady albo null, jeśli usunięcie jest dozwolone.
export function powodBlokadyUsuniecia(nawykId: string, wykonania: Wykonanie[]): string | null {
  const liczbaWpisow = wykonania.filter((w) => w.parentId === nawykId).length;
  if (liczbaWpisow === 0) {
    return null;
  }
  return `Ten nawyk ma powiązane wpisy (liczba: ${liczbaWpisow}). Najpierw usuń je z historii wykonań.`;
}
