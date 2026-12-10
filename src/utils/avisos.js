// Mensajes emergentes que funcionan igual en el teléfono y en la web.
// En la web, Alert de React Native no hace nada, así que se usa
// window.alert / window.confirm del navegador.

import { Alert, Platform } from 'react-native';

export function mensaje(titulo, texto = '') {
  if (Platform.OS === 'web') {
    window.alert(texto ? `${titulo}\n\n${texto}` : titulo);
  } else {
    Alert.alert(titulo, texto);
  }
}

// Pide confirmación y, si el usuario acepta, ejecuta alAceptar()
export function confirmar(titulo, texto, alAceptar, textoBoton = 'Aceptar') {
  if (Platform.OS === 'web') {
    if (window.confirm(`${titulo}\n\n${texto}`)) alAceptar();
  } else {
    Alert.alert(titulo, texto, [
      { text: 'Cancelar', style: 'cancel' },
      { text: textoBoton, style: 'destructive', onPress: alAceptar },
    ]);
  }
}
