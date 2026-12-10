// Recuadro con borde y esquinas redondeadas que agrupa información
// (datos del usuario, resumen de pago, cada línea...).

import { View, Text, StyleSheet } from 'react-native';
import { useTema } from '../contexto/TemaContext';

export default function Caja({ children, titulo, fondo, borde, estilo }) {
  const { c } = useTema();
  return (
    <View
      style={[
        estilos.caja,
        { backgroundColor: fondo ?? c.tarjeta, borderColor: borde ?? c.borde },
        estilo,
      ]}
    >
      {titulo ? <Text style={[estilos.titulo, { color: c.textoSuave }]}>{titulo}</Text> : null}
      {children}
    </View>
  );
}

// Fila "Etiqueta ............ Valor" que se usa dentro de las cajas
export function FilaDato({ etiqueta, valor, fuerte = false, colorValor }) {
  const { c } = useTema();
  return (
    <View style={estilos.fila}>
      <Text style={[estilos.etiqueta, { color: fuerte ? c.texto : c.textoSuave }, fuerte && estilos.fuerte]}>
        {etiqueta}
      </Text>
      <Text
        style={[estilos.valor, { color: colorValor ?? c.texto }, fuerte && estilos.fuerteValor]}
        numberOfLines={2}
      >
        {valor}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 10 },
  titulo: { fontSize: 13, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  etiqueta: { fontSize: 15 },
  valor: { fontSize: 15, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
  fuerte: { fontWeight: '700', fontSize: 16 },
  fuerteValor: { fontSize: 20, fontWeight: '800' },
});
