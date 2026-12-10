// La tarjeta verde con el saldo: "Saldo disponible RD$ 300 · Te quedan 5 viajes".
// Si la tarjeta está bloqueada se pone gris y lo indica.

import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTema } from '../contexto/TemaContext';
import { PRECIO_VIAJE } from '../datos/datosIniciales';
import { dinero, ocultarNumero } from '../utils/formato';

export default function TarjetaMetro({ tarjeta, mostrarEstado = false }) {
  const { c } = useTema();
  const bloqueada = tarjeta.estado !== 'activa';
  const viajes = Math.floor(tarjeta.saldo / PRECIO_VIAJE);
  const fondo = bloqueada ? c.gris : c.verde;
  const texto = bloqueada ? '#FFFFFF' : c.textoSobreVerde;

  return (
    <View style={[estilos.tarjeta, { backgroundColor: fondo }]}>
      <View style={estilos.filaArriba}>
        <Text style={[estilos.marca, { color: texto }]}>ANDÉN</Text>
        <Text style={[estilos.numero, { color: texto }]}>{ocultarNumero(tarjeta.numero)}</Text>
      </View>
      <Text style={[estilos.etiqueta, { color: texto }]}>Saldo disponible</Text>
      <Text style={[estilos.saldo, { color: texto }]}>{dinero(tarjeta.saldo)}</Text>
      <View style={estilos.filaAbajo}>
        <View style={estilos.pastilla}>
          <Text style={estilos.pastillaTexto}>
            {bloqueada ? 'Tarjeta bloqueada' : viajes === 1 ? 'Te queda 1 viaje' : `Te quedan ${viajes} viajes`}
          </Text>
        </View>
        {mostrarEstado && !bloqueada && (
          <Text style={[estilos.estado, { color: texto }]}>Tarjeta activa</Text>
        )}
        <MaterialCommunityIcons name="contactless-payment" size={30} color={texto} style={{ marginLeft: 'auto' }} />
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: { borderRadius: 18, padding: 18, gap: 4 },
  filaArriba: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  marca: { fontWeight: '900', fontStyle: 'italic', fontSize: 15 },
  numero: { fontWeight: '700', fontSize: 15, letterSpacing: 1 },
  etiqueta: { fontSize: 14, fontWeight: '600' },
  saldo: { fontSize: 38, fontWeight: '800' },
  filaAbajo: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },
  pastilla: { backgroundColor: '#FFFFFF', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 },
  pastillaTexto: { color: '#111111', fontWeight: '700', fontSize: 13 },
  estado: { fontWeight: '600', fontSize: 13 },
});
