import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useDane } from '../context/DaneContext';
import { KOLORY } from '../kolory';
import { RootStackParamList } from '../navigation/types';
import { dzisiaj, odczytajDate, pokazDate } from '../utils/daty';
import { BledyWykonania, MAKS_DLUGOSC_NOTATKI, walidujWykonanie } from '../utils/walidacja';

type Props = NativeStackScreenProps<RootStackParamList, 'FormularzWykonania'>;

export default function FormularzWykonaniaScreen({ navigation, route }: Props) {
  const { nawyki, wykonania, dodajWykonanie, edytujWykonanie } = useDane();
  const { wykonanieId, nawykId } = route.params;
  const edytowane = wykonania.find((w) => w.id === wykonanieId);

  const [parentId, setParentId] = useState(edytowane?.parentId ?? nawykId);
  const [data, setData] = useState(pokazDate(edytowane?.data ?? dzisiaj()));
  const [wykonano, setWykonano] = useState(edytowane?.wykonano ?? true);
  const [notatka, setNotatka] = useState(edytowane?.notatka ?? '');
  const [bledy, setBledy] = useState<BledyWykonania>({});
  const [bladZapisu, setBladZapisu] = useState(false);
  const [zapisywanie, setZapisywanie] = useState(false);

  async function zapisz() {
    const noweBledy = walidujWykonanie(parentId, data, nawyki, wykonania, wykonanieId);
    setBledy(noweBledy);
    setBladZapisu(false);

    const dataWpisu = odczytajDate(data);
    if (Object.keys(noweBledy).length > 0 || !dataWpisu || !parentId) {
      return;
    }

    const pola = {
      parentId,
      data: dataWpisu,
      wykonano,
      notatka: notatka.trim() || undefined, // pustej notatki nie zapisujemy
    };
    setZapisywanie(true);
    try {
      if (edytowane) {
        await edytujWykonanie({ id: edytowane.id, ...pola });
      } else {
        await dodajWykonanie(pola);
      }
      navigation.goBack();
    } catch {
      setBladZapisu(true);
      setZapisywanie(false);
    }
  }

  if (wykonanieId && !edytowane) {
    return <Text style={styles.missing}>Nie znaleziono wpisu.</Text>;
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Text style={styles.label}>Nawyk</Text>
      <View style={styles.options}>
        {nawyki.map((nawyk) => {
          const wybrany = nawyk.id === parentId;
          return (
            <Pressable
              key={nawyk.id}
              accessibilityRole="radio"
              accessibilityState={{ checked: wybrany }}
              style={[styles.option, wybrany && styles.optionSelected]}
              onPress={() => setParentId(nawyk.id)}
            >
              <Text style={wybrany && styles.optionTextSelected}>{nawyk.nazwa}</Text>
            </Pressable>
          );
        })}
      </View>
      {bledy.parentId && <Text style={styles.error}>{bledy.parentId}</Text>}

      <Text style={styles.label}>Data</Text>
      <TextInput
        accessibilityLabel="Data"
        style={[styles.input, bledy.data && styles.inputError]}
        value={data}
        onChangeText={setData}
        placeholder="DD.MM.RRRR"
        placeholderTextColor={KOLORY.podpowiedz}
        keyboardType="numbers-and-punctuation"
      />
      {bledy.data && <Text style={styles.error}>{bledy.data}</Text>}

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Wykonano</Text>
        <Switch accessibilityLabel="Wykonano" value={wykonano} onValueChange={setWykonano} />
      </View>

      <Text style={styles.label}>Notatka (opcjonalnie)</Text>
      <TextInput
        accessibilityLabel="Notatka"
        style={[styles.input, styles.note]}
        value={notatka}
        onChangeText={setNotatka}
        placeholder="np. 30 minut w parku"
        placeholderTextColor={KOLORY.podpowiedz}
        maxLength={MAKS_DLUGOSC_NOTATKI}
        multiline
      />

      {bladZapisu && (
        <Text style={styles.error}>Nie udało się zapisać wpisu. Spróbuj ponownie.</Text>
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
  note: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  error: {
    marginTop: 6,
    fontSize: 14,
    color: KOLORY.blad,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    paddingHorizontal: 14,
    paddingVertical: 10,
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
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  switchLabel: {
    fontSize: 16,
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
