import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { DaneProvider } from './src/context/DaneContext';
import { RootStackParamList } from './src/navigation/types';
import ListaNawykowScreen from './src/screens/ListaNawykowScreen';
import SzczegolyNawykuScreen from './src/screens/SzczegolyNawykuScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <DaneProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="ListaNawykow"
            component={ListaNawykowScreen}
            options={{ title: 'Moje nawyki' }}
          />
          <Stack.Screen
            name="SzczegolyNawyku"
            component={SzczegolyNawykuScreen}
            options={{ title: 'Szczegóły nawyku' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </DaneProvider>
  );
}
