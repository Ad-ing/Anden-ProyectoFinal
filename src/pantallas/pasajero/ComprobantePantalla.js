// Comprobante que aparece después de pagar una recarga.

import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Pantalla from '../../componentes/Pantalla';
import Boton from '../../componentes/Boton';
import Caja, { FilaDato } from '../../componentes/Caja';
import { useTema } from '../../contexto/TemaContext';
import { PRECIO_VIAJE } from '../../datos/datosIniciales';
import { dinero, fechaCorta, hora, ocultarNumero } from '../../utils/formato';

export default function ComprobantePantalla({ navigation, route }) {
  const { c } = useTema();
  const { comprobante } = route.params;

  return (
    <Pantalla centrado>
      <View style={{ alignItems: 'center', gap: 8 }}>
        <Ionicons name="checkmark-circle" size={84} color={c.verde} />
        <Text style={[estilos.titulo, { color: c.texto }]}>¡Recarga exitosa!</Text>
        <Text style={[estilos.monto, { color: c.verde }]}>{dinero(comprobante.monto)}</Text>
      </View>

      <Caja titulo="Comprobante">
        <FilaDato etiqueta="Código" valor={comprobante.codigo} />
        <FilaDato etiqueta="Fecha" valor={`${fechaCorta(comprobante.fecha)} ${hora(comprobante.fecha)}`} />
        <FilaDato etiqueta="Tarjeta Andén" valor={ocultarNumero(comprobante.numeroTarjeta)} />
        <FilaDato etiqueta="Método de pago" valor={comprobante.metodo} />
        <FilaDato etiqueta="Viajes agregados" valor={String(Math.floor(comprobante.monto / PRECIO_VIAJE))} />
        <FilaDato etiqueta="Nuevo saldo" valor={dinero(comprobante.saldoNuevo)} fuerte colorValor={c.verde} />
      </Caja>

      <Boton titulo="Volver al inicio" onPress={() => navigation.popToTop()} />
      <Boton titulo="Ver historial" variante="contorno" onPress={() => { navigation.popToTop(); navigation.navigate('Historial'); }} />
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  titulo: { fontSize: 24, fontWeight: '800' },
  monto: { fontSize: 36, fontWeight: '800' },
});
