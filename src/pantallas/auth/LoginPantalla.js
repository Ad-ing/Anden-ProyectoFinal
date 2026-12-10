// Pantalla 1: Inicio de sesión. El rol de la cuenta (pasajero o admin)
// decide qué navegación se muestra después (ver App.js).

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Pantalla from '../../componentes/Pantalla';
import Logo from '../../componentes/Logo';
import Segmentado from '../../componentes/Segmentado';
import Campo from '../../componentes/Campo';
import Boton from '../../componentes/Boton';
import { useApp } from '../../contexto/AppContext';
import { useTema } from '../../contexto/TemaContext';
import { mensaje } from '../../utils/avisos';

export default function LoginPantalla({ navigation }) {
  const { iniciarSesion } = useApp();
  const { c } = useTema();
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');

  function entrar() {
    if (!usuario.trim() || !contrasena) {
      setError('Escribe tu usuario y tu contraseña.');
      return;
    }
    const resultado = iniciarSesion(usuario, contrasena);
    if (!resultado.ok) setError(resultado.error);
  }

  const noDisponible = () => mensaje('Versión de prueba', 'El inicio con redes sociales está simulado.');

  return (
    <Pantalla centrado>
      <View style={{ marginBottom: 12 }}>
        <Logo tamano={58} />
      </View>

      <Segmentado
        opciones={[
          { valor: 'login', texto: 'Iniciar sesión' },
          { valor: 'registro', texto: 'Crear cuenta' },
        ]}
        valor="login"
        onCambiar={(v) => v === 'registro' && navigation.navigate('Registro')}
      />

      <Campo
        etiqueta="Usuario"
        placeholder="Usuario o correo"
        value={usuario}
        onChangeText={(t) => { setUsuario(t); setError(''); }}
      />
      <Campo
        etiqueta="Contraseña"
        placeholder="Tu contraseña"
        secureTextEntry
        value={contrasena}
        onChangeText={(t) => { setContrasena(t); setError(''); }}
        onSubmitEditing={entrar}
      />

      <Pressable onPress={() => mensaje('Recuperar contraseña', 'En la versión de prueba las contraseñas son 1234 (pasajeros) y admin (administrador).')}>
        <Text style={[estilos.enlace, { color: c.verde }]}>¿Olvidaste tu contraseña?</Text>
      </Pressable>

      {error ? <Text style={[estilos.error, { color: c.rojo }]}>{error}</Text> : null}

      <Boton titulo="Iniciar sesión" onPress={entrar} />

      <View style={estilos.redes}>
        <Pressable onPress={noDisponible} accessibilityLabel="Entrar con Apple">
          <Ionicons name="logo-apple" size={34} color={c.texto} />
        </Pressable>
        <Pressable onPress={noDisponible} accessibilityLabel="Entrar con Google">
          <Ionicons name="logo-google" size={32} color="#EA4335" />
        </Pressable>
        <Pressable onPress={noDisponible} accessibilityLabel="Entrar con Facebook">
          <Ionicons name="logo-facebook" size={34} color="#1877F2" />
        </Pressable>
      </View>

      <Text style={[estilos.pista, { color: c.textoSuave }]}>
        Cuentas de prueba: victor / 1234 (pasajero) · admin / admin (administrador)
      </Text>
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  enlace: { textAlign: 'right', fontSize: 13, fontWeight: '600' },
  error: { textAlign: 'center', fontWeight: '600' },
  redes: { flexDirection: 'row', justifyContent: 'center', gap: 32, marginTop: 8 },
  pista: { textAlign: 'center', fontSize: 12, marginTop: 8 },
});
