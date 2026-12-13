import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { utworzDaneDemo } from '../data/daneDemo';
import { wczytajDane, zapiszDane } from '../storage/magazyn';
import { DaneAplikacji } from '../types';

const DaneContext = createContext<DaneAplikacji | null>(null);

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

  return <DaneContext.Provider value={dane}>{children}</DaneContext.Provider>;
}

export function useDane(): DaneAplikacji {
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
