import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReservasContext } from '../context/ReservasContext';
import {
  MESAS_SHIMAYA,
  HORARIOS_MANANA,
  HORARIOS_TARDE,
  HORARIOS_DISPONIBLES,
  formatearFechaLarga,
} from '../utils/reservasUtils';

export default function AdminCalendarioPage() {
  const { reservas, agregarReserva, editarReserva, eliminarReserva } = useReservasContext();

  const [fechaFiltro, setFechaFiltro] = useState('2026-10-21');
  const [turno, setTurno] = useState('todos'); // 'todos' | 'manana' | 'tarde'
  const [reservaDetalle, setReservaDetalle] = useState(null);
  const [mostrarModalCrear, setMostrarModalCrear] = useState(false);
  const [alertaError, setAlertaError] = useState('');

  const [formNueva, setFormNueva] = useState({
    id: null,
    nombre: '',
    email: '',
    fecha: '2026-10-21',
    hora: '09:00 AM',
    mesaId: 1,
    personas: 4,
    estado: 'Activo',
  });

  const columnasHoras =
    turno === 'manana'
      ? HORARIOS_MANANA
      : turno === 'tarde'
      ? HORARIOS_TARDE
      : HORARIOS_DISPONIBLES;

  const reservasDelDia = reservas.filter(
    (r) => r.fecha === fechaFiltro && r.estado !== 'Cancelado'
  );

  const cambiarDia = (delta) => {
    const [y, m, d] = fechaFiltro.split('-').map(Number);
    const nueva = new Date(y, m - 1, d + delta);
    const iso = nueva.toISOString().split('T')[0];
    setFechaFiltro(iso);
  };

  const abrirModalNuevo = () => {
    setAlertaError('');
    setFormNueva({
      id: null,
      nombre: '',
      email: '',
      fecha: fechaFiltro,
      hora: '09:00 AM',
      mesaId: 1,
      personas: 4,
      estado: 'Activo',
    });
    setMostrarModalCrear(true);
  };

  const abrirModalEditar = (res) => {
    setAlertaError('');
    setFormNueva({
      id: res.id,
      nombre: res.nombre,
      email: res.email,
      fecha: res.fecha,
      hora: res.hora,
      mesaId: res.mesaId,
      personas: res.personas,
      estado: res.estado,
    });
    setReservaDetalle(null);
    setMostrarModalCrear(true);
  };

  const guardarReserva = (e) => {
    e.preventDefault();
    const res = formNueva.id
      ? editarReserva(formNueva.id, formNueva)
      : agregarReserva(formNueva);

    if (!res.ok) {
      setAlertaError(res.error);
      return;
    }
    setMostrarModalCrear(false);
  };

  const colorChip = (estado) => {
    if (estado === 'Activo') return 'bg-success-subtle text-success border border-success-subtle';
    if (estado === 'Pendiente') return 'bg-primary-subtle text-primary border border-primary-subtle';
    return 'bg-secondary-subtle text-secondary border';
  };

  return (
    <div className="container py-4">
      <div className="card border border-dark-subtle rounded-4 shimaya-shadow p-3 p-md-4 bg-white">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
          <div>
            <h1 className="h4 fw-bold mb-1">Administrador de Reservas</h1>
            <span className="badge bg-light text-dark border px-3 py-2 fs-6 fw-semibold">
              <i className="bi bi-calendar3 me-2 text-danger"></i>Calendario
            </span>
          </div>

          {/* Controles de fecha, turno y botón Crear */}
          <div className="d-flex flex-wrap align-items-center gap-2">
            <div className="input-group input-group-sm" style={{ width: 'auto' }}>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => cambiarDia(-1)}
                title="Día anterior"
              >
                <i className="bi bi-chevron-left"></i>
              </button>
              <input
                type="date"
                className="form-control"
                value={fechaFiltro}
                onChange={(e) => setFechaFiltro(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => cambiarDia(1)}
                title="Día siguiente"
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>

            <select
              className="form-select form-select-sm"
              style={{ width: 'auto' }}
              value={turno}
              onChange={(e) => setTurno(e.target.value)}
            >
              <option value="todos">Todo el día</option>
              <option value="manana">Mañana (8 AM - 12 PM)</option>
              <option value="tarde">Tarde/Noche (4 PM - 8:30 PM)</option>
            </select>

            <button
              type="button"
              onClick={abrirModalNuevo}
              className="btn btn-shimaya btn-sm px-3 fw-semibold"
            >
              <i className="bi bi-plus-lg me-1"></i>Crear
            </button>
          </div>
        </div>

        <p className="small text-muted mb-3">
          Mostrando programación para <strong>{formatearFechaLarga(fechaFiltro)}</strong> (
          {reservasDelDia.length} reservas activas). Haz clic en una reserva para ver detalles.
        </p>

        {/* Grilla interactiva */}
        <div className="table-responsive border rounded-3">
          <table className="table table-bordered mb-0 calendar-grid-table">
            <thead className="table-light text-center small">
              <tr>
                <th className="sticky-start bg-light">Mesa</th>
                {columnasHoras.map((hora) => (
                  <th key={hora}>{hora}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MESAS_SHIMAYA.map((mesa) => (
                <tr key={mesa.id}>
                  <td className="bg-light small fw-semibold">
                    {mesa.nombre}
                    <div className="text-muted fw-normal" style={{ fontSize: '0.72rem' }}>
                      1 - {mesa.capacidad} pers.
                    </div>
                  </td>

                  {columnasHoras.map((hora) => {
                    const res = reservasDelDia.find(
                      (r) => Number(r.mesaId) === mesa.id && r.hora === hora
                    );

                    return (
                      <td key={hora} className="p-1">
                        {res && (
                          <div
                            onClick={() => setReservaDetalle(res)}
                            className={`reservation-chip ${colorChip(res.estado)}`}
                          >
                            <div className="text-truncate">{res.nombre}</div>
                            <div style={{ fontSize: '0.68rem', opacity: 0.85 }}>
                              {res.personas} pers.
                            </div>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Botón inferior derecho: Listar reservas */}
        <div className="d-flex justify-content-end mt-4">
          <Link to="/admin/lista" className="btn btn-dark px-4">
            Listar reservas
          </Link>
        </div>
      </div>

      {/* Modal de Detalle de Reserva */}
      {reservaDetalle && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.35)' }}
          onClick={() => setReservaDetalle(null)}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content rounded-4 border-0 shimaya-shadow p-3">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <h2 className="h6 fw-bold mb-0">Reservación de {reservaDetalle.nombre}</h2>
                <button
                  type="button"
                  className="btn-close btn-sm"
                  onClick={() => setReservaDetalle(null)}
                ></button>
              </div>
              <p className="small text-muted mb-2">
                {formatearFechaLarga(reservaDetalle.fecha)} · {reservaDetalle.hora}
              </p>
              <div className="small mb-3 d-flex flex-column gap-1">
                <span>
                  <i className="bi bi-people me-2"></i>
                  {reservaDetalle.personas} Personas
                </span>
                <span>
                  <i className="bi bi-grid me-2"></i>Mesa {reservaDetalle.mesaId}
                </span>
                <span>
                  <i className="bi bi-envelope me-2"></i>
                  {reservaDetalle.email}
                </span>
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm"
                  onClick={() => abrirModalEditar(reservaDetalle)}
                  title="Editar"
                >
                  <i className="bi bi-pencil"></i>
                </button>
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => {
                    eliminarReserva(reservaDetalle.id);
                    setReservaDetalle(null);
                  }}
                  title="Eliminar"
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Crear / Editar Reserva */}
      {mostrarModalCrear && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0">
              <div className="modal-header">
                <h2 className="h5 modal-title fw-bold">
                  {formNueva.id ? 'Editar Reserva' : 'Nueva Reserva Manual'}
                </h2>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setMostrarModalCrear(false)}
                ></button>
              </div>
              <form onSubmit={guardarReserva}>
                <div className="modal-body">
                  {alertaError && (
                    <div className="alert alert-danger py-2 small">{alertaError}</div>
                  )}
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small">Comensal</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formNueva.nombre}
                        onChange={(e) => setFormNueva({ ...formNueva, nombre: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small">Correo</label>
                      <input
                        type="email"
                        className="form-control"
                        value={formNueva.email}
                        onChange={(e) => setFormNueva({ ...formNueva, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small">Fecha</label>
                      <input
                        type="date"
                        className="form-control"
                        value={formNueva.fecha}
                        onChange={(e) => setFormNueva({ ...formNueva, fecha: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small">Hora</label>
                      <select
                        className="form-select"
                        value={formNueva.hora}
                        onChange={(e) => setFormNueva({ ...formNueva, hora: e.target.value })}
                      >
                        {HORARIOS_DISPONIBLES.map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small">Mesa</label>
                      <select
                        className="form-select"
                        value={formNueva.mesaId}
                        onChange={(e) =>
                          setFormNueva({ ...formNueva, mesaId: Number(e.target.value) })
                        }
                      >
                        {MESAS_SHIMAYA.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.nombre} (máx {m.capacidad})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small">Personas</label>
                      <input
                        type="number"
                        min="1"
                        max="6"
                        className="form-control"
                        value={formNueva.personas}
                        onChange={(e) =>
                          setFormNueva({ ...formNueva, personas: Number(e.target.value) })
                        }
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small">Estado</label>
                      <select
                        className="form-select"
                        value={formNueva.estado}
                        onChange={(e) => setFormNueva({ ...formNueva, estado: e.target.value })}
                      >
                        <option value="Activo">Activo</option>
                        <option value="Pendiente">Pendiente</option>
                        <option value="Cancelado">Cancelado</option>
                        <option value="Vencido">Vencido</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setMostrarModalCrear(false)}
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-shimaya fw-semibold">
                    Guardar reserva
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}