// Opciones compartidas de la barra inferior de pestañas (pasajero y admin).

import { Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function opcionesPestanas(c, iconos) {
  return ({ route }) => ({
    headerShown: false,
    tabBarActiveTintColor: c.verde,
    tabBarInactiveTintColor: c.textoSuave,
    tabBarStyle: {
      backgroundColor: c.fondo,
      borderTopColor: c.borde,
      ...(Platform.OS === 'web' && { height: 64, paddingBottom: 8 }),
    },
    tabBarLabelStyle: { fontSize: 12 },
    tabBarIcon: ({ color, size }) => <Ionicons name={iconos[route.name]} size={size} color={color} />,
  });
}
