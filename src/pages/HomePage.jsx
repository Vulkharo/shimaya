import { Link } from 'react-router-dom';
import Gallery from './Gallery';
import { useReservasContext } from '../context/ReservasContext';

export default function HomePage() {
  const { isAdmin, reservas } = useReservasContext();
  const reservasActivas = reservas.filter((r) => r.estado !== 'Cancelado').length;

  return (
    <div>
      <Gallery />

      <div className="container px-0 px-md-3">
        <div className="mobile-hero-card p-4 p-md-0 bg-md-transparent">
          <div className="row g-4 align-items-start">
            {/* Columna Izquierda: Info de SHIMAYA */}
            <div className="col-md-7">
              <div className="d-flex align-items-center gap-3 mb-3">
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-circle shadow-sm"
                  style={{ width: 54, height: 54, backgroundColor: '#c94c3e', color: '#fff' }}
                >
                  <i className="bi bi-tsunami fs-3"></i>
                </span>
                <div>
                  <h1 className="h3 fw-bold mb-0 text-secondary">SHIMAYA</h1>
                  <small className="text-muted">Lima, Perú</small>
                </div>
              </div>

              <p className="text-secondary mb-4" style={{ lineHeight: 1.65 }}>
                Shimaya es un espacio único donde los mejores ramens, makis, sushi y platos
                nikkei se preparan con dedicación, tradición y creatividad peruana para
                regalarte una experiencia inolvidable en cada visita. En un ambiente acogedor
                con música y detalles pensados para disfrutar, cada plato se convierte en la
                excusa perfecta para volver una y otra vez.
              </p>

              {/* Tarjetas de Dirección y Horarios */}
              <div className="row g-3">
                <div className="col-6 col-md-5">
                  <div className="card border-0 shimaya-shadow h-100 p-3">
                    <div className="d-flex align-items-center gap-2 fw-semibold mb-2">
                      <i className="bi bi-geo-alt-fill text-danger"></i>
                      <span>Dirección</span>
                    </div>
                    <p className="small text-muted mb-0">
                      AV. El Polo Nro. 266 URB. El Carmen de Monterrico Lima - Santiago de Surco
                    </p>
                  </div>
                </div>
                <div className="col-6 col-md-5">
                  <div className="card border-0 shimaya-shadow h-100 p-3">
                    <div className="d-flex align-items-center gap-2 fw-semibold mb-2">
                      <i className="bi bi-clock-fill text-danger"></i>
                      <span>Horarios</span>
                    </div>
                    <p className="small text-muted mb-0">
                      Lunes a Sábado de 8:00 am a 10:00 pm.
                      <br />
                      Domingo de 10:00 am a 7:00 pm.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Columna Derecha (Desktop): Tarjeta de Reservas / Administración */}
            <div className="col-md-5 d-none d-md-block">
              <div className="d-flex align-items-center gap-2 mb-2 text-dark fw-semibold">
                <i className="bi bi-calendar-check fs-5"></i>
                <span>Reservar</span>
              </div>

              <div className="card border-0 shimaya-shadow p-4 rounded-3">
                <h2 className="h4 fw-bold mb-1">
                  {isAdmin ? 'Ver reservas' : 'Reserva tu mesa'}
                </h2>
                <p className="small text-muted mb-3">
                  {isAdmin
                    ? `Actualmente hay ${reservasActivas} reservas registradas en el sistema.`
                    : 'Elige fecha, hora y número de personas con confirmación inmediata.'}
                </p>

                {isAdmin ? (
                  <Link to="/admin" className="btn btn-shimaya w-100 py-2 fw-semibold">
                    Administrar mesas
                  </Link>
                ) : (
                  <Link to="/reservar" className="btn btn-shimaya w-100 py-2 fw-semibold">
                    Reservar ahora
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Botón fijo inferior solo en móvil */}
      <div className="mobile-sticky-bar d-md-none">
        <Link
          to={isAdmin ? '/admin' : '/reservar'}
          className="btn btn-shimaya-cream w-100 py-3 rounded-3 fs-6"
        >
          {isAdmin ? 'Administrar mesas' : 'Reservar'}
        </Link>
      </div>
    </div>
  );
}