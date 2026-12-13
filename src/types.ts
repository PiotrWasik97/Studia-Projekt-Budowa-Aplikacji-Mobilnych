export type Czestotliwosc = 'codziennie' | 'tygodniowo' | 'miesiecznie';

// Daty zapisujemy jako tekst RRRR-MM-DD, np. "2026-12-13".
export type Nawyk = {
  id: string;
  nazwa: string;
  czestotliwosc: Czestotliwosc;
  dataStartu: string;
};

export type Wykonanie = {
  id: string;
  parentId: string; // id nawyku, do którego należy wpis
  data: string;
  wykonano: boolean;
  notatka?: string;
};

export type DaneAplikacji = {
  nawyki: Nawyk[];
  wykonania: Wykonanie[];
};
