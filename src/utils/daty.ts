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
