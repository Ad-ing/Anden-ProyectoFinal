// Pantalla 7: Perfil. Datos del usuario (editables), tarjeta vinculada,
// bloquear por pérdida, tema claro/oscuro, modo demostración y cerrar sesión.

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Pantalla from '../../componentes/Pantalla';
import Encabezado from '../../componentes/Encabezado';
import Caja, { FilaDato } from '../../componentes/Caja';
import Campo from '../../componentes/Campo';
import Boton from '../../componentes/Boton';
import Etiqueta from '../../componentes/Etiqueta';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { ESTADOS_TARJETA } from '../../utils/estados';
import { dinero, ocultarNumero } from '../../utils/formato';
import { confirmar, mensaje } from '../../utils/avisos';

export default function PerfilPantalla() {
  const {
    usuario, tarjeta, editarPerfil, cambiarEstadoTarjeta, cerrarSesion, simularViaje, restablecerDatos,
  } = useApp();
  const { c, modo, alternarTema } = useTema();
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({ nombre: '', correo: '', telefono: '' });

  const iniciales = usuario.nombre.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

  function empezarEdicion() {
    setForm({ nombre: usuario.nombre, correo: usuario.correo, telefono: usuario.telefono });
    setEditando(true);
  }

  function guardar() {
    if (!form.nombre.trim()) return mensaje('Falta el nombre');
    if (!/^\S+@\S+\.\S+$/.test(form.correo.trim())) return mensaje('El correo no es válido');
    const r = editarPerfil(form);
    if (!r.ok) return mensaje('No se pudo guardar', r.error);
    setEditando(false);
  }

  function bloquear() {
    confirmar(
      '¿Bloquear tarjeta?',
      'Úsalo si perdiste tu tarjeta. Nadie podrá usarla ni recargarla. Para desbloquearla debes ir a una estación del metro.',
      () => cambiarEstadoTarjeta(tarjeta.id, 'bloqueada'),
      'Bloquear'
    );
  }

  function viajeDemo() {
    const r = simularViaje();
    if (r.ok) mensaje('Viaje registrado', `Pasaste por la estación ${r.estacion}. Se descontó el pasaje.`);
    else mensaje('No se pudo viajar', r.error);
  }

  return (
    <Pantalla>
      <Encabezado
        titulo="Perfil"
        derecha={
          !editando && (
            <Pressable onPress={empezarEdicion} style={estilos.editar}>
              <Ionicons name="pencil" size={16} color={c.texto} />
              <Text style={{ color: c.texto, fontWeight: '600' }}>Editar</Text>
            </Pressable>
          )
        }
      />

      <View style={estilos.cabecera}>
        <View style={[estilos.avatar, { backgroundColor: c.verde }]}>
          <Text style={[estilos.iniciales, { color: c.textoSobreVerde }]}>{iniciales}</Text>
        </View>
        <View>
          <Text style={[estilos.nombre, { color: c.texto }]}>{usuario.nombre}</Text>
          <Text style={{ color: c.textoSuave }}>Usuario desde {usuario.desde}</Text>
        </View>
      </View>

      {editando ? (
        <Caja titulo="Editar datos">
          <Campo etiqueta="Nombre" autoCapitalize="words" value={form.nombre} onChangeText={(t) => setForm({ ...form, nombre: t })} />
          <Campo etiqueta="Correo" keyboardType="email-address" value={form.correo} onChangeText={(t) => setForm({ ...form, correo: t })} />
          <Campo etiqueta="Teléfono" keyboardType="phone-pad" value={form.telefono} onChangeText={(t) => setForm({ ...form, telefono: t })} />
          <Boton titulo="Guardar cambios" onPress={guardar} />
          <Boton titulo="Cancelar" variante="contorno" onPress={() => setEditando(false)} />
        </Caja>
      ) : (
        <Caja titulo="Datos del usuario">
          <FilaDato etiqueta="Nombre" valor={usuario.nombre} />
          <FilaDato etiqueta="Usuario" valor={usuario.usuario} />
          <FilaDato etiqueta="Correo" valor={usuario.correo} />
          <FilaDato etiqueta="Teléfono" valor={usuario.telefono || '—'} />
        </Caja>
      )}

      {tarjeta && (
        <Caja>
          <View style={estilos.filaTitulo}>
            <Text style={[estilos.tituloCaja, { color: c.textoSuave }]}>TARJETA VINCULADA</Text>
            <Etiqueta texto={ESTADOS_TARJETA[tarjeta.estado].texto} tipo={ESTADOS_TARJETA[tarjeta.estado].tipo} />
          </View>
          <View style={estilos.filaTarjeta}>
            <View style={[estilos.miniTarjeta, { backgroundColor: tarjeta.estado === 'activa' ? c.verde : c.gris }]}>
              <Text style={estilos.miniMarca}>ANDÉN</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: c.texto, fontWeight: '700' }}>ANDÉN {ocultarNumero(tarjeta.numero)}</Text>
              <Text style={{ color: c.textoSuave }}>{usuario.nombre.toUpperCase()}</Text>
              <Text style={{ color: c.textoSuave }}>Saldo: {dinero(tarjeta.saldo)}</Text>
            </View>
          </View>
          {tarjeta.estado === 'activa' ? (
            <Boton titulo="Bloquear tarjeta por pérdida" icono="lock-closed" variante="contornoPeligro" onPress={bloquear} />
          ) : (
            <Text style={{ color: c.rojo, fontSize: 13 }}>
              Tarjeta bloqueada. Para desbloquearla, visita una estación del metro.
            </Text>
          )}
        </Caja>
      )}

      <Pressable
        onPress={alternarTema}
        style={[estilos.opcion, { backgroundColor: c.tarjeta, borderColor: c.borde }]}
      >
        <Ionicons name={modo === 'oscuro' ? 'moon' : 'sunny'} size={22} color={c.texto} />
        <Text style={{ color: c.texto, flex: 1, fontWeight: '600' }}>
          Tema {modo === 'oscuro' ? 'oscuro' : 'claro'}
        </Text>
        <Text style={{ color: c.verde, fontWeight: '600' }}>Cambiar</Text>
      </Pressable>

      <Caja titulo="Modo demostración">
        <Text style={{ color: c.textoSuave, fontSize: 13 }}>
          Para presentar el proyecto: simula pasar por el torniquete o vuelve a los datos de prueba.
        </Text>
        <Boton titulo="Simular un viaje" icono="train-outline" variante="contorno" onPress={viajeDemo} />
        <Boton
          titulo="Restablecer datos de prueba"
          icono="refresh"
          variante="contorno"
          onPress={() => confirmar('¿Restablecer datos?', 'Se borran recargas, cambios y cuentas nuevas.', restablecerDatos, 'Restablecer')}
        />
      </Caja>

      <Boton titulo="Cerrar sesión" icono="log-out-outline" variante="contorno" onPress={cerrarSesion} />
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  editar: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingTop: 8 },
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  iniciales: { fontSize: 24, fontWeight: '800' },
  nombre: { fontSize: 20, fontWeight: '700' },
  filaTitulo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tituloCaja: { fontSize: 13, fontWeight: '600', letterSpacing: 0.5 },
  filaTarjeta: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  miniTarjeta: { width: 64, height: 40, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  miniMarca: { color: '#06210A', fontWeight: '900', fontStyle: 'italic', fontSize: 12 },
  opcion: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 14, borderWidth: 1 },
});
