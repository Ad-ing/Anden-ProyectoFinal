// Pantalla 4: Historial de viajes y recargas, agrupado por día y con filtros.

import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Pantalla from '../../componentes/Pantalla';
import Encabezado from '../../componentes/Encabezado';
import Segmentado from '../../componentes/Segmentado';
import FilaMovimiento from '../../componentes/FilaMovimiento';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { agruparPorDia } from '../../utils/formato';

export default function HistorialPantalla() {
  const { tarjeta, movimientosDe } = useApp();
  const { c } = useTema();
  const [filtro, setFiltro] = useState('todo'); // todo | viaje | recarga

  const lista = tarjeta
    ? movimientosDe(tarjeta.id).filter((m) => filtro === 'todo' || m.tipo === filtro)
    : [];

  // Agrupa por día: "Hoy - 7 DIC", "Ayer - 6 DIC", "5 DIC"...
  const grupos = agruparPorDia(lista);

  return (
    <Pantalla>
      <Encabezado titulo="Historial" subtitulo="Tus viajes y recargas recientes" />
      <Segmentado
        pastillas
        opciones={[
          { valor: 'todo', texto: 'Todo' },
          { valor: 'viaje', texto: 'Viajes' },
          { valor: 'recarga', texto: 'Recargas' },
        ]}
        valor={filtro}
        onCambiar={setFiltro}
      />

      {grupos.length === 0 && (
        <Text style={{ color: c.textoSuave, textAlign: 'center', marginTop: 24 }}>
          Todavía no hay movimientos.
        </Text>
      )}

      {grupos.map((g) => (
        <View key={g.titulo} style={{ gap: 10 }}>
          <Text style={[estilos.dia, { color: c.textoSuave }]}>{g.titulo}</Text>
          {g.items.map((m) => (
            <FilaMovimiento key={m.id} movimiento={m} />
          ))}
        </View>
      ))}
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  dia: { fontSize: 14, fontWeight: '600' },
});
