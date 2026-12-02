export const MESAS_SHIMAYA = [
  { id: 1, nombre: 'Mesa 1', capacidad: 6 },
  { id: 2, nombre: 'Mesa 2', capacidad: 6 },
  { id: 3, nombre: 'Mesa 3', capacidad: 5 },
  { id: 4, nombre: 'Mesa 4', capacidad: 6 },
  { id: 5, nombre: 'Mesa 5', capacidad: 6 },
  { id: 6, nombre: 'Mesa 6', capacidad: 4 },
  { id: 7, nombre: 'Mesa 7', capacidad: 4 },
  { id: 8, nombre: 'Mesa 8', capacidad: 6 },
  { id: 9, nombre: 'Mesa 9', capacidad: 3 },
];

export const HORARIOS_DISPONIBLES = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM',
];

export const HORARIOS_TARDE = [
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM',
];

export const HORARIOS_MANANA = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
];

export const RESERVAS_INICIALES = [
  {
    id: 'res-1',
    nombre: 'Sr. Gutierrez',
    email: 'gutierrez@company.com',
    telefono: '+51 987 654 321',
    fecha: '2026-10-21',
    hora: '09:00 AM',
    mesaId: 2,
    personas: 6,
    estado: 'Activo',
    ocasion: 'Reunión laboral',
    precio: 29.0,
  },
  {
    id: 'res-2',
    nombre: 'Srta. Sara Vela',
    email: 'sara.vela@studio.io',
    telefono: '+51 912 345 678',
    fecha: '2026-10-21',
    hora: '08:00 AM',
    mesaId: 2,
    personas: 2,
    estado: 'Pendiente',
    ocasion: 'Desayuno',
    precio: 0.0,
  },
  {
    id: 'res-3',
    nombre: 'Sr. Rodas',
    email: 'rodas@correo.pe',
    telefono: '+51 999 888 777',
    fecha: '2026-10-21',
    hora: '06:00 PM',
    mesaId: 2,
    personas: 5,
    estado: 'Activo',
    ocasion: 'Cumpleaños',
    precio: 145.0,
  },
  {
    id: 'res-4',
    nombre: 'Nicolas',
    email: 'nicolas@agency.fr',
    telefono: '+51 945 111 222',
    fecha: '2026-10-21',
    hora: '10:00 AM',
    mesaId: 7,
    personas: 4,
    estado: 'Cancelado',
    ocasion: 'Ninguna',
    precio: 29.0,
  },
  {
    id: 'res-5',
    nombre: 'Sra. Huaman',
    email: 'huaman@labs.jp',
    telefono: '+51 934 555 666',
    fecha: '2026-10-21',
    hora: '06:00 PM',
    mesaId: 5,
    personas: 4,
    estado: 'Vencido',
    ocasion: 'Aniversario',
    precio: 89.0,
  },
];

/**
 * Verifica si una mesa específica ya está ocupada en una fecha y hora.
 * Ignora reservas con estado 'Cancelado' o la propia reserva si se está editando.
 */
export function detectarConflicto(reservas, { fecha, hora, mesaId, idActual = null }) {
  return reservas.some(
    (r) =>
      r.id !== idActual &&
      r.estado !== 'Cancelado' &&
      r.fecha === fecha &&
      r.hora === hora &&
      Number(r.mesaId) === Number(mesaId)
  );
}

/**
 * Encuentra la primera mesa disponible que soporte la cantidad de personas
 * para una fecha y hora determinadas.
 */
export function buscarMesaDisponible(reservas, fecha, hora, personas) {
  const mesasAptas = MESAS_SHIMAYA.filter((m) => m.capacidad >= Number(personas));
  return mesasAptas.find(
    (mesa) => !detectarConflicto(reservas, { fecha, hora, mesaId: mesa.id })
  ) || null;
}

/**
 * Formatea YYYY-MM-DD a un texto legible en español.
 */
export function formatearFechaLarga(fechaISO) {
  if (!fechaISO) return '';
  const [year, month, day] = fechaISO.split('-').map(Number);
  const fecha = new Date(year, month - 1, day);
  return fecha.toLocaleDateString('es-PE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}