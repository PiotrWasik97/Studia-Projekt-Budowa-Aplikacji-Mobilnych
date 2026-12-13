// Lista ekranów i danych, które trzeba im przekazać przy otwieraniu.
export type RootStackParamList = {
  ListaNawykow: undefined;
  SzczegolyNawyku: { nawykId: string };
  FormularzNawyku: { nawykId?: string }; // bez nawykId: dodawanie nowego nawyku
  SzczegolyWykonania: { wykonanieId: string };
};
