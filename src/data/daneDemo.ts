import { randomUUID } from 'expo-crypto';
import { DaneAplikacji, Nawyk, Wykonanie } from '../types';
import { dodajDni, dzisiaj } from '../utils/daty';

// Fikcyjne dane pokazywane przy pierwszym uruchomieniu aplikacji.
export function utworzDaneDemo(): DaneAplikacji {
  const dzis = dzisiaj();

  const czytanie: Nawyk = {
    id: randomUUID(),
    nazwa: 'Czytanie książki',
    czestotliwosc: 'codziennie',
    dataStartu: dodajDni(dzis, -14),
  };
  const woda: Nawyk = {
    id: randomUUID(),
    nazwa: 'Picie wody',
    czestotliwosc: 'codziennie',
    dataStartu: dodajDni(dzis, -7),
  };
  const bieganie: Nawyk = {
    id: randomUUID(),
    nazwa: 'Bieganie',
    czestotliwosc: 'tygodniowo',
    dataStartu: dodajDni(dzis, -30),
  };
  const medytacja: Nawyk = {
    id: randomUUID(),
    nazwa: 'Medytacja',
    czestotliwosc: 'codziennie',
    dataStartu: dzis,
  };

  function wpis(
    nawyk: Nawyk,
    ileDniTemu: number,
    wykonano: boolean,
    notatka?: string,
  ): Wykonanie {
    return {
      id: randomUUID(),
      parentId: nawyk.id,
      data: dodajDni(dzis, -ileDniTemu),
      wykonano,
      notatka,
    };
  }

  return {
    nawyki: [czytanie, woda, bieganie, medytacja],
    wykonania: [
      wpis(czytanie, 1, true, 'Dwa rozdziały'),
      wpis(czytanie, 2, true),
      wpis(czytanie, 3, true, '20 stron przed snem'),
      wpis(czytanie, 4, false, 'Zabrakło czasu'),
      wpis(czytanie, 5, true),
      wpis(woda, 0, true, '2 litry'),
      wpis(woda, 1, true),
      wpis(bieganie, 3, true, '5 km w parku'),
      wpis(bieganie, 10, true),
      wpis(bieganie, 17, false, 'Padał deszcz'),
    ],
  };
}
