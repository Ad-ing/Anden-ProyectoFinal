// Botón reutilizable. "variante" cambia los colores:
// primario (verde), invertido (blanco en oscuro / verde oscuro en claro),
// peligro (rojo), contorno, contornoVerde y contornoPeligro.

import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../contexto/TemaContext';

export default function Boton({
  titulo,
  onPress,
  variante = 'primario',
  icono,
  deshabilitado = false,
  cargando = false,
  estilo,
}) {
  const { c } = useTema();

  const variantes = {
    primario: { fondo: c.verde, texto: c.textoSobreVerde, borde: c.verde },
    invertido: { fondo: c.invertido, texto: c.textoInvertido, borde: c.invertido },
    peligro: { fondo: c.rojo, texto: '#FFFFFF', borde: c.rojo },
    contorno: { fondo: 'transparent', texto: c.texto, borde: c.borde },
    contornoVerde: { fondo: 'transparent', texto: c.verde, borde: c.verde },
    contornoPeligro: { fondo: 'transparent', texto: c.rojo, borde: c.rojo },
  };
  const v = variantes[variante];
  const inactivo = deshabilitado || cargando;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactivo}
      accessibilityRole="button"
      style={({ pressed }) => [
        estilos.boton,
        { backgroundColor: v.fondo, borderColor: v.borde },
        inactivo && { opacity: 0.45 },
        pressed && { opacity: 0.8 },
        estilo,
      ]}
    >
      {cargando ? (
        <ActivityIndicator color={v.texto} />
      ) : (
        <>
          {icono && <Ionicons name={icono} size={20} color={v.texto} />}
          <Text style={[estilos.texto, { color: v.texto }]}>{titulo}</Text>
        </>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    minHeight: 50,
    borderRadius: 12,
    borderWidth: 1.5,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  texto: { fontSize: 17, fontWeight: '700' },
});
