import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useReservasContext } from '../context/ReservasContext';
import {
  HORARIOS_TARDE,
  buscarMesaDisponible,
  formatearFechaLarga,
} from '../utils/reservasUtils';

export default function ReservaClientePage() {
  const { reservas, agregarReserva } = useReservasContext();

  const [paso, setPaso] = useState('formulario'); // 'formulario' | 'confirmada' | 'error'
  const [fecha, setFecha] = useState('2026-10-21');
  const [personas, setPersonas] = useState(3);
  const [horaSeleccionada, setHoraSeleccionada] = useState('06:00 PM');
  const [horariosEstado, setHorariosEstado] = useState([]);

  const [cliente, setCliente] = useState({
    nombre: '',
    apellidos: '',
    telefono: '',
    email: '',
    ocasion: '',
  });

  const [reservaConfirmada, setReservaConfirmada] = useState(null);
  const [mensajeError, setMensajeError] = useState('');

  // Actualiza disponibilidad de horarios en tiempo real al cambiar fecha, personas o reservas
  useEffect(() => {
    const calculados = HORARIOS_TARDE.map((hora) => {
      const mesaLibre = buscarMesaDisponible(reservas, fecha, hora, personas);
      return { hora, disponible: Boolean(mesaLibre) };
    });
    setHorariosEstado(calculados);

    // Si la hora elegida dejó de estar disponible, la limpiamos
    const actual = calculados.find((h) => h.hora === horaSeleccionada);
    if (actual && !actual.disponible) {
      setHoraSeleccionada('');
    }
  }, [fecha, personas, reservas, horaSeleccionada]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!horaSeleccionada) {
      setMensajeError('Selecciona un horario disponible para continuar.');
      setPaso('error');
      return;
    }

    const resultado = agregarReserva({
      nombre: `${cliente.nombre} ${cliente.apellidos}`.trim(),
      email: cliente.email,
      telefono: `+51 ${cliente.telefono}`,
      fecha,
      hora: horaSeleccionada,
      personas,
      ocasion: cliente.ocasion || 'Ninguna',
      estado: 'Activo',
    });

    if (resultado.ok) {
      setReservaConfirmada(resultado.reserva);
      setPaso('confirmada');
    } else {
      setMensajeError(resultado.error);
      setPaso('error');
    }
  };

  // --- PANTALLA 2: CONFIRMACIÓN ---
  if (paso === 'confirmada' && reservaConfirmada) {
    return (
      <div className="container py-5" style={{ maxWidth: 640 }}>
        <p className="small text-muted mb-3">
          1 Busca mesa / 2 Tus datos / <strong className="text-dark">3 Confirmación</strong>
        </p>

        <div className="card border-0 shimaya-shadow rounded-4 p-4 p-md-5 bg-white">
          <span className="small fw-bold text-success text-uppercase mb-1">
            RESERVA CONFIRMADA
          </span>
          <h1 className="h3 fw-bold mb-2">¡Te esperamos en SHIMAYA!</h1>
          <p className="text-muted small mb-4">
            Tu mesa para {reservaConfirmada.personas} personas está reservada. Guarda este
            resumen para tener los detalles de tu visita a mano.
          </p>

          <div
            className="p-4 rounded-3 mb-4"
            style={{ backgroundColor: 'var(--shimaya-card-beige)' }}
          >
            <h2 className="h6 fw-bold mb-3">Tu reserva</h2>
            <div className="row g-3 mb-3">
              <div className="col-4">
                <small className="text-muted d-block">Fecha</small>
                <strong className="small">{formatearFechaLarga(reservaConfirmada.fecha)}</strong>
              </div>
              <div className="col-4">
                <small className="text-muted d-block">Hora</small>
                <strong className="small">{reservaConfirmada.hora}</strong>
              </div>
              <div className="col-4">
                <small className="text-muted d-block">Personas / Mesa</small>
                <strong className="small">
                  {reservaConfirmada.personas} pers. (Mesa {reservaConfirmada.mesaId})
                </strong>
              </div>
            </div>
            <div className="small">
              <strong>SHIMAYA · Santiago de Surco</strong>
              <div className="text-muted">
                AV. El Polo Nro. 266, Urb. El Carmen de Monterrico, Lima, Perú
              </div>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="h6 fw-bold mb-1">Todo listo para tu visita</h3>
            <p className="small text-muted mb-0">
              Comprueba la fecha, la hora y el número de personas antes de venir. No necesitas
              enviar otra solicitud para esta reserva.
            </p>
          </div>

          <Link to="/" className="btn btn-shimaya w-100 py-2 fw-semibold">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  // --- PANTALLA 3: ERROR AL CONFIRMAR ---
  if (paso === 'error') {
    return (
      <div className="container py-5" style={{ maxWidth: 640 }}>
        <p className="small text-muted mb-3">
          1 Busca mesa / 2 Tus datos / <strong className="text-dark">3 Confirmación</strong>
        </p>

        <div className="card border-0 shimaya-shadow rounded-4 p-4 p-md-5 bg-white">
          <span className="small fw-bold text-danger text-uppercase mb-1">
            RESERVA NO CONFIRMADA
          </span>
          <h1 className="h3 fw-bold mb-2">No pudimos completar tu reserva</h1>
          <p className="text-muted small mb-4">
            {mensajeError ||
              'No se ha registrado tu reserva. Conservamos los datos que ingresaste para que puedas volver a intentarlo sin empezar de nuevo.'}
          </p>

          <div
            className="p-4 rounded-3 mb-4"
            style={{ backgroundColor: 'var(--shimaya-card-beige)' }}
          >
            <h2 className="h6 fw-bold mb-3">Tu selección se mantiene</h2>
            <div className="row g-3 mb-2">
              <div className="col-4">
                <small className="text-muted d-block">Fecha</small>
                <strong className="small">{formatearFechaLarga(fecha)}</strong>
              </div>
              <div className="col-4">
                <small className="text-muted d-block">Hora</small>
                <strong className="small">{horaSeleccionada || 'Sin elegir'}</strong>
              </div>
              <div className="col-4">
                <small className="text-muted d-block">Personas</small>
                <strong className="small">{personas} personas</strong>
              </div>
            </div>
          </div>

          <div className="d-grid gap-2">
            <button
              type="button"
              onClick={handleSubmit}
              className="btn btn-shimaya py-2 fw-semibold"
            >
              Reintentar reserva
            </button>
            <button
              type="button"
              onClick={() => setPaso('formulario')}
              className="btn btn-dark py-2 fw-semibold"
            >
              Volver al formulario
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- PANTALLA 1: FORMULARIO DE RESERVA ---
  return (
    <div className="container py-4" style={{ maxWidth: 720 }}>
      <div className="card border-0 shimaya-shadow rounded-4 overflow-hidden">
        <div className="bg-dark text-white px-4 py-3">
          <h1 className="h5 mb-0 fw-semibold">Finaliza tu reserva</h1>
        </div>

        <div className="card-body p-4 p-md-5 bg-white">
          <h2 className="h4 text-center fw-normal border-bottom pb-3 mb-4">
            Reservas SHIMAYA - Lima, Perú
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Selector de fecha y personas */}
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label className="form-label small fw-semibold">
                  <i className="bi bi-calendar-event me-1 text-danger"></i>Fecha
                </label>
                <input
                  type="date"
                  className="form-control"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label small fw-semibold">
                  <i className="bi bi-people me-1 text-danger"></i>Número de personas
                </label>
                <select
                  className="form-select"
                  value={personas}
                  onChange={(e) => setPersonas(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'persona' : 'personas'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Horarios disponibles en tiempo real */}
            <div className="mb-4">
              <label className="form-label small fw-semibold d-block mb-2">
                Horario disponible ({formatearFechaLarga(fecha)})
              </label>
              <div className="d-flex flex-wrap gap-2">
                {horariosEstado.map(({ hora, disponible }) => {
                  const activa = horaSeleccionada === hora;
                  return (
                    <button
                      key={hora}
                      type="button"
                      disabled={!disponible}
                      onClick={() => setHoraSeleccionada(hora)}
                      className={`btn btn-sm px-3 py-2 fw-semibold ${
                        !disponible
                          ? 'btn-outline-secondary text-decoration-line-through opacity-50'
                          : activa
                          ? 'btn-dark border-2'
                          : 'btn-shimaya'
                      }`}
                    >
                      {hora}
                    </button>
                  );
                })}
              </div>
              <small className="text-muted d-block mt-2">
                Los horarios tachados no tienen mesas libres para {personas} personas.
              </small>
            </div>

            <hr className="my-4" />

            {/* Datos del cliente */}
            <h3 className="h6 fw-bold mb-3">Datos del cliente</h3>
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label small">Nombre</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej. Edgar"
                  value={cliente.nombre}
                  onChange={(e) => setCliente({ ...cliente, nombre: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small">Apellidos</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej. Rodas"
                  value={cliente.apellidos}
                  onChange={(e) => setCliente({ ...cliente, apellidos: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small">Número</label>
                <div className="input-group">
                  <span className="input-group-text bg-light small">🇵🇪 +51</span>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="999 888 777"
                    value={cliente.telefono}
                    onChange={(e) => setCliente({ ...cliente, telefono: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label small">Correo electrónico</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="correo@ejemplo.com"
                  value={cliente.email}
                  onChange={(e) => setCliente({ ...cliente, email: e.target.value })}
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label small">Ocasión</label>
                <select
                  className="form-select"
                  value={cliente.ocasion}
                  onChange={(e) => setCliente({ ...cliente, ocasion: e.target.value })}
                >
                  <option value="">Seleccione una ocasión (Opcional)</option>
                  <option value="Cumpleaños">Cumpleaños</option>
                  <option value="Aniversario">Aniversario</option>
                  <option value="Reunión laboral">Reunión laboral</option>
                  <option value="Cena familiar">Cena familiar</option>
                </select>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <Link to="/" className="btn btn-dark px-4">
                Cancelar
              </Link>
              <button type="submit" className="btn btn-shimaya px-4 fw-semibold">
                Finalizar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}