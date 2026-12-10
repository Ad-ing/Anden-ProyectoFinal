// Contenedor base de cada pantalla: respeta la barra de estado del
// teléfono (SafeArea), pone el color de fondo del tema y permite scroll.

import { ScrollView, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTema } from '../contexto/TemaContext';

export default function Pantalla({ children, scroll = true, centrado = false }) {
  const { c } = useTema();
  return (
    <SafeAreaView edges={['top']} style={[estilos.base, { backgroundColor: c.fondo }]}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[estilos.contenido, centrado && estilos.centrado]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[estilos.contenido, { flex: 1 }]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  base: { flex: 1 },
  contenido: { padding: 20, paddingBottom: 32, gap: 16 },
  centrado: { flexGrow: 1, justifyContent: 'center' },
});
