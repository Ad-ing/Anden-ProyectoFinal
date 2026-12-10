// Detalle de un pasajero (admin): su tarjeta, saldo, movimientos y
// el botón para bloquear o desbloquear la tarjeta.

import { View, Text } from 'react-native';
import Pantalla from '../../componentes/Pantalla';
import Encabezado from '../../componentes/Encabezado';
import Etiqueta from '../../componentes/Etiqueta';
import TarjetaMetro from '../../componentes/TarjetaMetro';
import FilaMovimiento from '../../componentes/FilaMovimiento';
import Caja, { FilaDato } from '../../componentes/Caja';
import Boton from '../../componentes/Boton';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { agruparPorDia } from '../../utils/formato';
import { confirmar } from '../../utils/avisos';

export default function UsuarioDetallePantalla({ navigation, route }) {
  const { datos, movimientosDe, cambiarEstadoTarjeta } = useApp();
  const { c } = useTema();

  const usuario = datos.usuarios.find((u) => u.id === route.params.usuarioId);
  if (!usuario) return null;
  const tarjeta = datos.tarjetas.find((t) => t.id === usuario.tarjetaId);
  const movimientos = tarjeta ? movimientosDe(tarjeta.id).slice(0, 10) : [];
  const primerNombre = usuario.nombre.split(' ')[0];

  function cambiarBloqueo() {
    const bloquear = tarjeta.estado === 'activa';
    confirmar(
      bloquear ? '¿Bloquear tarjeta?' : '¿Desbloquear tarjeta?',
      bloquear
        ? `${usuario.nombre} no podrá usar ni recargar su tarjeta.`
        : `${usuario.nombre} podrá volver a usar su tarjeta.`,
      () => cambiarEstadoTarjeta(tarjeta.id, bloquear ? 'bloqueada' : 'activa'),
      bloquear ? 'Bloquear' : 'Desbloquear'
    );
  }

  return (
    <Pantalla>
      <Encabezado
        titulo={usuario.nombre}
        subtitulo="Información del usuario"
        alVolver={() => navigation.goBack()}
        derecha={<View style={{ paddingTop: 6 }}><Etiqueta texto="Admin" tipo="ok" /></View>}
      />

      <Caja>
        <FilaDato etiqueta="Usuario" valor={usuario.usuario} />
        <FilaDato etiqueta="Correo" valor={usuario.correo} />
        <FilaDato etiqueta="Teléfono" valor={usuario.telefono || '—'} />
      </Caja>

      {tarjeta && (
        <>
          <Text style={{ color: c.texto, fontWeight: '700', fontSize: 16 }}>Tarjeta</Text>
          <TarjetaMetro tarjeta={tarjeta} mostrarEstado />
        </>
      )}

      <Text style={{ color: c.texto, fontWeight: '700', fontSize: 16 }}>Movimientos de {primerNombre}</Text>
      {movimientos.length === 0 && <Text style={{ color: c.textoSuave }}>Sin movimientos.</Text>}
      {agruparPorDia(movimientos).map((g) => (
        <View key={g.titulo} style={{ gap: 8 }}>
          <Text style={{ color: c.textoSuave, fontSize: 13, fontWeight: '600' }}>{g.titulo}</Text>
          {g.items.map((m) => (
            <FilaMovimiento key={m.id} movimiento={m} />
          ))}
        </View>
      ))}

      {tarjeta && (
        <Boton
          titulo={tarjeta.estado === 'activa' ? 'Bloquear tarjeta' : 'Desbloquear tarjeta'}
          icono={tarjeta.estado === 'activa' ? 'lock-closed' : 'lock-open'}
          variante={tarjeta.estado === 'activa' ? 'peligro' : 'primario'}
          onPress={cambiarBloqueo}
        />
      )}
    </Pantalla>
  );
}
