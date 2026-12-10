// Crear cuenta: registra a un pasajero nuevo y vincula su tarjeta
// con el número (la tarjeta nueva empieza con saldo RD$ 0).

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Pantalla from '../../componentes/Pantalla';
import Campo from '../../componentes/Campo';
import Boton from '../../componentes/Boton';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { mensaje } from '../../utils/avisos';

export default function RegistroPantalla({ navigation }) {
  const { registrar } = useApp();
  const { c } = useTema();
  const [form, setForm] = useState({
    nombre: '', correo: '', usuario: '', numeroTarjeta: '', contrasena: '', confirmar: '',
  });
  const [error, setError] = useState('');

  const cambiar = (campo) => (texto) => {
    setForm({ ...form, [campo]: texto });
    setError('');
  };

  function crearCuenta() {
    const { nombre, correo, usuario, numeroTarjeta, contrasena, confirmar } = form;
    if (!nombre.trim() || !correo.trim() || !usuario.trim() || !numeroTarjeta || !contrasena) {
      return setError('Completa todos los campos.');
    }
    if (!/^\S+@\S+\.\S+$/.test(correo.trim())) return setError('El correo no es válido.');
    if (!/^\d{10}$/.test(numeroTarjeta)) return setError('El número de tarjeta debe tener 10 dígitos.');
    if (contrasena.length < 4) return setError('La contraseña debe tener al menos 4 caracteres.');
    if (contrasena !== confirmar) return setError('Las contraseñas no coinciden.');

    const resultado = registrar({ nombre, correo, usuario, contrasena, numeroTarjeta });
    if (!resultado.ok) setError(resultado.error);
    // Si salió bien, App.js cambia solo a las pantallas del pasajero
  }

  const social = () => mensaje('Versión de prueba', 'El registro con redes sociales está simulado.');

  return (
    <Pantalla>
      <View style={{ alignItems: 'center', gap: 4 }}>
        <Text style={[estilos.titulo, { color: c.texto }]}>Crear cuenta</Text>
        <Text style={[estilos.marca, { color: c.verde }]}>ANDÉN</Text>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ color: c.textoSuave }}>¿Tienes una cuenta? </Text>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={{ color: c.verde, fontWeight: '600' }}>Iniciar sesión</Text>
          </Pressable>
        </View>
      </View>

      <Campo etiqueta="Nombre completo" placeholder="Nombre y apellido" autoCapitalize="words" value={form.nombre} onChangeText={cambiar('nombre')} />
      <Campo etiqueta="Correo" placeholder="correo@ejemplo.com" keyboardType="email-address" value={form.correo} onChangeText={cambiar('correo')} />
      <Campo etiqueta="Usuario" placeholder="Usuario" value={form.usuario} onChangeText={cambiar('usuario')} />
      <Campo
        etiqueta="Número de tarjeta Andén"
        placeholder="10 dígitos (detrás de tu tarjeta)"
        keyboardType="number-pad"
        maxLength={10}
        value={form.numeroTarjeta}
        onChangeText={(t) => cambiar('numeroTarjeta')(t.replace(/\D/g, ''))}
      />
      <Campo etiqueta="Contraseña" placeholder="Tu contraseña" secureTextEntry value={form.contrasena} onChangeText={cambiar('contrasena')} />
      <Campo etiqueta="Confirmar contraseña" placeholder="Repite tu contraseña" secureTextEntry value={form.confirmar} onChangeText={cambiar('confirmar')} />

      {error ? <Text style={[estilos.error, { color: c.rojo }]}>{error}</Text> : null}

      <Boton titulo="Crear cuenta" onPress={crearCuenta} />

      <View style={estilos.separador}>
        <View style={[estilos.linea, { backgroundColor: c.borde }]} />
        <Text style={{ color: c.textoSuave }}>o</Text>
        <View style={[estilos.linea, { backgroundColor: c.borde }]} />
      </View>

      <BotonSocial texto="Entra con Google" icono="logo-google" color="#EA4335" onPress={social} />
      <BotonSocial texto="Entra con Facebook" icono="logo-facebook" fondo="#1877F2" color="#FFFFFF" onPress={social} />
      <BotonSocial texto="Entra con Apple" icono="logo-apple" fondo="#000000" color="#FFFFFF" onPress={social} />
    </Pantalla>
  );
}

function BotonSocial({ texto, icono, color, fondo, onPress }) {
  const { c } = useTema();
  const textoColor = fondo ? '#FFFFFF' : '#111111';
  return (
    <Pressable
      onPress={onPress}
      style={[estilos.social, { backgroundColor: fondo ?? '#FFFFFF', borderColor: c.borde }]}
    >
      <Ionicons name={icono} size={20} color={color} />
      <Text style={{ color: textoColor, fontWeight: '600', fontSize: 15 }}>{texto}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  titulo: { fontSize: 30, fontWeight: '700' },
  marca: { fontSize: 20, fontWeight: '900', fontStyle: 'italic' },
  error: { textAlign: 'center', fontWeight: '600' },
  separador: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  linea: { flex: 1, height: 1 },
  social: {
    flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46,
    borderRadius: 8, borderWidth: 1, paddingHorizontal: 16,
  },
});
