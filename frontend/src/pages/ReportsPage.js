import React from "react";
import axios from "axios";
const API_URL = "http://localhost:5000/api";

function ReportsPage() {
  const [report, setReport] = React.useState(null);
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const auth = localStorage.getItem("biblioteca_auth");
  const authHeaders = React.useMemo(
    () => ({ headers: { Authorization: `Basic ${auth}` } }),
    [auth],
  );

  React.useEffect(() => {
    const loadReport = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`${API_URL}/loans/report`, authHeaders);
        setReport(res.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "No se pudieron cargar los reportes.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadReport();
  }, [authHeaders]);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h2 className="page-title">Reportes</h2>
          <p className="page-subtitle">
            Resumen rapido del estado actual de los prestamos.
          </p>
        </div>
      </header>

      {error && <div className="message message-error">{error}</div>}
      {loading && <div className="message message-info">Cargando...</div>}

      {report && (
        <div className="stats-grid">
          <div className="card stat-card">
            <div className="muted-text">Total prestamos</div>
            <p className="stat-value">{report.totalLoans}</p>
          </div>
          <div className="card stat-card">
            <div className="muted-text">Activos</div>
            <p className="stat-value">{report.activeLoans}</p>
          </div>
          <div className="card stat-card">
            <div className="muted-text">Devueltos</div>
            <p className="stat-value">{report.returnedLoans}</p>
          </div>
          <div className="card stat-card">
            <div className="muted-text">Retrasados</div>
            <p className="stat-value">{report.overdueLoans}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReportsPage;
