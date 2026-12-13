import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useDane } from '../context/DaneContext';
import { RootStackParamList } from '../navigation/types';
import { pokazDate } from '../utils/daty';

type Props = NativeStackScreenProps<RootStackParamList, 'SzczegolyWykonania'>;

export default function SzczegolyWykonaniaScreen({ route }: Props) {
  const { nawyki, wykonania } = useDane();
  const wykonanie = wykonania.find((w) => w.id === route.params.wykonanieId);
  const nawyk = nawyki.find((n) => n.id === wykonanie?.parentId);

  if (!wykonanie || !nawyk) {
    return <Text style={styles.missing}>Nie znaleziono wpisu.</Text>;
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
    color: '#666',
  },
  value: {
    marginTop: 2,
    fontSize: 18,
  },
  missing: {
    padding: 24,
    fontSize: 16,
    textAlign: 'center',
  },
});
