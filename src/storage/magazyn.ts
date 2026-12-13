import AsyncStorage from '@react-native-async-storage/async-storage';
import { DaneAplikacji } from '../types';

const KLUCZ = 'habittrack-dane';

// Zwraca null, jeśli aplikacja nie zapisała jeszcze żadnych danych.
export async function wczytajDane(): Promise<DaneAplikacji | null> {
  const tekst = await AsyncStorage.getItem(KLUCZ);
  if (tekst === null) {
    return null;
  }

  const dane = JSON.parse(tekst);
  if (!Array.isArray(dane?.nawyki) || !Array.isArray(dane?.wykonania)) {
    throw new Error('Zapisane dane mają nieprawidłowy format.');
  }
  return dane;
}

export async function zapiszDane(dane: DaneAplikacji): Promise<void> {
  await AsyncStorage.setItem(KLUCZ, JSON.stringify(dane));
}
