// Pantalla 2: Inicio. Saldo en pesos y en viajes, botón de recargar,
// aviso si alguna línea tiene problemas y el último viaje.

import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Pantalla from '../../componentes/Pantalla';
import Logo from '../../componentes/Logo';
import TarjetaMetro from '../../componentes/TarjetaMetro';
import Boton from '../../componentes/Boton';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { PRECIO_VIAJE } from '../../datos/datosIniciales';
import { dinero, diaYHora } from '../../utils/formato';

export default function InicioPantalla({ navigation }) {
  const { usuario, tarjeta, datos, movimientosDe } = useApp();
  const { c } = useTema();

  const primerNombre = usuario.nombre.split(' ')[0];
  const conProblemas = datos.lineas.filter((l) => l.estado !== 'normal');
  const ultimoViaje = tarjeta ? movimientosDe(tarjeta.id).find((m) => m.tipo === 'viaje') : null;
  const pocoSaldo = tarjeta && tarjeta.estado === 'activa' && tarjeta.saldo < PRECIO_VIAJE * 2;

  return (
    <Pantalla>
      <View style={estilos.arriba}>
        <Logo tamano={26} conLema={false} />
        <Pressable onPress={() => navigation.navigate('Perfil')} accessibilityLabel="Ir a mi perfil">
          <Ionicons name="person-circle-outline" size={36} color={c.texto} />
        </Pressable>
      </View>

      <View>
        <Text style={[estilos.saludo, { color: c.texto }]}>Hola, {primerNombre}</Text>
        <Text style={{ color: c.textoSuave, fontSize: 15 }}>
          {tarjeta?.estado === 'bloqueada'
            ? 'Tu tarjeta está bloqueada.'
            : 'Tu tarjeta está lista para viajar.'}
        </Text>
      </View>

      {tarjeta && <TarjetaMetro tarjeta={tarjeta} />}

      {pocoSaldo && (
        <View style={[estilos.aviso, { backgroundColor: c.fondoAlerta, borderColor: c.rojo }]}>
          <Ionicons name="wallet-outline" size={24} color={c.rojo} />
          <Text style={[estilos.avisoTexto, { color: c.texto }]}>
            {tarjeta.saldo < PRECIO_VIAJE
              ? 'No te alcanza para un viaje. Recarga antes de llegar al torniquete.'
              : 'Te queda solo 1 viaje. Recarga para no quedarte sin saldo.'}
          </Text>
        </View>
      )}

      <Boton
        titulo="Recargar"
        icono="add"
        variante="invertido"
        deshabilitado={!tarjeta || tarjeta.estado !== 'activa'}
        onPress={() => navigation.navigate('Recargar')}
      />

      {conProblemas.length > 0 && (
        <Pressable
          onPress={() => navigation.navigate('Líneas')}
          style={[estilos.aviso, { backgroundColor: c.fondoAlerta, borderColor: c.rojo }]}
        >
          <Ionicons name="warning" size={26} color={c.rojo} />
          <View style={{ flex: 1 }}>
            <Text style={[estilos.avisoTitulo, { color: c.texto }]}>
              {conProblemas.length === 1 ? '1 línea con incidencia' : `${conProblemas.length} líneas con incidencia`}
            </Text>
            <Text style={[estilos.avisoTexto, { color: c.textoSuave }]} numberOfLines={2}>
              {conProblemas[0].nombre}: {conProblemas[0].motivo}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={c.textoSuave} />
        </Pressable>
      )}

      {ultimoViaje && (
        <View style={[estilos.viaje, { backgroundColor: c.tarjeta, borderColor: c.borde }]}>
          <Ionicons name="train-outline" size={26} color={c.texto} />
          <View style={{ flex: 1 }}>
            <Text style={[estilos.avisoTitulo, { color: c.texto }]}>{ultimoViaje.lugar}</Text>
            <Text style={{ color: c.textoSuave, fontSize: 13 }}>Último viaje - {diaYHora(ultimoViaje.fecha)}</Text>
          </View>
          <Text style={{ color: c.texto, fontWeight: '700' }}>- {dinero(ultimoViaje.monto)}</Text>
        </View>
      )}
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  arriba: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  saludo: { fontSize: 26, fontWeight: '800' },
  aviso: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1 },
  avisoTitulo: { fontSize: 16, fontWeight: '700' },
  avisoTexto: { fontSize: 13, flex: 1 },
  viaje: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1 },
});
