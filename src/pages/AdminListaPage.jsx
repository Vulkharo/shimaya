import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReservasContext } from '../context/ReservasContext';

const POR_PAGINA = 5;

export default function AdminListaPage() {
  const { reservas, editarReserva, eliminarReserva } = useReservasContext();
  const [busqueda, setBusqueda] = useState('');
  const [pagina, setPagina] = useState(1);

  const filtradas = reservas.filter(
    (r) =>
      r.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      r.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA));
  const inicio = (pagina - 1) * POR_PAGINA;
  const visibles = filtradas.slice(inicio, inicio + POR_PAGINA);

  const badgeEstado = (estado) => {
    switch (estado) {
      case 'Activo':
        return 'bg-success-subtle text-success';
      case 'Pendiente':
        return 'bg-primary-subtle text-primary';
      case 'Cancelado':
        return 'bg-danger-subtle text-danger';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  };

  const rotarEstado = (res) => {
    const orden = ['Activo', 'Pendiente', 'Cancelado', 'Vencido'];
    const siguiente = orden[(orden.indexOf(res.estado) + 1) % orden.length];
    editarReserva(res.id, { ...res, estado: siguiente });
  };

  return (
    <div className="container py-4">
      <div className="card border-0 shimaya-shadow rounded-3 overflow-hidden">
        <div className="bg-dark text-white p-3 p-md-4 d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <h1 className="h5 fw-bold mb-0">Reservas actuales</h1>
            <small className="text-secondary">{filtradas.length} clientes registrados</small>
          </div>

          <input
            type="search"
            className="form-control form-control-sm"
            style={{ maxWidth: 260 }}
            placeholder="Buscar comensal o correo..."
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setPagina(1);
            }}
          />
        </div>

        <div className="table-responsive bg-white">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light small text-muted">
              <tr>
                <th className="ps-4">Comensales</th>
                <th>Estado</th>
                <th>Mesa y Cantidad de personas</th>
                <th>Fecha y Hora</th>
                <th>Consumo est.</th>
                <th className="text-end pe-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {visibles.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    No se encontraron reservas.
                  </td>
                </tr>
              ) : (
                visibles.map((r) => (
                  <tr key={r.id}>
                    <td className="ps-4">
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center fw-bold"
                          style={{ width: 38, height: 38, fontSize: '0.85rem' }}
                        >
                          {r.nombre.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="fw-semibold">{r.nombre}</div>
                          <small className="text-muted">{r.email}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => rotarEstado(r)}
                        title="Clic para cambiar estado"
                        className={`badge rounded-pill border-0 px-3 py-2 ${badgeEstado(r.estado)}`}
                      >
                        ● {r.estado}
                      </button>
                    </td>
                    <td>
                      <div className="fw-semibold">Mesa {r.mesaId}</div>
                      <small className="text-muted">
                        {r.personas} {r.personas === 1 ? 'persona' : 'personas'}
                      </small>
                    </td>
                    <td className="small">
                      <div>{r.fecha}</div>
                      <span className="text-muted">{r.hora}</span>
                    </td>
                    <td className="fw-semibold">S/ {Number(r.precio || 0).toFixed(2)}</td>
                    <td className="text-end pe-4">
                      <button
                        type="button"
                        onClick={() => rotarEstado(r)}
                        className="btn btn-sm btn-link text-dark"
                        title="Cambiar estado"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        type="button"
                        onClick={() => eliminarReserva(r.id)}
                        className="btn btn-sm btn-link text-danger"
                        title="Eliminar reserva"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Paginación */}
        <div className="bg-white border-top px-4 py-3 d-flex justify-content-between align-items-center">
          <small className="text-muted">
            Mostrando {visibles.length} de {filtradas.length}
          </small>
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              disabled={pagina === 1}
              onClick={() => setPagina((p) => p - 1)}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <span className="small">
              Pág {pagina} de {totalPaginas}
            </span>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              disabled={pagina === totalPaginas}
              onClick={() => setPagina((p) => p + 1)}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Botón Finalizar inferior derecho */}
      <div className="d-flex justify-content-end mt-3">
        <Link to="/admin" className="btn btn-shimaya px-5 py-2 fw-semibold">
          Finalizar
        </Link>
      </div>
    </div>
  );
}