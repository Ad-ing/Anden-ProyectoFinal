// Título grande de cada pantalla, con subtítulo opcional,
// flecha para volver y un elemento a la derecha (botón, etiqueta...).

import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../contexto/TemaContext';

export default function Encabezado({ titulo, subtitulo, alVolver, derecha }) {
  const { c } = useTema();
  return (
    <View style={estilos.fila}>
      <View style={{ flex: 1 }}>
        <View style={estilos.tituloFila}>
          {alVolver && (
            <Pressable onPress={alVolver} hitSlop={12} accessibilityLabel="Volver">
              <Ionicons name="arrow-back" size={26} color={c.texto} />
            </Pressable>
          )}
          <Text style={[estilos.titulo, { color: c.texto }]} numberOfLines={2}>
            {titulo}
          </Text>
        </View>
        {subtitulo ? <Text style={[estilos.subtitulo, { color: c.textoSuave }]}>{subtitulo}</Text> : null}
      </View>
      {derecha}
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  tituloFila: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  titulo: { fontSize: 28, fontWeight: '700', flexShrink: 1 },
  subtitulo: { fontSize: 14, marginTop: 4 },
});
