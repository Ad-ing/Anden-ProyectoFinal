// Navegación del pasajero: barra inferior con 5 pestañas.
// La pestaña Inicio tiene su propia pila (Inicio -> Recargar -> Comprobante)
// para que la barra de abajo siga visible al recargar.

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import InicioPantalla from '../pantallas/pasajero/InicioPantalla';
import RecargarPantalla from '../pantallas/pasajero/RecargarPantalla';
import ComprobantePantalla from '../pantallas/pasajero/ComprobantePantalla';
import HistorialPantalla from '../pantallas/pasajero/HistorialPantalla';
import LineasPantalla from '../pantallas/pasajero/LineasPantalla';
import RutasPantalla from '../pantallas/pasajero/RutasPantalla';
import PerfilPantalla from '../pantallas/pasajero/PerfilPantalla';
import { useTema } from '../contexto/TemaContext';
import { opcionesPestanas } from './estiloPestanas';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const iconos = {
  Inicio: 'home',
  Historial: 'time-outline',
  Líneas: 'train-outline',
  Rutas: 'git-branch-outline',
  Perfil: 'person-outline',
};

function PilaInicio() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="InicioPrincipal" component={InicioPantalla} />
      <Stack.Screen name="Recargar" component={RecargarPantalla} />
      <Stack.Screen name="Comprobante" component={ComprobantePantalla} options={{ gestureEnabled: false }} />
    </Stack.Navigator>
  );
}

export default function NavegacionPasajero() {
  const { c } = useTema();
  return (
    <Tab.Navigator screenOptions={opcionesPestanas(c, iconos)}>
      <Tab.Screen name="Inicio" component={PilaInicio} />
      <Tab.Screen name="Historial" component={HistorialPantalla} />
      <Tab.Screen name="Líneas" component={LineasPantalla} />
      <Tab.Screen name="Rutas" component={RutasPantalla} />
      <Tab.Screen name="Perfil" component={PerfilPantalla} />
    </Tab.Navigator>
  );
}
