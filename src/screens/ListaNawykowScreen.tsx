import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import PoleSzukania from "../components/PoleSzukania";
import WyborOpcji from "../components/WyborOpcji";
import { useDane } from "../context/DaneContext";
import { KOLORY } from "../kolory";
import { RootStackParamList } from "../navigation/types";
import { Czestotliwosc } from "../types";
import { NAZWY_CZESTOTLIWOSCI } from "../utils/czestotliwosc";
import { pokazDate } from "../utils/daty";
import { filtrujNawyki, SortowanieNawykow } from "../utils/filtrowanie";

type Props = NativeStackScreenProps<RootStackParamList, "ListaNawykow">;

export default function ListaNawykowScreen({ navigation }: Props) {
  const { nawyki } = useDane();
  const [szukane, setSzukane] = useState("");
  const [czestotliwosc, setCzestotliwosc] = useState<Czestotliwosc | null>(null);
  const [sortowanie, setSortowanie] = useState<SortowanieNawykow>("nazwa");
  const [rosnaco, setRosnaco] = useState(true);

  const widoczne = filtrujNawyki(nawyki, {
    szukane,
    czestotliwosc,
    sortowanie,
    rosnaco,
  });

  return (
    <FlatList
      data={widoczne}
      keyExtractor={(nawyk) => nawyk.id}
      contentContainerStyle={styles.list}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View style={styles.filters}>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.link, pressed && styles.cardPressed]}
            onPress={() => navigation.navigate("ListaWykonan")}
          >
            <Text style={styles.linkText}>Wszystkie wpisy</Text>
            <Text style={styles.linkText}>›</Text>
          </Pressable>
          <PoleSzukania
            wartosc={szukane}
            onZmiana={setSzukane}
            podpowiedz="Szukaj po nazwie"
          />
          <WyborOpcji
            etykieta="Częstotliwość"
            opcje={[
              { wartosc: null, nazwa: "Wszystkie" },
              { wartosc: "codziennie", nazwa: NAZWY_CZESTOTLIWOSCI.codziennie },
              { wartosc: "tygodniowo", nazwa: NAZWY_CZESTOTLIWOSCI.tygodniowo },
              { wartosc: "miesiecznie", nazwa: NAZWY_CZESTOTLIWOSCI.miesiecznie },
            ]}
            wybrana={czestotliwosc}
            onWybierz={setCzestotliwosc}
          />
          <WyborOpcji
            etykieta="Sortuj według"
            opcje={[
              { wartosc: "nazwa", nazwa: "Nazwa" },
              { wartosc: "data", nazwa: "Data startu" },
            ]}
            wybrana={sortowanie}
            onWybierz={setSortowanie}
          />
          <WyborOpcji
            etykieta="Kierunek"
            opcje={[
              { wartosc: true, nazwa: "↑ Rosnąco" },
              { wartosc: false, nazwa: "↓ Malejąco" },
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
          <Text style={styles.emptyTitle}>
            {nawyki.length === 0 ? "Brak nawyków" : "Nic nie znaleziono"}
          </Text>
          <Text style={styles.details}>
            {nawyki.length === 0
              ? "Dodaj pierwszy nawyk przyciskiem u góry."
              : "Zmień wyszukiwanie lub filtry."}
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
  link: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    borderRadius: 12,
    backgroundColor: KOLORY.glownyJasny,
  },
  linkText: {
    fontSize: 16,
    fontWeight: "600",
    color: KOLORY.glownyCiemny,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: KOLORY.powierzchnia,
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
    color: KOLORY.tekstDrugorzedny,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
});
