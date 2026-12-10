// Cómo se muestra cada estado de línea y de tarjeta.
// "tipo" decide el color de la etiqueta (ver componentes/Etiqueta.js).

export const ESTADOS_LINEA = {
  normal: { pasajero: 'Operando', admin: 'Normal', tipo: 'ok' },
  demoras: { pasajero: 'Con demoras', admin: 'Con demoras', tipo: 'alerta' },
  detenida: { pasajero: 'Detenida', admin: 'Detenida', tipo: 'peligro' },
};

export const ESTADOS_TARJETA = {
  activa: { texto: 'Activa', tipo: 'ok' },
  bloqueada: { texto: 'Bloqueada', tipo: 'alerta' },
};
