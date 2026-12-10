// Logo de Andén hecho con texto e ícono, para no depender de imágenes.
// Si exportas el logo de Figma como PNG, puedes cambiarlo aquí por <Image>.

import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../contexto/TemaContext';

export default function Logo({ tamano = 56, conLema = true }) {
  const { c } = useTema();
  return (
    <View style={estilos.contenedor}>
      <View style={estilos.fila}>
        <Text style={[estilos.nombre, { color: c.texto, fontSize: tamano }]}>ANDÉN</Text>
        <Ionicons name="train" size={tamano * 0.55} color={c.verde} style={{ marginLeft: 4 }} />
      </View>
      <View style={[estilos.raya, { backgroundColor: c.verde, height: Math.max(3, tamano / 12) }]} />
      {conLema && (
        <Text style={[estilos.lema, { color: c.texto, fontSize: tamano / 3.6 }]}>
          Tu tarjeta, tu línea, tu tiempo
        </Text>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { alignSelf: 'center', alignItems: 'stretch' },
  fila: { flexDirection: 'row', alignItems: 'center' },
  nombre: { fontWeight: '900', fontStyle: 'italic', letterSpacing: 1 },
  raya: { borderRadius: 4, marginTop: 2, transform: [{ skewX: '-20deg' }] },
  lema: { fontStyle: 'italic', fontWeight: '600', marginTop: 6, textAlign: 'center' },
});
