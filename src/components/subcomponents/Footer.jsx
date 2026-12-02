import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--shimaya-dark)' }} className="text-light py-4 mt-5">
      <div className="container">
        <div className="d-flex flex-column align-items-md-center text-md-center gap-3">
          <div className="d-flex align-items-center gap-2">
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-circle"
              style={{ width: 32, height: 32, backgroundColor: '#c94c3e', color: '#fff' }}
            >
              <i className="bi bi-tsunami"></i>
            </span>
            <span className="fw-bold fs-5">SHIMAYA</span>
          </div>

          <div className="d-flex flex-wrap justify-content-md-center gap-3 small text-secondary">
            <Link to="/" className="text-light text-decoration-none opacity-75">
              Sobre Nosotros
            </Link>
            <Link to="/reservar" className="text-light text-decoration-none opacity-75">
              Reservas
            </Link>
            <span className="opacity-75">Dirección</span>
            <span className="opacity-75">Contacto</span>
            <span className="opacity-75">Libro de reclamaciones</span>
          </div>

          <div className="d-flex gap-3 fs-5">
            <a href="#x" className="text-light opacity-75" aria-label="X">
              <i className="bi bi-twitter-x"></i>
            </a>
            <a href="#ig" className="text-light opacity-75" aria-label="Instagram">
              <i className="bi bi-instagram"></i>
            </a>
            <a href="#fb" className="text-light opacity-75" aria-label="Facebook">
              <i className="bi bi-facebook"></i>
            </a>
          </div>

          <hr className="border-secondary w-100 my-1 opacity-25" />

          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center w-100 small text-secondary gap-2">
            <span>© 2026 SHIMAYA. Todos los derechos reservados.</span>
            <div className="d-flex gap-3">
              <span>Privacidad</span>
              <span>Términos</span>
              <span>Cookies</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}