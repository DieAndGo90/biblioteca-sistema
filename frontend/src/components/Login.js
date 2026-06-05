import React from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

function Login({ onLogin }) {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState(null);

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { username, password });
      localStorage.setItem("biblioteca_user", JSON.stringify(response.data.user));
      localStorage.setItem("biblioteca_auth", btoa(`${username}:${password}`));
      onLogin(response.data.user);
    } catch (err) {
      setError(err.response?.data?.message || "Error en login");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <div className="page-header">
          <div>
            <h2 className="page-title">Ingresar</h2>
            <p className="page-subtitle">
              Accede a BibliotecaApp con tu usuario y contraseña.
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label className="field-label" htmlFor="username">
              Usuario
            </label>
            <input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Tu usuario"
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="password">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tu contraseña"
            />
          </div>
          <button type="submit" className="button-primary">
            Entrar
          </button>
        </form>
        {error && <div className="message message-error">{error}</div>}
      </div>
    </div>
  );
}

export default Login;
