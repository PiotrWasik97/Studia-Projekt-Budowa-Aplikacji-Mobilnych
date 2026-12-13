// Lista ekranów i danych, które trzeba im przekazać przy otwieraniu.
export type RootStackParamList = {
  ListaNawykow: undefined;
  ListaWykonan: undefined;
  SzczegolyNawyku: { nawykId: string };
  FormularzNawyku: { nawykId?: string }; // bez nawykId: dodawanie nowego nawyku
  SzczegolyWykonania: { wykonanieId: string };
  // wykonanieId: edycja wpisu, nawykId: nowy wpis dla tego nawyku
  FormularzWykonania: { wykonanieId?: string; nawykId?: string };
};
