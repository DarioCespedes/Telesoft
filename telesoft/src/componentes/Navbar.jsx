import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container-fluid">

        {/* LOGO */}
        <Link className="navbar-brand fw-bold" to="/">
          Telesoft
        </Link>

        {/* BOTÓN RESPONSIVE */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENÚ */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Productos
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/categories">
                Categorías
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/suppliers">
                Proveedores
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/sales">
                Carrito
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/historysales">
                Historial
              </Link>
            </li>


            <button
              className="btn btn-light text-dark fw-semibold shadow-sm"
              onClick={() => {
                localStorage.clear();
                window.location.href = "/login";
              }}
            >
              <i className="bi bi-box-arrow-right"></i>
              Salir
            </button>



           
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;