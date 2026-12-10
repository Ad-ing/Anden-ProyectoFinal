// Campo de texto con su etiqueta arriba (Usuario, Contraseña, Correo...).
// Si es un campo de contraseña (secureTextEntry), muestra un ícono de ojo
// a la derecha para ver u ocultar lo que se escribe.

import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../contexto/TemaContext';

export default function Campo({ etiqueta, estilo, multilinea = false, secureTextEntry = false, ...props }) {
  const { c } = useTema();
  const [visible, setVisible] = useState(false); // ¿se ve la contraseña?
  const esContrasena = secureTextEntry;

  return (
    <View style={[{ gap: 6 }, estilo]}>
      {etiqueta ? <Text style={[estilos.etiqueta, { color: c.texto }]}>{etiqueta}</Text> : null}
      <View>
        <TextInput
          placeholderTextColor={c.textoSuave}
          autoCapitalize="none"
          multiline={multilinea}
          secureTextEntry={esContrasena && !visible}
          autoCorrect={esContrasena ? false : undefined}
          style={[
            estilos.entrada,
            { backgroundColor: c.entrada, borderColor: c.borde, color: c.texto },
            multilinea && estilos.multilinea,
            esContrasena && estilos.conOjo,
          ]}
          {...props}
        />
        {esContrasena && (
          <Pressable
            onPress={() => setVisible(!visible)}
            hitSlop={8}
            style={estilos.ojo}
            accessibilityRole="button"
            accessibilityLabel={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            <Ionicons name={visible ? 'eye-off-outline' : 'eye-outline'} size={22} color={c.textoSuave} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  etiqueta: { fontSize: 15, fontWeight: '500' },
  entrada: { minHeight: 48, borderRadius: 10, borderWidth: 1, paddingHorizontal: 14, fontSize: 16 },
  multilinea: { minHeight: 90, paddingTop: 12, textAlignVertical: 'top' },
  conOjo: { paddingRight: 48 }, // deja espacio para el ícono
  ojo: { position: 'absolute', right: 0, top: 0, bottom: 0, width: 48, alignItems: 'center', justifyContent: 'center' },
});
