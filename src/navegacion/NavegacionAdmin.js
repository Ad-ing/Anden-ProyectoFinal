// Navegación del administrador: 2 pestañas (Líneas y Usuario).
// Un pasajero nunca llega aquí, porque App.js solo muestra esta
// navegación cuando la cuenta tiene rol "admin".

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PanelLineasPantalla from '../pantallas/admin/PanelLineasPantalla';
import UsuariosPantalla from '../pantallas/admin/UsuariosPantalla';
import UsuarioDetallePantalla from '../pantallas/admin/UsuarioDetallePantalla';
import { useTema } from '../contexto/TemaContext';
import { opcionesPestanas } from './estiloPestanas';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const iconos = { Líneas: 'train-outline', Usuario: 'person-outline' };

function PilaUsuarios() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="UsuariosLista" component={UsuariosPantalla} />
      <Stack.Screen name="UsuarioDetalle" component={UsuarioDetallePantalla} />
    </Stack.Navigator>
  );
}

export default function NavegacionAdmin() {
  const { c } = useTema();
  return (
    <Tab.Navigator screenOptions={opcionesPestanas(c, iconos)}>
      <Tab.Screen name="Líneas" component={PanelLineasPantalla} />
      <Tab.Screen name="Usuario" component={PilaUsuarios} />
    </Tab.Navigator>
  );
}
