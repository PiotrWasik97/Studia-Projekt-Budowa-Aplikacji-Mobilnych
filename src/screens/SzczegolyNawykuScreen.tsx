import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Button, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDane } from '../context/DaneContext';
import { KOLORY } from '../kolory';
import { RootStackParamList } from '../navigation/types';
import { NAZWY_CZESTOTLIWOSCI } from '../utils/czestotliwosc';
import { dzisiaj, pokazDate } from '../utils/daty';
import { obliczSerie } from '../utils/seria';
import { powodBlokadyUsuniecia } from '../utils/walidacja';

type Props = NativeStackScreenProps<RootStackParamList, 'SzczegolyNawyku'>;

export default function SzczegolyNawykuScreen({ navigation, route }: Props) {
  const { nawyki, wykonania, usunNawyk } = useDane();
  const nawyk = nawyki.find((n) => n.id === route.params.nawykId);

  if (!nawyk) {
    return <Text style={styles.missing}>Nie znaleziono nawyku.</Text>;
  }

  // Wpisy tego nawyku, od najnowszego do najstarszego.
  const historia = wykonania
    .filter((w) => w.parentId === nawyk.id)
    .sort((a, b) => b.data.localeCompare(a.data));

  const seria = obliczSerie(historia, dzisiaj());

  async function usun(id: string) {
    navigation.goBack();
    try {
      await usunNawyk(id);
    } catch {
      Alert.alert('Błąd', 'Nie udało się usunąć nawyku. Spróbuj ponownie.');
    }
  }

  function zapytajOUsuniecie(id: string, nazwa: string) {
    const powod = powodBlokadyUsuniecia(id, wykonania);
    if (powod) {
      Alert.alert('Nie można usunąć nawyku', powod);
      return;
    }

    Alert.alert('Usunąć nawyk?', `Nawyk „${nazwa}” zostanie trwale usunięty.`, [
      { text: 'Anuluj', style: 'cancel' },
      { text: 'Usuń', style: 'destructive', onPress: () => usun(id) },
    ]);
  }

  return (
    <FlatList
      data={historia}
      keyExtractor={(wykonanie) => wykonanie.id}
      contentContainerStyle={styles.container}
      ListHeaderComponent={
        <View>
          <Text style={styles.name}>{nawyk.nazwa}</Text>
          <Text style={styles.label}>Częstotliwość</Text>
          <Text style={styles.value}>{NAZWY_CZESTOTLIWOSCI[nawyk.czestotliwosc]}</Text>
          <Text style={styles.label}>Data startu</Text>
          <Text style={styles.value}>{pokazDate(nawyk.dataStartu)}</Text>
          {nawyk.czestotliwosc === 'codziennie' && (
            <View style={styles.streak}>
              <Text style={styles.streakLabel}>Bieżąca seria</Text>
              <Text style={styles.streakValue}>
                🔥 {seria} {seria === 1 ? 'dzień' : 'dni'}
              </Text>
            </View>
          )}
          <View style={styles.sectionRow}>
            <Text style={styles.section}>Historia wykonań</Text>
            <Button
              color={KOLORY.glowny}
              title="Dodaj wpis"
              onPress={() => navigation.navigate('FormularzWykonania', { nawykId: nawyk.id })}
            />
          </View>
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() => navigation.navigate('SzczegolyWykonania', { wykonanieId: item.id })}
        >
          <View style={styles.row}>
            <Text style={styles.date}>{pokazDate(item.data)}</Text>
            <Text style={item.wykonano ? styles.done : styles.notDone}>
              {item.wykonano ? '✓ Wykonano' : '✗ Nie wykonano'}
            </Text>
          </View>
          {item.notatka && (
            <Text style={styles.note} numberOfLines={1}>
              {item.notatka}
            </Text>
          )}
        </Pressable>
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>Brak wpisów. Ten nawyk nie ma jeszcze historii.</Text>
      }
      ListFooterComponent={
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.deleteButton, pressed && styles.cardPressed]}
          onPress={() => zapytajOUsuniecie(nawyk.id, nawyk.nazwa)}
        >
          <Text style={styles.deleteText}>Usuń nawyk</Text>
        </Pressable>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 10,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  label: {
    marginTop: 16,
    fontSize: 14,
    color: KOLORY.tekstDrugorzedny,
  },
  value: {
    marginTop: 2,
    fontSize: 18,
  },
  streak: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: KOLORY.seriaTlo,
  },
  streakLabel: {
    fontSize: 14,
    color: KOLORY.seria,
  },
  streakValue: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: 'bold',
    color: KOLORY.seria,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 28,
  },
  section: {
    fontSize: 20,
    fontWeight: '600',
  },
  card: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: KOLORY.powierzchnia,
  },
  cardPressed: {
    opacity: 0.6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  date: {
    fontSize: 16,
    fontWeight: '600',
  },
  done: {
    fontSize: 14,
    color: KOLORY.sukces,
  },
  notDone: {
    fontSize: 14,
    color: KOLORY.blad,
  },
  note: {
    marginTop: 4,
    fontSize: 14,
    color: KOLORY.tekstDrugorzedny,
  },
  empty: {
    paddingVertical: 24,
    fontSize: 16,
    color: KOLORY.tekstDrugorzedny,
    textAlign: 'center',
  },
  deleteButton: {
    marginTop: 32,
    alignItems: 'center',
    padding: 14,
    borderWidth: 1,
    borderColor: KOLORY.blad,
    borderRadius: 10,
  },
  deleteText: {
    color: KOLORY.blad,
    fontSize: 16,
    fontWeight: '600',
  },
  missing: {
    padding: 24,
    fontSize: 16,
    textAlign: 'center',
  },
});
