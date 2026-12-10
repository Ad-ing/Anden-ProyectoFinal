// Esquina superior del administrador: etiqueta "Admin", cambiar tema y cerrar sesión.

import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Etiqueta from './Etiqueta';
import { useApp } from '../contexto/AppContext';
import { useTema } from '../contexto/TemaContext';
import { confirmar } from '../utils/avisos';

export default function AccionesAdmin() {
  const { cerrarSesion } = useApp();
  const { c, modo, alternarTema } = useTema();
  return (
    <View style={estilos.fila}>
      <Etiqueta texto="Admin" tipo="ok" />
      <Pressable onPress={alternarTema} hitSlop={8} accessibilityLabel="Cambiar tema">
        <Ionicons name={modo === 'oscuro' ? 'sunny-outline' : 'moon-outline'} size={22} color={c.texto} />
      </Pressable>
      <Pressable
        onPress={() => confirmar('Cerrar sesión', '¿Quieres salir de la cuenta de administrador?', cerrarSesion, 'Salir')}
        hitSlop={8}
        accessibilityLabel="Cerrar sesión"
      >
        <Ionicons name="log-out-outline" size={24} color={c.texto} />
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 6 },
});
