import { randomUUID } from 'expo-crypto';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { utworzDaneDemo } from '../data/daneDemo';
import { wczytajDane, zapiszDane } from '../storage/magazyn';
import { DaneAplikacji, Nawyk } from '../types';

type DaneContextValue = DaneAplikacji & {
  dodajNawyk: (nawyk: Omit<Nawyk, 'id'>) => Promise<void>;
  edytujNawyk: (nawyk: Nawyk) => Promise<void>;
};

const DaneContext = createContext<DaneContextValue | null>(null);

// Wczytuje dane przy starcie i udostępnia je wszystkim ekranom.
export function DaneProvider({ children }: { children: ReactNode }) {
  const [dane, setDane] = useState<DaneAplikacji | null>(null);
  const [blad, setBlad] = useState(false);

  useEffect(() => {
    async function przygotujDane() {
      try {
        const zapisane = await wczytajDane();
        if (zapisane) {
          setDane(zapisane);
          return;
        }

        // Pierwsze uruchomienie: zapisujemy dane demonstracyjne.
        const demo = utworzDaneDemo();
        await zapiszDane(demo);
        setDane(demo);
      } catch {
        setBlad(true);
      }
    }

    przygotujDane();
  }, []);

  if (blad) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Nie udało się wczytać lub zapisać danych.</Text>
      </View>
    );
  }

  if (!dane) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const { nawyki, wykonania } = dane;

  // Najpierw zapis w telefonie, potem zmiana na ekranie.
  // Dzięki temu ekran nigdy nie pokazuje czegoś, co się nie zapisało.
  async function zapisz(noweDane: DaneAplikacji) {
    await zapiszDane(noweDane);
    setDane(noweDane);
  }

  async function dodajNawyk(nawyk: Omit<Nawyk, 'id'>) {
    await zapisz({ nawyki: [...nawyki, { id: randomUUID(), ...nawyk }], wykonania });
  }

  async function edytujNawyk(nawyk: Nawyk) {
    await zapisz({
      nawyki: nawyki.map((n) => (n.id === nawyk.id ? nawyk : n)),
      wykonania,
    });
  }

  return (
    <DaneContext.Provider value={{ nawyki, wykonania, dodajNawyk, edytujNawyk }}>
      {children}
    </DaneContext.Provider>
  );
}

export function useDane(): DaneContextValue {
  const dane = useContext(DaneContext);
  if (!dane) {
    throw new Error('useDane musi być użyte wewnątrz DaneProvider.');
  }
  return dane;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  error: {
    fontSize: 16,
    color: '#b00020',
    textAlign: 'center',
  },
});
