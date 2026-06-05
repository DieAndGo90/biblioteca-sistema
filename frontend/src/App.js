import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import BooksPage from "./pages/BooksPage";
import UsersPage from "./pages/UsersPage";
import LoansPage from "./pages/LoansPage";
import ReportsPage from "./pages/ReportsPage";

const getStoredUser = () => {
  try {
    const storedUser = localStorage.getItem("biblioteca_user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem("biblioteca_user");
    localStorage.removeItem("biblioteca_auth");
    return null;
  }
};

function AppRoutes() {
  const [user, setUser] = React.useState(getStoredUser);
  const navigate = useNavigate();

  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Login onLogin={(loggedUser) => {
          setUser(loggedUser);
          navigate("/", { replace: true });
        }} />} />
      </Routes>
    );
  }

  const logout = () => {
    localStorage.removeItem("biblioteca_user");
    localStorage.removeItem("biblioteca_auth");
    setUser(null);
    navigate("/", { replace: true });
  };

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={logout} />
      <main className="app-main">
        <section className="app-banner">
          <div className="page-header">
            <div>
              <h1 className="page-title">BibliotecaApp</h1>
              <p className="page-subtitle">
                Bienvenido, {user.fullName || user.username}. Gestiona libros,
                prestamos y reportes desde una interfaz mas clara.
              </p>
            </div>
            <span className="role-pill">
              {user?.role === "admin" ? "Administrador" : "Usuario"}
            </span>
          </div>
        </section>

        <Routes>
          <Route path="/" element={<Dashboard user={user} />} />
          <Route path="/books" element={<BooksPage user={user} />} />
          <Route path="/loans" element={<LoansPage user={user} />} />
          <Route
            path="/reports"
            element={user?.role === "admin" ? <ReportsPage /> : <Navigate to="/" />}
          />
          <Route
            path="/users"
            element={user?.role === "admin" ? <UsersPage /> : <Navigate to="/" />}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
