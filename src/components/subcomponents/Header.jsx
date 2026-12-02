import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useReservasContext } from '../../context/ReservasContext';

export default function Header() {
  const { isAdmin, toggleRol } = useReservasContext();
  const navigate = useNavigate();
  const location = useLocation();

  const handleAcceso = () => {
    if (isAdmin) {
      toggleRol();
      navigate('/');
    } else {
      toggleRol();
      navigate('/admin');
    }
  };

  return (
    <header className="bg-white shimaya-shadow sticky-top">
      <nav className="navbar navbar-expand-md py-2">
        <div className="container">
          <Link to="/" className="navbar-brand d-flex align-items-center gap-2 fw-bold text-dark">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-circle"
              style={{ width: 38, height: 38, backgroundColor: '#c94c3e', color: '#fff' }}
            >
              <i className="bi bi-tsunami fs-5"></i>
            </span>
            <span className="fs-5 tracking-wide" style={{ letterSpacing: '0.06em' }}>
              SHIMAYA
            </span>
          </Link>

          <div className="d-flex align-items-center gap-2 gap-md-3">
            {isAdmin && (
              <div className="d-none d-md-flex gap-2">
                <Link
                  to="/admin"
                  className={`btn btn-sm ${
                    location.pathname === '/admin' ? 'btn-dark' : 'btn-outline-dark'
                  }`}
                >
                  <i className="bi bi-calendar3 me-1"></i>Calendario
                </Link>
                <Link
                  to="/admin/lista"
                  className={`btn btn-sm ${
                    location.pathname === '/admin/lista' ? 'btn-dark' : 'btn-outline-dark'
                  }`}
                >
                  <i className="bi bi-list-ul me-1"></i>Lista
                </Link>
              </div>
            )}

            <Link
              to={isAdmin ? '/admin' : '/reservar'}
              className="text-dark fs-5 text-decoration-none"
              title={isAdmin ? 'Panel Administrador' : 'Reservar mesa'}
            >
              <i className="bi bi-person"></i>
            </Link>

            <button
              type="button"
              onClick={handleAcceso}
              className="btn btn-shimaya btn-sm px-3 py-2 fw-semibold"
            >
              {isAdmin ? 'Administrador' : 'INICIAR SESIÓN'}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}