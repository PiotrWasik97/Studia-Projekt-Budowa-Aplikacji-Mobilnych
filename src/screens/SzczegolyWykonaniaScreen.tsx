import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useDane } from '../context/DaneContext';
import { KOLORY } from '../kolory';
import { RootStackParamList } from '../navigation/types';
import { pokazDate } from '../utils/daty';

type Props = NativeStackScreenProps<RootStackParamList, 'SzczegolyWykonania'>;

export default function SzczegolyWykonaniaScreen({ navigation, route }: Props) {
  const { nawyki, wykonania, usunWykonanie } = useDane();
  const wykonanie = wykonania.find((w) => w.id === route.params.wykonanieId);
  const nawyk = nawyki.find((n) => n.id === wykonanie?.parentId);

  if (!wykonanie || !nawyk) {
    return <Text style={styles.missing}>Nie znaleziono wpisu.</Text>;
  }

  async function usun(id: string) {
    navigation.goBack();
    try {
      await usunWykonanie(id);
    } catch {
      Alert.alert('Błąd', 'Nie udało się usunąć wpisu. Spróbuj ponownie.');
    }
  }

  function zapytajOUsuniecie(id: string, data: string) {
    Alert.alert('Usunąć wpis?', `Wpis z dnia ${pokazDate(data)} zostanie trwale usunięty.`, [
      { text: 'Anuluj', style: 'cancel' },
      { text: 'Usuń', style: 'destructive', onPress: () => usun(id) },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.name}>{nawyk.nazwa}</Text>
      <Text style={styles.label}>Data</Text>
      <Text style={styles.value}>{pokazDate(wykonanie.data)}</Text>
      <Text style={styles.label}>Wykonano</Text>
      <Text style={styles.value}>{wykonanie.wykonano ? 'Tak' : 'Nie'}</Text>
      <Text style={styles.label}>Notatka</Text>
      <Text style={styles.value}>{wykonanie.notatka || 'Brak notatki'}</Text>
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.deleteButton, pressed && styles.deletePressed]}
        onPress={() => zapytajOUsuniecie(wykonanie.id, wykonanie.data)}
      >
        <Text style={styles.deleteText}>Usuń wpis</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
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
  deletePressed: {
    opacity: 0.6,
  },
  missing: {
    padding: 24,
    fontSize: 16,
    textAlign: 'center',
  },
});
