# HabitTrack

Aplikacja mobilna do śledzenia nawyków, wykonana na zaliczenie przedmiotu „Budowa aplikacji mobilnych z użyciem technologii frontendowych” (projekt MOB-002). Pozwala prowadzić listę nawyków, zapisywać ich wykonanie i śledzić serię kolejnych dni.

Dane są zapisywane wyłącznie w pamięci telefonu. Aplikacja nie wymaga konta ani serwera.

## Funkcje

- dodawanie, edycja i usuwanie nawyków oraz wpisów o ich wykonaniu
- szczegóły nawyku z historią wpisów
- bieżąca seria kolejnych dni dla nawyków codziennych
- wyszukiwanie nawyków po nazwie i wpisów po notatce
- filtrowanie nawyków po częstotliwości, a wpisów po nawyku i stanie wykonania
- sortowanie po nazwie lub dacie, rosnąco i malejąco
- fikcyjne dane demonstracyjne przy pierwszym uruchomieniu

## Reguły

- jeden nawyk może mieć najwyżej jeden wpis dziennie
- nazwa nawyku jest wymagana, a daty muszą istnieć w kalendarzu
- wpis musi należeć do istniejącego nawyku, a jego data nie może być z przyszłości ani sprzed startu nawyku
- nawyku, który ma wpisy, nie można usunąć
- seria liczy dni z rzędu od dziś wstecz; brak dzisiejszego wpisu jej nie przerywa, a wpis „nie wykonano” tak

## Technologie

- React Native i Expo SDK 58
- TypeScript
- React Navigation
- AsyncStorage (zapis danych)
- Jest (testy)

## Uruchomienie

Potrzebne są [Node.js](https://nodejs.org) oraz telefon z aplikacją Expo Go zgodną z SDK 58.

```bash
npm install
npm start
```

Następnie należy zeskanować kod QR: na iPhonie aplikacją Aparat, na Androidzie w Expo Go. Telefon i komputer muszą być w tej samej sieci Wi-Fi. Expo Go może poprosić o zalogowanie; wtedy na komputerze trzeba zalogować się na to samo konto poleceniem `npx expo login`.

## Testy

```bash
npm test
```

Testy sprawdzają limit jednego wpisu dziennie, liczenie serii, walidację, blokadę usuwania oraz filtrowanie i sortowanie.

## Struktura projektu

```
App.tsx            ekrany i nawigacja
src/
  components/      wspólne elementy interfejsu
  context/         dane aplikacji dostępne na wszystkich ekranach
  data/            dane demonstracyjne
  navigation/      typy nawigacji
  screens/         ekrany
  storage/         zapis i odczyt z pamięci telefonu
  utils/           daty, walidacja, seria, filtrowanie i testy
```
