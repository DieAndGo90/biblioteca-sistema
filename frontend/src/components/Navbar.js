import React from "react";
import { NavLink } from "react-router-dom";

function Navbar({ user, onLogout }) {
  const isAdmin = user?.role === "admin";
  const navLinkClassName = ({ isActive }) =>
    isActive ? "nav-link is-active" : "nav-link";

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">BibliotecaApp</div>
        <div className="navbar-links">
          <NavLink to="/" className={navLinkClassName}>
            Inicio
          </NavLink>
          <NavLink to="/books" className={navLinkClassName}>
            Libros
          </NavLink>
          <NavLink to="/loans" className={navLinkClassName}>
            {isAdmin ? "Prestamos" : "Mis prestamos"}
          </NavLink>
          {isAdmin && (
            <>
              <NavLink to="/users" className={navLinkClassName}>
                Usuarios
              </NavLink>
              <NavLink to="/reports" className={navLinkClassName}>
                Reportes
              </NavLink>
            </>
          )}
        </div>
        <div className="navbar-actions">
          <span className="role-pill">
            {isAdmin ? "Administrador" : "Usuario"}
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="button-secondary"
          >
            Cerrar sesion
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
