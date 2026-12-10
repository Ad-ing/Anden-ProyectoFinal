// Una fila del historial: ícono, "Recarga" o "Viaje", lugar y hora, y el monto.

import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../contexto/TemaContext';
import { dinero, hora } from '../utils/formato';

export default function FilaMovimiento({ movimiento }) {
  const { c } = useTema();
  const esRecarga = movimiento.tipo === 'recarga';
  return (
    <View style={[estilos.fila, { backgroundColor: c.tarjeta, borderColor: c.borde }]}>
      <View style={[estilos.icono, { backgroundColor: esRecarga ? c.verde : c.entrada }]}>
        <Ionicons
          name={esRecarga ? 'add-circle-outline' : 'train-outline'}
          size={22}
          color={esRecarga ? c.textoSobreVerde : c.texto}
        />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[estilos.titulo, { color: c.texto }]}>{esRecarga ? 'Recarga' : 'Viaje'}</Text>
        <Text style={[estilos.detalle, { color: c.textoSuave }]} numberOfLines={2}>
          {movimiento.lugar} - {hora(movimiento.fecha)}
        </Text>
      </View>
      <Text style={[estilos.monto, { color: esRecarga ? c.verde : c.texto }]}>
        {esRecarga ? '+ ' : '- '}
        {dinero(movimiento.monto)}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1 },
  icono: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  titulo: { fontSize: 16, fontWeight: '700' },
  detalle: { fontSize: 13, marginTop: 2 },
  monto: { fontSize: 15, fontWeight: '700' },
});
