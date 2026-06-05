import React from "react";
import axios from "axios";
const API_URL = "http://localhost:5000/api";

const getErrorMessage = (err) =>
  err.response?.data?.message || "Ocurrió un error. Intentá nuevamente.";

function LoansPage({ user }) {
  const [loans, setLoans] = React.useState([]);
  const [error, setError] = React.useState("");
  const [successMessage, setSuccessMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const auth = localStorage.getItem("biblioteca_auth");
  const isAdmin = user?.role === "admin";

  const authHeaders = React.useMemo(
    () => ({ headers: { Authorization: `Basic ${auth}` } }),
    [auth],
  );

  const refresh = React.useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`${API_URL}/loans`, authHeaders);
      setLoans(res.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [authHeaders]);

  React.useEffect(() => {
    refresh();
  }, [refresh]);

  const returnLoan = async (id) => {
    setLoading(true);
    setError("");
    setSuccessMessage("");
    try {
      await axios.put(`${API_URL}/loans/${id}/return`, {}, authHeaders);
      await refresh();
      setSuccessMessage("Préstamo devuelto correctamente.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h2 className="page-title">
            {isAdmin ? "Prestamos" : "Mis prestamos"}
          </h2>
          <p className="page-subtitle">
            {isAdmin
              ? "Consulta el estado de todos los prestamos registrados."
              : "Revisa tus prestamos activos y registra devoluciones."}
          </p>
        </div>
      </header>

      {error && <div className="message message-error">{error}</div>}
      {successMessage && (
        <div className="message message-success">{successMessage}</div>
      )}
      {loading && <div className="message message-info">Cargando...</div>}

      <ul className="item-list">
        {loans.map((l) => (
          <li key={l.id} className="card item-card">
            <div className="item-card-header">
              <div>
                <h3 className="item-card-title">
                  {l.Book?.title || `Libro #${l.bookId}`}
                </h3>
                <div className="item-card-subtitle">
                  {l.Book?.author || "Autor no disponible"}
                </div>
              </div>
              <span className={`status-badge status-${l.status}`}>
                {l.status}
              </span>
            </div>

            <div className="item-card-meta">
              Vence: {l.dueDate}
              {l.returnDate ? ` · Devuelto: ${l.returnDate}` : ""}
              {isAdmin && l.User?.username ? ` · Usuario: ${l.User.username}` : ""}
            </div>

            <div className="item-card-footer">
              {l.status !== "devuelto" ? (
                <button
                  onClick={() => returnLoan(l.id)}
                  disabled={loading}
                  className="button-primary"
                >
                  Devolver
                </button>
              ) : (
                <span className="muted-text">Prestamo finalizado</span>
              )}
            </div>
          </li>
        ))}
      </ul>

      {!loading && loans.length === 0 && (
        <div className="card empty-state">
          {isAdmin
            ? "No hay prestamos registrados."
            : "No tenes prestamos registrados."}
        </div>
      )}
    </div>
  );
}

export default LoansPage;
