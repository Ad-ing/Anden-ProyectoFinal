// "Cerebro" de la app: guarda los datos (usuarios, tarjetas, movimientos,
// líneas) y la sesión, y ofrece las acciones que usan las pantallas:
// iniciar sesión, recargar, bloquear tarjeta, cambiar estado de línea...
// Cada cambio se guarda en el teléfono con AsyncStorage, así que los
// datos se mantienen al cerrar la app.

import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { crearDatosIniciales, PRECIO_VIAJE } from '../datos/datosIniciales';
import { fechaISO } from '../utils/formato';

const CLAVE_DATOS = 'anden:datos';
const CLAVE_SESION = 'anden:sesion';
const AppContext = createContext(null);

const nuevoId = (prefijo) => prefijo + Date.now() + Math.floor(Math.random() * 1000);

export function AppProvider({ children }) {
  const [datos, setDatos] = useState(null);
  const [sesionId, setSesionId] = useState(null);
  const [cargando, setCargando] = useState(true);

  // 1. Al abrir la app: leer lo guardado o usar los datos de prueba
  useEffect(() => {
    (async () => {
      try {
        const [guardados, sesion] = await Promise.all([
          AsyncStorage.getItem(CLAVE_DATOS),
          AsyncStorage.getItem(CLAVE_SESION),
        ]);
        setDatos(guardados ? JSON.parse(guardados) : crearDatosIniciales());
        setSesionId(sesion);
      } catch {
        setDatos(crearDatosIniciales());
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  // 2. Cada vez que cambian los datos o la sesión, se guardan
  useEffect(() => {
    if (datos) AsyncStorage.setItem(CLAVE_DATOS, JSON.stringify(datos)).catch(() => {});
  }, [datos]);

  useEffect(() => {
    if (cargando) return;
    if (sesionId) AsyncStorage.setItem(CLAVE_SESION, sesionId).catch(() => {});
    else AsyncStorage.removeItem(CLAVE_SESION).catch(() => {});
  }, [sesionId, cargando]);

  // Datos de la persona que inició sesión
  const usuario = datos?.usuarios.find((u) => u.id === sesionId) ?? null;
  const tarjeta = datos?.tarjetas.find((t) => t.id === usuario?.tarjetaId) ?? null;

  // Movimientos de una tarjeta, del más reciente al más viejo
  function movimientosDe(tarjetaId) {
    return datos.movimientos
      .filter((m) => m.tarjetaId === tarjetaId)
      .sort((a, b) => b.fecha.localeCompare(a.fecha));
  }

  // ---------- Sesión ----------

  function iniciarSesion(usuarioOCorreo, contrasena) {
    const buscado = usuarioOCorreo.trim().toLowerCase();
    const encontrado = datos.usuarios.find(
      (u) => u.usuario.toLowerCase() === buscado || u.correo.toLowerCase() === buscado
    );
    if (!encontrado || encontrado.contrasena !== contrasena) {
      return { ok: false, error: 'Usuario o contraseña incorrectos.' };
    }
    setSesionId(encontrado.id);
    return { ok: true };
  }

  function registrar({ nombre, correo, usuario: nombreUsuario, contrasena, numeroTarjeta }) {
    const correoMin = correo.trim().toLowerCase();
    const usuarioMin = nombreUsuario.trim().toLowerCase();
    if (datos.usuarios.some((u) => u.correo.toLowerCase() === correoMin)) {
      return { ok: false, error: 'Ya existe una cuenta con ese correo.' };
    }
    if (datos.usuarios.some((u) => u.usuario.toLowerCase() === usuarioMin)) {
      return { ok: false, error: 'Ese nombre de usuario ya está en uso.' };
    }
    if (datos.tarjetas.some((t) => t.numero === numeroTarjeta)) {
      return { ok: false, error: 'Esa tarjeta ya está vinculada a otra cuenta.' };
    }

    const idUsuario = nuevoId('u');
    const idTarjeta = nuevoId('t');
    const nuevoUsuario = {
      id: idUsuario,
      nombre: nombre.trim(),
      usuario: usuarioMin,
      correo: correoMin,
      telefono: '',
      contrasena,
      rol: 'pasajero', // las cuentas nuevas siempre son de pasajero
      tarjetaId: idTarjeta,
      desde: new Date().getFullYear(),
      metodosPago: [],
    };
    const nuevaTarjeta = { id: idTarjeta, numero: numeroTarjeta, saldo: 0, estado: 'activa', duenoId: idUsuario };

    setDatos((d) => ({
      ...d,
      usuarios: [...d.usuarios, nuevoUsuario],
      tarjetas: [...d.tarjetas, nuevaTarjeta],
    }));
    setSesionId(idUsuario);
    return { ok: true };
  }

  function cerrarSesion() {
    setSesionId(null);
  }

  // ---------- Pasajero ----------

  // Recarga simulada. Devuelve los datos del comprobante.
  function recargar(monto, metodo) {
    if (!tarjeta || tarjeta.estado !== 'activa') {
      return { ok: false, error: 'Tu tarjeta está bloqueada. No se puede recargar.' };
    }
    const fecha = fechaISO();
    const movimiento = {
      id: nuevoId('m'),
      tarjetaId: tarjeta.id,
      tipo: 'recarga',
      fecha,
      lugar: 'Desde la App',
      monto,
      metodo: `${metodo.tipo} ****${metodo.ultimos}`,
    };
    setDatos((d) => ({
      ...d,
      movimientos: [...d.movimientos, movimiento],
      tarjetas: d.tarjetas.map((t) => (t.id === tarjeta.id ? { ...t, saldo: t.saldo + monto } : t)),
    }));
    return {
      ok: true,
      comprobante: {
        codigo: 'AND-' + String(Date.now()).slice(-8),
        monto,
        fecha,
        metodo: movimiento.metodo,
        saldoNuevo: tarjeta.saldo + monto,
        numeroTarjeta: tarjeta.numero,
      },
    };
  }

  // Solo para la demostración: descuenta un pasaje como si pasara por el torniquete
  function simularViaje() {
    if (!tarjeta) return { ok: false, error: 'No tienes tarjeta vinculada.' };
    if (tarjeta.estado !== 'activa') return { ok: false, error: 'Tu tarjeta está bloqueada.' };
    if (tarjeta.saldo < PRECIO_VIAJE) return { ok: false, error: 'Saldo insuficiente. Recarga tu tarjeta.' };

    const todas = datos.lineas.filter((l) => l.id !== 'tf').flatMap((l) => l.estaciones);
    const estacion = todas[Math.floor(Math.random() * todas.length)];
    const movimiento = {
      id: nuevoId('m'),
      tarjetaId: tarjeta.id,
      tipo: 'viaje',
      fecha: fechaISO(),
      lugar: `Estación ${estacion}`,
      monto: PRECIO_VIAJE,
    };
    setDatos((d) => ({
      ...d,
      movimientos: [...d.movimientos, movimiento],
      tarjetas: d.tarjetas.map((t) => (t.id === tarjeta.id ? { ...t, saldo: t.saldo - PRECIO_VIAJE } : t)),
    }));
    return { ok: true, estacion };
  }

  function agregarMetodoPago(ultimos, tipo) {
    const metodo = { id: nuevoId('p'), tipo, ultimos };
    setDatos((d) => ({
      ...d,
      usuarios: d.usuarios.map((u) =>
        u.id === usuario.id ? { ...u, metodosPago: [...u.metodosPago, metodo] } : u
      ),
    }));
    return metodo;
  }

  function editarPerfil({ nombre, correo, telefono }) {
    const correoMin = correo.trim().toLowerCase();
    if (datos.usuarios.some((u) => u.id !== usuario.id && u.correo.toLowerCase() === correoMin)) {
      return { ok: false, error: 'Ese correo ya lo usa otra cuenta.' };
    }
    setDatos((d) => ({
      ...d,
      usuarios: d.usuarios.map((u) =>
        u.id === usuario.id ? { ...u, nombre: nombre.trim(), correo: correoMin, telefono: telefono.trim() } : u
      ),
    }));
    return { ok: true };
  }

  // ---------- Pasajero y administrador ----------

  // estado: 'activa' | 'bloqueada'
  function cambiarEstadoTarjeta(tarjetaId, estado) {
    setDatos((d) => ({
      ...d,
      tarjetas: d.tarjetas.map((t) => (t.id === tarjetaId ? { ...t, estado } : t)),
    }));
  }

  // ---------- Administrador ----------

  function actualizarLinea(lineaId, estado, motivo) {
    setDatos((d) => ({
      ...d,
      lineas: d.lineas.map((l) =>
        l.id === lineaId ? { ...l, estado, motivo: motivo.trim(), actualizado: fechaISO() } : l
      ),
    }));
  }

  // Vuelve a los datos de prueba (útil antes de presentar)
  function restablecerDatos() {
    const iniciales = crearDatosIniciales();
    setDatos(iniciales);
    if (!iniciales.usuarios.some((u) => u.id === sesionId)) setSesionId(null);
  }

  const valor = {
    cargando,
    datos,
    usuario,
    tarjeta,
    movimientosDe,
    iniciarSesion,
    registrar,
    cerrarSesion,
    recargar,
    simularViaje,
    agregarMetodoPago,
    editarPerfil,
    cambiarEstadoTarjeta,
    actualizarLinea,
    restablecerDatos,
  };

  return <AppContext.Provider value={valor}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
