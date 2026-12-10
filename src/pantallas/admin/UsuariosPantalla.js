// Pantalla 9 (admin): Usuarios y tarjetas. Busca por nombre, usuario
// o últimos dígitos de la tarjeta, y abre el detalle de cada pasajero.

import { useState } from 'react';
import { View, Text, Pressable, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Pantalla from '../../componentes/Pantalla';
import Encabezado from '../../componentes/Encabezado';
import Etiqueta from '../../componentes/Etiqueta';
import AccionesAdmin from '../../componentes/AccionesAdmin';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { ESTADOS_TARJETA } from '../../utils/estados';
import { ocultarNumero } from '../../utils/formato';

export default function UsuariosPantalla({ navigation }) {
  const { datos } = useApp();
  const { c } = useTema();
  const [busqueda, setBusqueda] = useState('');

  const texto = busqueda.trim().toLowerCase();
  const pasajeros = datos.usuarios
    .filter((u) => u.rol === 'pasajero')
    .map((u) => ({ ...u, tarjeta: datos.tarjetas.find((t) => t.id === u.tarjetaId) }))
    .filter(
      (u) =>
        !texto ||
        u.nombre.toLowerCase().includes(texto) ||
        u.usuario.includes(texto) ||
        u.tarjeta?.numero.endsWith(texto)
    );

  return (
    <Pantalla>
      <Encabezado
        titulo="Usuarios y tarjeta"
        subtitulo="Busca, consulta y bloquea tarjetas"
        derecha={<AccionesAdmin />}
      />

      <Text style={{ color: c.texto, fontWeight: '600' }}>Buscar usuarios o tarjeta</Text>
      <View style={[estilos.buscador, { backgroundColor: c.entrada, borderColor: c.borde }]}>
        <Ionicons name="search" size={18} color={c.textoSuave} />
        <TextInput
          placeholder="Nombre o últimos dígitos de la tarjeta"
          placeholderTextColor={c.textoSuave}
          value={busqueda}
          onChangeText={setBusqueda}
          autoCapitalize="none"
          style={[estilos.entrada, { color: c.texto }]}
        />
      </View>

      {pasajeros.length === 0 && (
        <Text style={{ color: c.textoSuave, textAlign: 'center' }}>No se encontraron usuarios.</Text>
      )}

      {pasajeros.map((u) => {
        const e = u.tarjeta ? ESTADOS_TARJETA[u.tarjeta.estado] : null;
        return (
          <Pressable
            key={u.id}
            onPress={() => navigation.navigate('UsuarioDetalle', { usuarioId: u.id })}
            style={[estilos.fila, { backgroundColor: c.tarjeta, borderColor: c.borde }]}
          >
            <View style={[estilos.avatar, { borderColor: c.verde }]}>
              <Text style={{ color: c.verde, fontWeight: '800', fontSize: 16 }}>{u.nombre[0]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: c.texto, fontWeight: '700', fontSize: 16 }}>{u.nombre}</Text>
              <Text style={{ color: c.textoSuave, fontSize: 13 }}>
                Tarjeta {u.tarjeta ? ocultarNumero(u.tarjeta.numero) : '—'}
              </Text>
            </View>
            {e && <Etiqueta texto={e.texto} tipo={e.tipo} />}
          </Pressable>
        );
      })}
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  buscador: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 10, borderWidth: 1, paddingHorizontal: 12 },
  entrada: { flex: 1, minHeight: 46, fontSize: 15 },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1 },
  avatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});
