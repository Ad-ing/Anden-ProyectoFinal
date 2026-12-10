// Pantalla 5: Estado de líneas. Línea 1, Línea 2 y Teleférico con su
// estado (operando, con demoras o detenida) y el motivo.

import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Pantalla from '../../componentes/Pantalla';
import Encabezado from '../../componentes/Encabezado';
import Etiqueta from '../../componentes/Etiqueta';
import Boton from '../../componentes/Boton';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { ESTADOS_LINEA } from '../../utils/estados';
import { haceCuanto, hora } from '../../utils/formato';

export default function LineasPantalla({ navigation }) {
  const { datos } = useApp();
  const { c } = useTema();

  // La actualización más reciente de todas las líneas
  const ultima = datos.lineas.map((l) => l.actualizado).sort().pop();

  return (
    <Pantalla>
      <Encabezado
        titulo="Estado de líneas"
        subtitulo={`Actualizado ${haceCuanto(ultima)} - ${hora(ultima)}`}
      />
      {datos.lineas.map((linea) => (
        <TarjetaLinea key={linea.id} linea={linea} />
      ))}
      <Boton
        titulo="Ver rutas y estaciones"
        icono="chevron-forward"
        variante="contorno"
        onPress={() => navigation.navigate('Rutas')}
      />
    </Pantalla>
  );
}

// También se usa en el panel del administrador como vista previa
export function TarjetaLinea({ linea }) {
  const { c } = useTema();
  const estado = ESTADOS_LINEA[linea.estado];
  const fondo = { normal: c.tarjeta, demoras: c.fondoAlerta, detenida: c.fondoPeligro }[linea.estado];
  const borde = linea.estado === 'normal' ? c.borde : c.rojo;

  return (
    <View style={[estilos.tarjeta, { backgroundColor: fondo, borderColor: borde }]}>
      <View style={estilos.fila}>
        <IconoLinea linea={linea} />
        <Text style={[estilos.nombre, { color: c.texto }]}>{linea.nombre}</Text>
        <Etiqueta
          texto={estado.pasajero}
          tipo={estado.tipo}
          icono={linea.estado === 'detenida' ? <Ionicons name="close" size={14} color="#FFF" /> : null}
        />
      </View>
      <Text style={[estilos.motivo, { color: c.texto }]}>
        {linea.estado !== 'normal' && <Text style={{ fontWeight: '700' }}>Motivo: </Text>}
        {linea.motivo}
      </Text>
    </View>
  );
}

// Círculo con el número de la línea (o ícono de teleférico)
export function IconoLinea({ linea, tamano = 30 }) {
  const { c } = useTema();
  const colorLinea = { l1: c.verde, l2: '#1E88E5', tf: c.rojo }[linea.id] ?? c.verde;
  if (linea.id === 'tf') {
    return <Ionicons name="git-network-outline" size={tamano} color={colorLinea} />;
  }
  return (
    <View style={{ width: tamano, height: tamano, borderRadius: tamano / 2, backgroundColor: colorLinea, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#FFF', fontWeight: '800', fontSize: tamano * 0.55 }}>{linea.numero}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: { borderRadius: 14, borderWidth: 1.5, padding: 16, gap: 10 },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nombre: { fontSize: 18, fontWeight: '700', flex: 1 },
  motivo: { fontSize: 14, lineHeight: 20 },
});
