import { Wykonanie } from '../types';
import { dodajDni } from './daty';

// BR-02: liczy, ile dni z rzędu nawyk był wykonany, idąc od dziś wstecz.
// Jeśli dzisiaj nie ma jeszcze wpisu, seria trwa i liczymy ją od wczoraj.
export function obliczSerie(wykonaniaNawyku: Wykonanie[], dzis: string): number {
  const maDzisiejszyWpis = wykonaniaNawyku.some((w) => w.data === dzis);
  const wykonaneDni = new Set(
    wykonaniaNawyku.filter((w) => w.wykonano).map((w) => w.data),
  );

  let dzien = maDzisiejszyWpis ? dzis : dodajDni(dzis, -1);
  let seria = 0;
  while (wykonaneDni.has(dzien)) {
    seria += 1;
    dzien = dodajDni(dzien, -1);
  }
  return seria;
}
