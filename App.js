// Punto de entrada de Andén.
// 1) Envuelve la app con el tema y con los datos (contextos).
// 2) Según la sesión, muestra: acceso (sin sesión), pasajero o administrador.

import { View, ActivityIndicator, Platform, StyleSheet } from 'react-native';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { AppProvider, useApp } from './src/contexto/AppContext';
import { TemaProvider, useTema } from './src/contexto/TemaContext';
import NavegacionAuth from './src/navegacion/NavegacionAuth';
import NavegacionPasajero from './src/navegacion/NavegacionPasajero';
import NavegacionAdmin from './src/navegacion/NavegacionAdmin';

export default function App() {
  return (
    <SafeAreaProvider>
      <TemaProvider>
        <AppProvider>
          <Raiz />
        </AppProvider>
      </TemaProvider>
    </SafeAreaProvider>
  );
}

function Raiz() {
  const { cargando, usuario } = useApp();
  const { c, modo } = useTema();

  // Tema de React Navigation con nuestros colores (evita destellos blancos)
  const base = modo === 'oscuro' ? DarkTheme : DefaultTheme;
  const temaNavegacion = {
    ...base,
    colors: { ...base.colors, background: c.fondo, card: c.fondo, text: c.texto, border: c.borde, primary: c.verde },
  };

  return (
    // En la web la app se centra con ancho de teléfono
    <View style={[estilos.exterior, { backgroundColor: modo === 'oscuro' ? '#000' : '#DADADA' }]}>
      <View style={[estilos.app, { backgroundColor: c.fondo }]}>
        <StatusBar style={modo === 'oscuro' ? 'light' : 'dark'} />
        {cargando ? (
          <View style={estilos.cargando}>
            <ActivityIndicator size="large" color={c.verde} />
          </View>
        ) : (
          <NavigationContainer theme={temaNavegacion}>
            {!usuario ? (
              <NavegacionAuth />
            ) : usuario.rol === 'admin' ? (
              <NavegacionAdmin />
            ) : (
              <NavegacionPasajero />
            )}
          </NavigationContainer>
        )}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  exterior: { flex: 1, alignItems: 'center' },
  app: { flex: 1, width: '100%', maxWidth: Platform.OS === 'web' ? 480 : undefined },
  cargando: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
