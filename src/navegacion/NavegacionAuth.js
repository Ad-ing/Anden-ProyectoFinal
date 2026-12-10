// Navegación cuando NO hay sesión iniciada: Iniciar sesión <-> Crear cuenta.

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginPantalla from '../pantallas/auth/LoginPantalla';
import RegistroPantalla from '../pantallas/auth/RegistroPantalla';

const Stack = createNativeStackNavigator();

export default function NavegacionAuth() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginPantalla} />
      <Stack.Screen name="Registro" component={RegistroPantalla} />
    </Stack.Navigator>
  );
}
