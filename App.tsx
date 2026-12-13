import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Button } from 'react-native';
import { DaneProvider } from './src/context/DaneContext';
import { RootStackParamList } from './src/navigation/types';
import FormularzNawykuScreen from './src/screens/FormularzNawykuScreen';
import ListaNawykowScreen from './src/screens/ListaNawykowScreen';
import SzczegolyNawykuScreen from './src/screens/SzczegolyNawykuScreen';
import SzczegolyWykonaniaScreen from './src/screens/SzczegolyWykonaniaScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <DaneProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="ListaNawykow"
            component={ListaNawykowScreen}
            options={({ navigation }) => ({
              title: 'Moje nawyki',
              headerRight: () => (
                <Button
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
            options={{ title: 'Szczegóły wpisu' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </DaneProvider>
  );
}
