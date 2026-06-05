import React from "react";
import { Link } from "react-router-dom";

function Dashboard({ user }) {
  const isAdmin = user?.role === "admin";

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h2 className="page-title">Panel de control</h2>
          <p className="page-subtitle">
            Accede rapido a las secciones principales de la aplicacion.
          </p>
        </div>
      </header>

      <div className="dashboard-grid">
        <Link to="/books" className="card dashboard-link">
          <span className="dashboard-link-title">Libros</span>
          <span className="muted-text">
            Consulta el catalogo y administra existencias.
          </span>
        </Link>
        <Link to="/loans" className="card dashboard-link">
          <span className="dashboard-link-title">
            {isAdmin ? "Prestamos" : "Mis prestamos"}
          </span>
          <span className="muted-text">
            {isAdmin
              ? "Revisa el estado general de los prestamos."
              : "Consulta tus prestamos vigentes y devoluciones."}
          </span>
        </Link>
        {isAdmin && (
          <Link to="/users" className="card dashboard-link">
            <span className="dashboard-link-title">Usuarios</span>
            <span className="muted-text">
              Administra cuentas y revisa sus roles.
            </span>
          </Link>
        )}
        {isAdmin && (
          <Link to="/reports" className="card dashboard-link">
            <span className="dashboard-link-title">Reportes</span>
            <span className="muted-text">
              Mira el resumen de actividad y prestamos.
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
