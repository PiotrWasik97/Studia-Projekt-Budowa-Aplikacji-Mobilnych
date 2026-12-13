import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { KOLORY } from '../kolory';

type Props<T> = {
  etykieta: string;
  opcje: { wartosc: T; nazwa: string }[];
  wybrana: T;
  onWybierz: (wartosc: T) => void;
};

// Przewijany w bok rząd przycisków, z których wybrany jest zawsze jeden.
export default function WyborOpcji<T extends string | boolean | null>({
  etykieta,
  opcje,
  wybrana,
  onWybierz,
}: Props<T>) {
  return (
    <View>
      <Text style={styles.label}>{etykieta}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.row}
      >
        {opcje.map(({ wartosc, nazwa }) => {
          const aktywna = wartosc === wybrana;
          return (
            <Pressable
              key={String(wartosc)}
              accessibilityRole="radio"
              accessibilityState={{ checked: aktywna }}
              style={[styles.option, aktywna && styles.optionSelected]}
              onPress={() => onWybierz(wartosc)}
            >
              <Text style={aktywna && styles.textSelected}>{nazwa}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
    fontSize: 13,
    color: KOLORY.tekstDrugorzedny,
  },
  row: {
    gap: 8,
  },
  option: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: KOLORY.ramka,
    borderRadius: 10,
    backgroundColor: KOLORY.powierzchnia,
  },
  optionSelected: {
    borderColor: KOLORY.glowny,
    backgroundColor: KOLORY.glowny,
  },
  textSelected: {
    color: KOLORY.powierzchnia,
    fontWeight: '600',
  },
});
