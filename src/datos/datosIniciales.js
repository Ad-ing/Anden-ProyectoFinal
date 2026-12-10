// Datos simulados de Andén (no son datos reales del Metro).
// Se cargan la primera vez que se abre la app. Después, cada cambio
// (recargas, bloqueos, estado de líneas...) se guarda en el teléfono
// con AsyncStorage, desde src/contexto/AppContext.js.

import { fechaISO } from '../utils/formato';

export const PRECIO_VIAJE = 60; // pasaje sencillo
export const PRECIO_INTEGRADO = 120; // tarifa integrada (con trasbordo)

// Devuelve una fecha "hace N días" a una hora dada, para que el
// historial de prueba siempre se vea reciente (Hoy, Ayer...).
function haceDias(dias, hora, minuto) {
  const f = new Date();
  f.setDate(f.getDate() - dias);
  f.setHours(hora, minuto, 0, 0);
  return fechaISO(f);
}

export function crearDatosIniciales() {
  return {
    usuarios: [
      {
        id: 'u1',
        nombre: 'Victor Campusano',
        usuario: 'victor',
        correo: 'victor@gmail.com',
        telefono: '809-545-4544',
        contrasena: '1234',
        rol: 'pasajero',
        tarjetaId: 't1',
        desde: 2026,
        metodosPago: [{ id: 'p1', tipo: 'Tarjeta de crédito', ultimos: '1441' }],
      },
      {
        id: 'u2',
        nombre: 'Melissa Toribio',
        usuario: 'melissa',
        correo: 'melissa@gmail.com',
        telefono: '809-555-1020',
        contrasena: '1234',
        rol: 'pasajero',
        tarjetaId: 't2',
        desde: 2026,
        metodosPago: [],
      },
      {
        id: 'u3',
        nombre: 'Antony Marte',
        usuario: 'antony',
        correo: 'antony@gmail.com',
        telefono: '829-555-3344',
        contrasena: '1234',
        rol: 'pasajero',
        tarjetaId: 't3',
        desde: 2026,
        metodosPago: [],
      },
      {
        id: 'u0',
        nombre: 'Administrador',
        usuario: 'admin',
        correo: 'admin@anden.do',
        telefono: '',
        contrasena: 'admin',
        rol: 'admin',
        tarjetaId: null,
        desde: 2026,
        metodosPago: [],
      },
    ],

    tarjetas: [
      { id: 't1', numero: '4410005131', saldo: 300, estado: 'activa', duenoId: 'u1' },
      { id: 't2', numero: '4410005845', saldo: 540, estado: 'activa', duenoId: 'u2' },
      { id: 't3', numero: '4410009595', saldo: 120, estado: 'bloqueada', duenoId: 'u3' },
    ],

    // tipo 'viaje' resta saldo; tipo 'recarga' suma saldo
    movimientos: [
      { id: 'm1', tarjetaId: 't1', tipo: 'recarga', fecha: haceDias(0, 8, 40), lugar: 'Desde la App', monto: 300 },
      { id: 'm2', tarjetaId: 't1', tipo: 'viaje', fecha: haceDias(1, 18, 50), lugar: 'Estación Mamá Tingó', monto: 60 },
      { id: 'm3', tarjetaId: 't1', tipo: 'viaje', fecha: haceDias(1, 6, 50), lugar: 'Estación Juan Pablo Duarte', monto: 60 },
      { id: 'm4', tarjetaId: 't1', tipo: 'viaje', fecha: haceDias(2, 20, 50), lugar: 'Estación Mamá Tingó', monto: 60 },
      { id: 'm5', tarjetaId: 't2', tipo: 'recarga', fecha: haceDias(1, 9, 15), lugar: 'Desde la App', monto: 600 },
      { id: 'm6', tarjetaId: 't2', tipo: 'viaje', fecha: haceDias(0, 7, 5), lugar: 'Estación Pedro Mir', monto: 60 },
      { id: 'm7', tarjetaId: 't3', tipo: 'viaje', fecha: haceDias(3, 17, 30), lugar: 'Estación Centro de los Héroes', monto: 60 },
    ],

    // estado: 'normal' | 'demoras' | 'detenida'
    lineas: [
      {
        id: 'l1',
        nombre: 'Línea 1',
        numero: '1',
        estado: 'normal',
        motivo: 'Servicio normal en todas las estaciones. Tren cada 10 minutos.',
        actualizado: haceDias(0, 7, 0),
        estaciones: [
          'Mamá Tingó', 'Gregorio Urbano Gilbert', 'Gregorio Luperón',
          'José Francisco Peña Gómez', 'Hermanas Mirabal', 'Máximo Gómez',
          'Los Taínos', 'Pedro Livio Cedeño', 'Manuel Arturo Peña Batlle',
          'Juan Pablo Duarte', 'Juan Bosch', 'Casandra Damirón',
          'Joaquín Balaguer', 'Amín Abel', 'Francisco Alberto Caamaño',
          'Centro de los Héroes',
        ],
        trasbordos: { 'Juan Pablo Duarte': 'Línea 2' },
      },
      {
        id: 'l2',
        nombre: 'Línea 2',
        numero: '2',
        estado: 'demoras',
        motivo: 'Mantenimiento de vías. Demora hasta 10 minutos.',
        actualizado: haceDias(0, 7, 0),
        estaciones: [
          'María Montez', 'Pedro Francisco Bonó', 'Francisco Gregorio Billini',
          'Ulises Francisco Espaillat', 'Pedro Mir', 'Freddy Beras Goico',
          'Juan Ulises García Saleta', 'Juan Pablo Duarte',
          'Coronel Rafael Tomás Fernández', 'Mauricio Báez', 'Ramón Cáceres',
          'Horacio Vásquez', 'Manuel de Jesús Galván', 'Eduardo Brito',
        ],
        trasbordos: { 'Juan Pablo Duarte': 'Línea 1', 'Eduardo Brito': 'Teleférico' },
      },
      {
        id: 'tf',
        nombre: 'Teleférico',
        numero: 'T',
        estado: 'detenida',
        motivo: 'Lluvias fuertes. El servicio se reanudará cuando las condiciones sean seguras.',
        actualizado: haceDias(0, 7, 0),
        estaciones: ['Gualey', 'Tres Brazos', 'Sabana Perdida', 'Charles de Gaulle'],
        trasbordos: { Gualey: 'Línea 2' },
      },
    ],
  };
}
