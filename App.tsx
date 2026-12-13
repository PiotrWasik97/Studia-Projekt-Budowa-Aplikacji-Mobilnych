import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Button } from 'react-native';
import { DaneProvider } from './src/context/DaneContext';
import { KOLORY } from './src/kolory';
import { RootStackParamList } from './src/navigation/types';
import FormularzNawykuScreen from './src/screens/FormularzNawykuScreen';
import FormularzWykonaniaScreen from './src/screens/FormularzWykonaniaScreen';
import ListaNawykowScreen from './src/screens/ListaNawykowScreen';
import ListaWykonanScreen from './src/screens/ListaWykonanScreen';
import SzczegolyNawykuScreen from './src/screens/SzczegolyNawykuScreen';
import SzczegolyWykonaniaScreen from './src/screens/SzczegolyWykonaniaScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MOTYW = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: KOLORY.glowny,
    background: KOLORY.tlo,
    text: KOLORY.tekst,
  },
};

export default function App() {
  return (
    <DaneProvider>
      <NavigationContainer theme={MOTYW}>
        <Stack.Navigator
          screenOptions={{
            headerTitleAlign: 'center',
            headerBackButtonDisplayMode: 'minimal', // sama strzałka, bez nazwy ekranu
          }}
        >
          <Stack.Screen
            name="ListaNawykow"
            component={ListaNawykowScreen}
            options={({ navigation }) => ({
              title: 'Moje nawyki',
              headerRight: () => (
                <Button
                  color={KOLORY.glowny}
                  title="Dodaj"
                  onPress={() => navigation.navigate('FormularzNawyku', {})}
                />
              ),
            })}
          />
          <Stack.Screen
            name="SzczegolyNawyku"
            component={SzczegolyNawykuScreen}
            options={({ navigation, route }) => ({
              title: 'Szczegóły nawyku',
              headerRight: () => (
                <Button
                  color={KOLORY.glowny}
                  title="Edytuj"
                  onPress={() =>
                    navigation.navigate('FormularzNawyku', { nawykId: route.params.nawykId })
                  }
                />
              ),
            })}
          />
          <Stack.Screen
            name="FormularzNawyku"
            component={FormularzNawykuScreen}
            options={({ route }) => ({
              title: route.params.nawykId ? 'Edytuj nawyk' : 'Nowy nawyk',
            })}
          />
          <Stack.Screen
            name="SzczegolyWykonania"
            component={SzczegolyWykonaniaScreen}
            options={({ navigation, route }) => ({
              title: 'Szczegóły wpisu',
              headerRight: () => (
                <Button
                  color={KOLORY.glowny}
                  title="Edytuj"
                  onPress={() =>
                    navigation.navigate('FormularzWykonania', {
                      wykonanieId: route.params.wykonanieId,
                    })
                  }
                />
              ),
            })}
          />
          <Stack.Screen
            name="FormularzWykonania"
            component={FormularzWykonaniaScreen}
            options={({ route }) => ({
              title: route.params.wykonanieId ? 'Edytuj wpis' : 'Nowy wpis',
            })}
          />
          <Stack.Screen
            name="ListaWykonan"
            component={ListaWykonanScreen}
            options={({ navigation }) => ({
              title: 'Wszystkie wpisy',
              headerRight: () => (
                <Button
                  color={KOLORY.glowny}
                  title="Dodaj"
                  onPress={() => navigation.navigate('FormularzWykonania', {})}
                />
              ),
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </DaneProvider>
  );
}
