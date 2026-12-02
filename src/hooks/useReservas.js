import { useState, useEffect } from 'react';
import {
  RESERVAS_INICIALES,
  detectarConflicto,
  buscarMesaDisponible,
} from '../utils/reservasUtils';

const STORAGE_KEY = 'shimaya_reservas_v1';

export function useReservas() {
  const [reservas, setReservas] = useState(() => {
    try {
      const guardadas = localStorage.getItem(STORAGE_KEY);
      return guardadas ? JSON.parse(guardadas) : RESERVAS_INICIALES;
    } catch {
      return RESERVAS_INICIALES;
    }
  });

  const [conflictosActivos, setConflictosActivos] = useState([]);

  // Efecto 1: Persistir reservas automáticamente en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
    } catch (error) {
      console.error('Error al guardar en localStorage:', error);
    }
  }, [reservas]);

  // Efecto 2: Auditar conflictos de horario en tiempo real
  useEffect(() => {
    const mapa = new Map();
    const duplicados = [];

    reservas.forEach((r) => {
      if (r.estado === 'Cancelado') return;
      const clave = `${r.fecha}|${r.hora}|${r.mesaId}`;
      if (mapa.has(clave)) {
        duplicados.push(r.id);
      } else {
        mapa.set(clave, r.id);
      }
    });

    setConflictosActivos(duplicados);
  }, [reservas]);

  // Crear reserva (asigna mesa automáticamente si no se especifica)
  const agregarReserva = (datos) => {
    let mesaAsignada = datos.mesaId ? Number(datos.mesaId) : null;

    if (!mesaAsignada) {
      const mesaLibre = buscarMesaDisponible(
        reservas,
        datos.fecha,
        datos.hora,
        datos.personas
      );
      if (!mesaLibre) {
        return {
          ok: false,
          error: 'No hay mesas disponibles para esa fecha, hora y cantidad de personas.',
        };
      }
      mesaAsignada = mesaLibre.id;
    } else if (
      detectarConflicto(reservas, {
        fecha: datos.fecha,
        hora: datos.hora,
        mesaId: mesaAsignada,
      })
    ) {
      return {
        ok: false,
        error: `La Mesa ${mesaAsignada} ya está reservada el ${datos.fecha} a las ${datos.hora}.`,
      };
    }

    const nuevaReserva = {
      id: `res-${Date.now()}`,
      nombre: datos.nombre.trim(),
      email: datos.email?.trim() || 'cliente@shimaya.pe',
      telefono: datos.telefono?.trim() || '+51 900 000 000',
      fecha: datos.fecha,
      hora: datos.hora,
      mesaId: mesaAsignada,
      personas: Number(datos.personas),
      estado: datos.estado || 'Activo',
      ocasion: datos.ocasion || 'Ninguna',
      precio: Number(datos.precio || 0),
    };

    setReservas((prev) => [nuevaReserva, ...prev]);
    return { ok: true, reserva: nuevaReserva };
  };

  // Editar reserva existente evitando conflictos
  const editarReserva = (id, datosActualizados) => {
    const hayConflicto = detectarConflicto(reservas, {
      fecha: datosActualizados.fecha,
      hora: datosActualizados.hora,
      mesaId: datosActualizados.mesaId,
      idActual: id,
    });

    if (hayConflicto && datosActualizados.estado !== 'Cancelado') {
      return {
        ok: false,
        error: `Conflicto: La Mesa ${datosActualizados.mesaId} ya está ocupada en ese horario.`,
      };
    }

    setReservas((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              ...datosActualizados,
              mesaId: Number(datosActualizados.mesaId),
              personas: Number(datosActualizados.personas),
            }
          : r
      )
    );
    return { ok: true };
  };

  // Eliminar reserva
  const eliminarReserva = (id) => {
    setReservas((prev) => prev.filter((r) => r.id !== id));
  };

  return {
    reservas,
    conflictosActivos,
    agregarReserva,
    editarReserva,
    eliminarReserva,
  };
}