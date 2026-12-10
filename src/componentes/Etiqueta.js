// Etiqueta pequeña en forma de pastilla: "Operando", "Con demoras",
// "Activa", "Bloqueada", "Admin"...  tipo: ok | alerta | peligro | neutro

import { View, Text, StyleSheet } from 'react-native';
import { useTema } from '../contexto/TemaContext';

export default function Etiqueta({ texto, tipo = 'ok', icono }) {
  const { c } = useTema();
  const tipos = {
    ok: { fondo: c.verde, texto: c.textoSobreVerde },
    alerta: { fondo: c.rojoClaro, texto: c.rojoTexto },
    peligro: { fondo: c.rojo, texto: '#FFFFFF' },
    neutro: { fondo: c.entrada, texto: c.texto },
  };
  const t = tipos[tipo];
  return (
    <View style={[estilos.pastilla, { backgroundColor: t.fondo }]}>
      {icono}
      <Text style={[estilos.texto, { color: t.texto }]}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  pastilla: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  texto: { fontSize: 13, fontWeight: '600' },
});
