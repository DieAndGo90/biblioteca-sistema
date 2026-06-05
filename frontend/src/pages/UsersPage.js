import React from "react";
import axios from "axios";
const API_URL = "http://localhost:5000/api";

function UsersPage() {
  const [users, setUsers] = React.useState([]);
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const auth = localStorage.getItem("biblioteca_auth");
  const authHeaders = React.useMemo(
    () => ({ headers: { Authorization: `Basic ${auth}` } }),
    [auth],
  );

  React.useEffect(() => {
    const loadUsers = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`${API_URL}/users`, authHeaders);
        setUsers(res.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "No se pudieron cargar los usuarios.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, [authHeaders]);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h2 className="page-title">Usuarios</h2>
          <p className="page-subtitle">
            Consulta las cuentas registradas y sus roles.
          </p>
        </div>
      </header>

      {error && <div className="message message-error">{error}</div>}
      {loading && <div className="message message-info">Cargando...</div>}

      <ul className="item-list">
        {users.map((u) => (
          <li key={u.id} className="card item-card">
            <div className="item-card-header">
              <div>
                <h3 className="item-card-title">{u.fullName || u.username}</h3>
                <div className="item-card-subtitle">{u.email || u.username}</div>
              </div>
              <span className="role-pill">{u.role}</span>
            </div>
          </li>
        ))}
      </ul>

      {!loading && users.length === 0 && (
        <div className="card empty-state">No hay usuarios registrados.</div>
      )}
    </div>
  );
}

export default UsersPage;
