// Zamienia datę na tekst RRRR-MM-DD według czasu lokalnego telefonu.
export function formatujDate(data: Date): string {
  const rok = String(data.getFullYear()).padStart(4, '0');
  const miesiac = String(data.getMonth() + 1).padStart(2, '0');
  const dzien = String(data.getDate()).padStart(2, '0');
  return `${rok}-${miesiac}-${dzien}`;
}

export function dzisiaj(): string {
  return formatujDate(new Date());
}

// Dodaje dni do daty (liczba ujemna cofa datę).
export function dodajDni(data: string, liczbaDni: number): string {
  const [rok, miesiac, dzien] = data.split('-').map(Number);
  return formatujDate(new Date(rok, miesiac - 1, dzien + liczbaDni));
}

// Zamienia RRRR-MM-DD na format pokazywany użytkownikowi: DD.MM.RRRR.
export function pokazDate(data: string): string {
  const [rok, miesiac, dzien] = data.split('-');
  return `${dzien}.${miesiac}.${rok}`;
}

// Zamienia datę wpisaną jako DD.MM.RRRR na RRRR-MM-DD.
// Zwraca null, jeśli format jest zły albo taki dzień nie istnieje.
export function odczytajDate(tekst: string): string | null {
  const czesci = tekst.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (!czesci) {
    return null;
  }

  const dzien = Number(czesci[1]);
  const miesiac = Number(czesci[2]);
  const rok = Number(czesci[3]);
  if (rok < 2000 || rok > 2100) {
    return null;
  }

  // JavaScript zamienia np. 31 lutego na 3 marca, dlatego porównujemy wynik.
  const data = new Date(rok, miesiac - 1, dzien);
  if (data.getMonth() !== miesiac - 1 || data.getDate() !== dzien) {
    return null;
  }
  return formatujDate(data);
}
