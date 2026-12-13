import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useDane } from "../context/DaneContext";
import { RootStackParamList } from "../navigation/types";
import { NAZWY_CZESTOTLIWOSCI } from "../utils/czestotliwosc";
import { pokazDate } from "../utils/daty";

type Props = NativeStackScreenProps<RootStackParamList, "ListaNawykow">;

export default function ListaNawykowScreen({ navigation }: Props) {
  const { nawyki } = useDane();

  return (
    <FlatList
      data={nawyki}
      keyExtractor={(nawyk) => nawyk.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() =>
            navigation.navigate("SzczegolyNawyku", { nawykId: item.id })
          }
        >
          <Text style={styles.name}>{item.nazwa}</Text>
          <Text style={styles.details}>
            {NAZWY_CZESTOTLIWOSCI[item.czestotliwosc]} · od{" "}
            {pokazDate(item.dataStartu)}
          </Text>
        </Pressable>
      )}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Brak nawyków</Text>
          <Text style={styles.details}>Dodaj pierwszy nawyk przyciskiem u góry.</Text>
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
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  cardPressed: {
    opacity: 0.6,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  details: {
    marginTop: 4,
    fontSize: 14,
    color: "#666",
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
});
