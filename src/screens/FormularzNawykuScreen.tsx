import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useDane } from '../context/DaneContext';
import { KOLORY } from '../kolory';
import { RootStackParamList } from '../navigation/types';
import { Czestotliwosc } from '../types';
import { NAZWY_CZESTOTLIWOSCI } from '../utils/czestotliwosc';
import { dzisiaj, odczytajDate, pokazDate } from '../utils/daty';
import { BledyNawyku, walidujNawyk } from '../utils/walidacja';

type Props = NativeStackScreenProps<RootStackParamList, 'FormularzNawyku'>;

const CZESTOTLIWOSCI = Object.keys(NAZWY_CZESTOTLIWOSCI) as Czestotliwosc[];

export default function FormularzNawykuScreen({ navigation, route }: Props) {
  const { nawyki, wykonania, dodajNawyk, edytujNawyk } = useDane();
  const { nawykId } = route.params;
  const edytowany = nawyki.find((n) => n.id === nawykId);

  const [nazwa, setNazwa] = useState(edytowany?.nazwa ?? '');
  const [czestotliwosc, setCzestotliwosc] = useState<Czestotliwosc>(
    edytowany?.czestotliwosc ?? 'codziennie',
  );
  const [dataStartu, setDataStartu] = useState(
    pokazDate(edytowany?.dataStartu ?? dzisiaj()),
  );
  const [bledy, setBledy] = useState<BledyNawyku>({});
  const [bladZapisu, setBladZapisu] = useState(false);
  const [zapisywanie, setZapisywanie] = useState(false);

  async function zapisz() {
    const wykonaniaNawyku = wykonania.filter((w) => w.parentId === nawykId);
    const noweBledy = walidujNawyk(nazwa, dataStartu, wykonaniaNawyku);
    setBledy(noweBledy);
    setBladZapisu(false);

    const data = odczytajDate(dataStartu);
    if (Object.keys(noweBledy).length > 0 || !data) {
      return;
    }

    const pola = { nazwa: nazwa.trim(), czestotliwosc, dataStartu: data };
    setZapisywanie(true);
    try {
      if (edytowany) {
        await edytujNawyk({ id: edytowany.id, ...pola });
      } else {
        await dodajNawyk(pola);
      }
      navigation.goBack();
    } catch {
      setBladZapisu(true);
      setZapisywanie(false);
    }
  }

  if (nawykId && !edytowany) {
    return <Text style={styles.missing}>Nie znaleziono nawyku.</Text>;
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Text style={styles.label}>Nazwa</Text>
      <TextInput
        accessibilityLabel="Nazwa"
        style={[styles.input, bledy.nazwa && styles.inputError]}
        value={nazwa}
        onChangeText={setNazwa}
        placeholder="np. Spacer"
        placeholderTextColor={KOLORY.podpowiedz}
      />
      {bledy.nazwa && <Text style={styles.error}>{bledy.nazwa}</Text>}

      <Text style={styles.label}>Częstotliwość</Text>
      <View style={styles.options}>
        {CZESTOTLIWOSCI.map((opcja) => {
          const wybrana = opcja === czestotliwosc;
          return (
            <Pressable
              key={opcja}
              accessibilityRole="radio"
              accessibilityState={{ checked: wybrana }}
              style={[styles.option, wybrana && styles.optionSelected]}
              onPress={() => setCzestotliwosc(opcja)}
            >
              <Text style={wybrana && styles.optionTextSelected}>
                {NAZWY_CZESTOTLIWOSCI[opcja]}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>Data startu</Text>
      <TextInput
        accessibilityLabel="Data startu"
        style={[styles.input, bledy.dataStartu && styles.inputError]}
        value={dataStartu}
        onChangeText={setDataStartu}
        placeholder="DD.MM.RRRR"
        placeholderTextColor={KOLORY.podpowiedz}
        keyboardType="numbers-and-punctuation"
      />
      {bledy.dataStartu && <Text style={styles.error}>{bledy.dataStartu}</Text>}

      {bladZapisu && (
        <Text style={styles.error}>Nie udało się zapisać nawyku. Spróbuj ponownie.</Text>
      )}
      <Pressable
        accessibilityRole="button"
        disabled={zapisywanie}
        style={({ pressed }) => [styles.button, (pressed || zapisywanie) && styles.buttonPressed]}
        onPress={zapisz}
      >
        <Text style={styles.buttonText}>Zapisz</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  label: {
    marginTop: 16,
    marginBottom: 6,
    fontSize: 14,
    color: KOLORY.tekstDrugorzedny,
  },
  input: {
    padding: 14,
    borderWidth: 1,
    borderColor: KOLORY.ramka,
    borderRadius: 10,
    backgroundColor: KOLORY.powierzchnia,
    fontSize: 16,
  },
  inputError: {
    borderColor: KOLORY.blad,
  },
  error: {
    marginTop: 6,
    fontSize: 14,
    color: KOLORY.blad,
  },
  options: {
    flexDirection: 'row',
    gap: 8,
  },
  option: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: KOLORY.ramka,
    borderRadius: 10,
    backgroundColor: KOLORY.powierzchnia,
  },
  optionSelected: {
    borderColor: KOLORY.glowny,
    backgroundColor: KOLORY.glowny,
  },
  optionTextSelected: {
    color: KOLORY.powierzchnia,
    fontWeight: '600',
  },
  button: {
    marginTop: 32,
    alignItems: 'center',
    padding: 16,
    borderRadius: 10,
    backgroundColor: KOLORY.glowny,
  },
  buttonPressed: {
    opacity: 0.6,
  },
  buttonText: {
    color: KOLORY.powierzchnia,
    fontSize: 16,
    fontWeight: '600',
  },
  missing: {
    padding: 24,
    fontSize: 16,
    textAlign: 'center',
  },
});
