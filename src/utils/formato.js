// Funciones pequeñas para mostrar dinero, fechas y números de tarjeta.

const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
const dosDigitos = (n) => String(n).padStart(2, '0');

// 300 -> "RD$ 300" | 1200 -> "RD$ 1,200"
export function dinero(monto) {
  const entero = Math.round(Number(monto) || 0);
  return 'RD$ ' + String(entero).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// "4410005131" -> "*****5131"
export function ocultarNumero(numero) {
  return '*****' + String(numero).slice(-4);
}

// Date -> "2026-12-07T08:40" (hora local, sin zona horaria)
export function fechaISO(fecha = new Date()) {
  return (
    `${fecha.getFullYear()}-${dosDigitos(fecha.getMonth() + 1)}-${dosDigitos(fecha.getDate())}` +
    `T${dosDigitos(fecha.getHours())}:${dosDigitos(fecha.getMinutes())}`
  );
}

// "2026-12-07T08:40" -> Date (se lee a mano para que funcione igual en todos los teléfonos)
export function leerFecha(texto) {
  const [dia, hora = '00:00'] = texto.split('T');
  const [a, m, d] = dia.split('-').map(Number);
  const [h, min] = hora.split(':').map(Number);
  return new Date(a, m - 1, d, h, min);
}

// "2026-12-07T08:40" -> "8:40 a.m."
export function hora(texto) {
  const f = leerFecha(texto);
  const h = f.getHours();
  const sufijo = h < 12 ? 'a.m.' : 'p.m.';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${dosDigitos(f.getMinutes())} ${sufijo}`;
}

// "2026-12-07T08:40" -> "07/12/2026"
export function fechaCorta(texto) {
  const f = leerFecha(texto);
  return `${dosDigitos(f.getDate())}/${dosDigitos(f.getMonth() + 1)}/${f.getFullYear()}`;
}

// Título de cada grupo del historial: "Hoy - 7 DIC", "Ayer - 6 DIC" o "3 DIC"
export function etiquetaDia(texto) {
  const f = leerFecha(texto);
  const hoy = new Date();
  const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const inicioDia = new Date(f.getFullYear(), f.getMonth(), f.getDate());
  const dias = Math.round((inicioHoy - inicioDia) / 86400000);
  const base = `${f.getDate()} ${MESES[f.getMonth()]}`;
  if (dias === 0) return `Hoy - ${base}`;
  if (dias === 1) return `Ayer - ${base}`;
  return base;
}

// "Hoy, 6:50 a.m." o "3 DIC, 6:50 a.m."
export function diaYHora(texto) {
  const dia = etiquetaDia(texto).split(' - ')[0];
  return `${dia}, ${hora(texto)}`;
}

// Para "Actualizado hace 3 min"
export function haceCuanto(texto) {
  const minutos = Math.max(0, Math.round((Date.now() - leerFecha(texto).getTime()) / 60000));
  if (minutos < 1) return 'hace un momento';
  if (minutos < 60) return `hace ${minutos} min`;
  const horas = Math.round(minutos / 60);
  if (horas < 24) return `hace ${horas} h`;
  return `hace ${Math.round(horas / 24)} días`;
}

// Agrupa movimientos por día: [{ titulo: "Hoy - 7 DIC", items: [...] }, ...]
// (la lista debe venir ordenada del más reciente al más viejo)
export function agruparPorDia(movimientos) {
  const grupos = [];
  movimientos.forEach((m) => {
    const titulo = etiquetaDia(m.fecha);
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.titulo === titulo) ultimo.items.push(m);
    else grupos.push({ titulo, items: [m] });
  });
  return grupos;
}
