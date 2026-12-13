import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { utworzDaneDemo } from './src/data/daneDemo';
import { wczytajDane, zapiszDane } from './src/storage/magazyn';
import { DaneAplikacji } from './src/types';

export default function App() {
  const [dane, setDane] = useState<DaneAplikacji | null>(null);
  const [komunikat, setKomunikat] = useState('');
  const [blad, setBlad] = useState(false);

  useEffect(() => {
    async function przygotujDane() {
      try {
        const zapisane = await wczytajDane();
        if (zapisane) {
          setDane(zapisane);
          setKomunikat('Dane wczytane z pamięci telefonu');
          return;
        }

        // Pierwsze uruchomienie: zapisujemy dane demonstracyjne.
        const demo = utworzDaneDemo();
        await zapiszDane(demo);
        setDane(demo);
        setKomunikat('Utworzono dane demonstracyjne');
      } catch {
        setBlad(true);
      }
    }

    przygotujDane();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>HabitTrack</Text>
      <Text style={styles.subtitle}>Twój dziennik nawyków</Text>

      {blad && (
        <Text style={styles.error}>Nie udało się wczytać lub zapisać danych.</Text>
      )}
      {!blad && !dane && <ActivityIndicator style={styles.info} />}
      {dane && (
        <View style={styles.info}>
          <Text style={styles.count}>Nawyki: {dane.nawyki.length}</Text>
          <Text style={styles.count}>Wykonania: {dane.wykonania.length}</Text>
          <Text style={styles.subtitle}>{komunikat}</Text>
        </View>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#666',
  },
  info: {
    marginTop: 32,
    alignItems: 'center',
  },
  count: {
    fontSize: 20,
  },
  error: {
    marginTop: 32,
    fontSize: 16,
    color: '#b00020',
    textAlign: 'center',
  },
});
