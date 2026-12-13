import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import PoleSzukania from '../components/PoleSzukania';
import WyborOpcji from '../components/WyborOpcji';
import { useDane } from '../context/DaneContext';
import { KOLORY } from '../kolory';
import { RootStackParamList } from '../navigation/types';
import { pokazDate } from '../utils/daty';
import { filtrujWykonania } from '../utils/filtrowanie';

type Props = NativeStackScreenProps<RootStackParamList, 'ListaWykonan'>;

export default function ListaWykonanScreen({ navigation }: Props) {
  const { nawyki, wykonania } = useDane();
  const [szukane, setSzukane] = useState('');
  const [nawykId, setNawykId] = useState<string | null>(null);
  const [wykonano, setWykonano] = useState<boolean | null>(null);
  const [rosnaco, setRosnaco] = useState(false);

  const widoczne = filtrujWykonania(wykonania, { szukane, nawykId, wykonano, rosnaco });

  return (
    <FlatList
      data={widoczne}
      keyExtractor={(wykonanie) => wykonanie.id}
      contentContainerStyle={styles.list}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View style={styles.filters}>
          <PoleSzukania wartosc={szukane} onZmiana={setSzukane} podpowiedz="Szukaj w notatkach" />
          <WyborOpcji
            etykieta="Nawyk"
            opcje={[
              { wartosc: null, nazwa: 'Wszystkie' },
              ...nawyki.map((n) => ({ wartosc: n.id, nazwa: n.nazwa })),
            ]}
            wybrana={nawykId}
            onWybierz={setNawykId}
          />
          <WyborOpcji
            etykieta="Stan"
            opcje={[
              { wartosc: null, nazwa: 'Wszystkie' },
              { wartosc: true, nazwa: 'Wykonano' },
              { wartosc: false, nazwa: 'Nie wykonano' },
            ]}
            wybrana={wykonano}
            onWybierz={setWykonano}
          />
          <WyborOpcji
            etykieta="Sortowanie po dacie"
            opcje={[
              { wartosc: false, nazwa: '↓ Od najnowszych' },
              { wartosc: true, nazwa: '↑ Od najstarszych' },
            ]}
            wybrana={rosnaco}
            onWybierz={setRosnaco}
          />
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() => navigation.navigate('SzczegolyWykonania', { wykonanieId: item.id })}
        >
          <Text style={styles.name}>{nawyki.find((n) => n.id === item.parentId)?.nazwa}</Text>
          <View style={styles.row}>
            <Text style={styles.details}>{pokazDate(item.data)}</Text>
            <Text style={item.wykonano ? styles.done : styles.notDone}>
              {item.wykonano ? '✓ Wykonano' : '✗ Nie wykonano'}
            </Text>
          </View>
          {item.notatka && (
            <Text style={styles.details} numberOfLines={1}>
              {item.notatka}
            </Text>
          )}
        </Pressable>
      )}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>
            {wykonania.length === 0 ? 'Brak wpisów' : 'Nic nie znaleziono'}
          </Text>
          <Text style={styles.details}>
            {wykonania.length === 0
              ? 'Dodaj pierwszy wpis przyciskiem u góry.'
              : 'Zmień wyszukiwanie lub filtry.'}
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 1,
    padding: 16,
    gap: 12,
  },
  filters: {
    gap: 12,
    marginBottom: 4,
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
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  details: {
    marginTop: 4,
    fontSize: 14,
    color: KOLORY.tekstDrugorzedny,
  },
  done: {
    fontSize: 14,
    color: KOLORY.sukces,
  },
  notDone: {
    fontSize: 14,
    color: KOLORY.blad,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
});
