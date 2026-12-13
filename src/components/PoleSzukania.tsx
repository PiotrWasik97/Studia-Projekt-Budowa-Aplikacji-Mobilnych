import { StyleSheet, TextInput } from 'react-native';
import { KOLORY } from '../kolory';

type Props = {
  wartosc: string;
  onZmiana: (tekst: string) => void;
  podpowiedz: string;
};

export default function PoleSzukania({ wartosc, onZmiana, podpowiedz }: Props) {
  return (
    <TextInput
      accessibilityLabel={podpowiedz}
      style={styles.input}
      value={wartosc}
      onChangeText={onZmiana}
      placeholder={podpowiedz}
      placeholderTextColor={KOLORY.podpowiedz}
      autoCorrect={false}
      clearButtonMode="while-editing"
      returnKeyType="search"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    padding: 12,
    borderWidth: 1,
    borderColor: KOLORY.ramka,
    borderRadius: 10,
    backgroundColor: KOLORY.powierzchnia,
    fontSize: 16,
  },
});
