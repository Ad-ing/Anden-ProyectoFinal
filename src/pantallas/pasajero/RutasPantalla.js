// Pantalla 6: Rutas. Estaciones de cada línea, trasbordos y costo del pasaje.

import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Pantalla from '../../componentes/Pantalla';
import Encabezado from '../../componentes/Encabezado';
import Segmentado from '../../componentes/Segmentado';
import Etiqueta from '../../componentes/Etiqueta';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { PRECIO_INTEGRADO, PRECIO_VIAJE } from '../../datos/datosIniciales';
import { ESTADOS_LINEA } from '../../utils/estados';
import { dinero } from '../../utils/formato';

export default function RutasPantalla() {
  const { datos } = useApp();
  const { c } = useTema();
  const [lineaId, setLineaId] = useState('l1');
  const linea = datos.lineas.find((l) => l.id === lineaId);
  const estado = ESTADOS_LINEA[linea.estado];

  return (
    <Pantalla>
      <Encabezado titulo="Rutas" subtitulo="Estaciones, trasbordos y tarifas" />
      <Segmentado
        opciones={datos.lineas.map((l) => ({ valor: l.id, texto: l.nombre }))}
        valor={lineaId}
        onCambiar={setLineaId}
      />

      <View style={estilos.estadoFila}>
        <Text style={{ color: c.textoSuave }}>{linea.estaciones.length} estaciones</Text>
        <Etiqueta texto={estado.pasajero} tipo={estado.tipo} />
      </View>

      <View>
        {linea.estaciones.map((estacion, i) => {
          const trasbordo = linea.trasbordos[estacion];
          const ultima = i === linea.estaciones.length - 1;
          return (
            <View key={estacion} style={estilos.estacion}>
              {/* Columna con el punto y la raya que une las estaciones */}
              <View style={estilos.columnaLinea}>
                <View
                  style={[
                    estilos.punto,
                    { borderColor: c.verde, backgroundColor: trasbordo ? c.verde : c.fondo },
                  ]}
                />
                {!ultima && <View style={[estilos.raya, { backgroundColor: c.verde }]} />}
              </View>
              <View style={estilos.textoEstacion}>
                <Text style={[estilos.nombre, { color: c.texto }, trasbordo && { fontWeight: '700' }]}>
                  {estacion}
                </Text>
                {trasbordo && (
                  <Etiqueta
                    texto={`Trasbordo - ${trasbordo}`}
                    tipo="ok"
                    icono={<Ionicons name="swap-horizontal" size={13} color={c.textoSobreVerde} />}
                  />
                )}
              </View>
            </View>
          );
        })}
      </View>

      <View style={estilos.tarifas}>
        <View style={[estilos.tarifa, { backgroundColor: c.tarjeta, borderColor: c.borde }]}>
          <Text style={{ color: c.textoSuave, fontSize: 13 }}>Pasaje sencillo</Text>
          <Text style={[estilos.precio, { color: c.texto }]}>{dinero(PRECIO_VIAJE)}</Text>
          <Text style={{ color: c.textoSuave, fontSize: 12 }}>Por viajar en una sola línea</Text>
        </View>
        <View style={[estilos.tarifa, { backgroundColor: c.verde, borderColor: c.verde }]}>
          <Text style={{ color: c.textoSobreVerde, fontSize: 13 }}>Tarifa integrada</Text>
          <Text style={[estilos.precio, { color: c.textoSobreVerde }]}>{dinero(PRECIO_INTEGRADO)}</Text>
          <Text style={{ color: c.textoSobreVerde, fontSize: 12 }}>Con trasbordo entre líneas</Text>
        </View>
      </View>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  estadoFila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  estacion: { flexDirection: 'row', minHeight: 48 },
  columnaLinea: { width: 28, alignItems: 'center' },
  punto: { width: 16, height: 16, borderRadius: 8, borderWidth: 3, marginTop: 3 },
  raya: { width: 3, flex: 1 },
  textoEstacion: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: 8, paddingBottom: 14 },
  nombre: { fontSize: 16 },
  tarifas: { flexDirection: 'row', gap: 12 },
  tarifa: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 14, gap: 2 },
  precio: { fontSize: 24, fontWeight: '800' },
});
