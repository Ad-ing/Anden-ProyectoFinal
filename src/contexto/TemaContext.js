// Tema oscuro / claro de toda la app.
// Por defecto sigue el tema del teléfono; si el usuario lo cambia en
// Perfil, su elección se guarda con AsyncStorage.

import { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colores, fijos } from '../tema/colores';

const CLAVE_TEMA = 'anden:tema';
const TemaContext = createContext(null);

export function TemaProvider({ children }) {
  const temaTelefono = useColorScheme(); // 'light' | 'dark' | null
  const [eleccion, setEleccion] = useState(null); // 'oscuro' | 'claro' | null

  useEffect(() => {
    AsyncStorage.getItem(CLAVE_TEMA)
      .then((guardado) => guardado && setEleccion(guardado))
      .catch(() => {});
  }, []);

  const modo = eleccion ?? (temaTelefono === 'light' ? 'claro' : 'oscuro');

  function alternarTema() {
    const nuevo = modo === 'oscuro' ? 'claro' : 'oscuro';
    setEleccion(nuevo);
    AsyncStorage.setItem(CLAVE_TEMA, nuevo).catch(() => {});
  }

  // c = colores del tema actual + colores fijos (verde, rojo...)
  const c = { ...colores[modo], ...fijos };

  return (
    <TemaContext.Provider value={{ modo, c, alternarTema }}>
      {children}
    </TemaContext.Provider>
  );
}

export const useTema = () => useContext(TemaContext);
