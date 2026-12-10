// Grupo de opciones donde solo una está activa (la verde):
// "Iniciar sesión | Crear cuenta", "Todo | Viajes | Recargas",
// "Línea 1 | Línea 2 | Teleférico", "Normal | Con demoras | Detenida".

import { View, Pressable, Text, StyleSheet } from 'react-native';
import { useTema } from '../contexto/TemaContext';

export default function Segmentado({ opciones, valor, onCambiar, pastillas = false }) {
  const { c } = useTema();
  return (
    <View style={[estilos.grupo, !pastillas && { backgroundColor: c.entrada, borderRadius: 10, padding: 4 }]}>
      {opciones.map((op) => {
        const activo = op.valor === valor;
        return (
          <Pressable
            key={op.valor}
            onPress={() => onCambiar(op.valor)}
            accessibilityRole="button"
            accessibilityState={{ selected: activo }}
            style={[
              estilos.opcion,
              pastillas && [estilos.pastilla, { borderColor: c.borde, backgroundColor: c.tarjeta }],
              activo && { backgroundColor: op.color ?? c.verde, borderColor: op.color ?? c.verde },
            ]}
          >
            <Text
              style={[
                estilos.texto,
                { color: activo ? (op.colorTexto ?? c.textoSobreVerde) : c.texto },
              ]}
            >
              {op.texto}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  opcion: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, flexGrow: 1, alignItems: 'center' },
  pastilla: { flexGrow: 0, borderRadius: 999, borderWidth: 1, paddingVertical: 8 },
  texto: { fontSize: 15, fontWeight: '600' },
});
