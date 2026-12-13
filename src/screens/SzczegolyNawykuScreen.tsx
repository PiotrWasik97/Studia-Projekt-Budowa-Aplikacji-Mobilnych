import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useDane } from '../context/DaneContext';
import { RootStackParamList } from '../navigation/types';
import { NAZWY_CZESTOTLIWOSCI } from '../utils/czestotliwosc';
import { pokazDate } from '../utils/daty';

type Props = NativeStackScreenProps<RootStackParamList, 'SzczegolyNawyku'>;

export default function SzczegolyNawykuScreen({ route }: Props) {
  const { nawyki } = useDane();
  const nawyk = nawyki.find((n) => n.id === route.params.nawykId);

  if (!nawyk) {
    return <Text style={styles.missing}>Nie znaleziono nawyku.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.name}>{nawyk.nazwa}</Text>
      <Text style={styles.label}>Częstotliwość</Text>
      <Text style={styles.value}>{NAZWY_CZESTOTLIWOSCI[nawyk.czestotliwosc]}</Text>
      <Text style={styles.label}>Data startu</Text>
      <Text style={styles.value}>{pokazDate(nawyk.dataStartu)}</Text>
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
