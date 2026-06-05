import React from "react";
import axios from "axios";
const API_URL = "http://localhost:5000/api";

const emptyForm = {
  title: "",
  author: "",
  isbn: "",
  description: "",
  publicationYear: "",
  totalCopies: "1",
  availableCopies: "1",
  genre: "",
};

const getErrorMessage = (err) =>
  err.response?.data?.message || "Ocurrió un error. Intentá nuevamente.";

function BooksPage({ user }) {
  const [books, setBooks] = React.useState([]);
  const [query, setQuery] = React.useState("");
  const [form, setForm] = React.useState(emptyForm);
  const [editingId, setEditingId] = React.useState(null);
  const [loanBookId, setLoanBookId] = React.useState(null);
  const [loanDueDate, setLoanDueDate] = React.useState("");
  const [error, setError] = React.useState("");
  const [successMessage, setSuccessMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const auth = localStorage.getItem("biblioteca_auth");
  const authHeaders = React.useMemo(
    () => ({ headers: { Authorization: `Basic ${auth}` } }),
    [auth],
  );
  const isAdmin = user?.role === "admin";
  const minDueDate = new Date().toISOString().slice(0, 10);

  const loadBooks = React.useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(
        `${API_URL}/books?search=${encodeURIComponent(query)}`,
        authHeaders,
      );
      setBooks(res.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [authHeaders, query]);

  React.useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const cancelLoanRequest = () => {
    setLoanBookId(null);
    setLoanDueDate("");
  };

  const validateForm = () => {
    if (!form.title.trim() || !form.author.trim() || !form.isbn.trim()) {
      return "Título, autor e ISBN son requeridos.";
    }

    const totalCopies = Number(form.totalCopies);
    const availableCopies = Number(form.availableCopies);
    if (!Number.isInteger(totalCopies) || totalCopies < 1) {
      return "El total de copias debe ser un número entero mayor a 0.";
    }
    if (
      !Number.isInteger(availableCopies) ||
      availableCopies < 0 ||
      availableCopies > totalCopies
    ) {
      return "Las copias disponibles deben estar entre 0 y el total de copias.";
    }
    if (
      form.publicationYear &&
      !Number.isInteger(Number(form.publicationYear))
    ) {
      return "El año de publicación debe ser un número entero.";
    }

    return "";
  };

  const buildPayload = () => ({
    title: form.title.trim(),
    author: form.author.trim(),
    isbn: form.isbn.trim(),
    description: form.description.trim(),
    publicationYear: form.publicationYear ? Number(form.publicationYear) : null,
    totalCopies: Number(form.totalCopies),
    availableCopies: Number(form.availableCopies),
    genre: form.genre.trim(),
  });

  const saveBook = async (ev) => {
    ev.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setSuccessMessage("");
      return;
    }

    setLoading(true);
    setError("");
    setSuccessMessage("");
    try {
      const payload = buildPayload();
      if (editingId) {
        await axios.put(`${API_URL}/books/${editingId}`, payload, authHeaders);
        setSuccessMessage("Libro actualizado correctamente.");
      } else {
        await axios.post(`${API_URL}/books`, payload, authHeaders);
        setSuccessMessage("Libro creado correctamente.");
      }
      resetForm();
      await loadBooks();
    } catch (err) {
      setError(getErrorMessage(err));
      setSuccessMessage("");
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (book) => {
    setEditingId(book.id);
    setForm({
      title: book.title || "",
      author: book.author || "",
      isbn: book.isbn || "",
      description: book.description || "",
      publicationYear: book.publicationYear ? String(book.publicationYear) : "",
      totalCopies: String(book.totalCopies || 1),
      availableCopies: String(book.availableCopies || 0),
      genre: book.genre || "",
    });
    setError("");
    setSuccessMessage("");
  };

  const deleteBook = async (id) => {
    const confirmed = window.confirm("¿Eliminar este libro?");
    if (!confirmed) return;

    setLoading(true);
    setError("");
    setSuccessMessage("");
    try {
      await axios.delete(`${API_URL}/books/${id}`, authHeaders);
      if (editingId === id) resetForm();
      setSuccessMessage("Libro eliminado correctamente.");
      await loadBooks();
    } catch (err) {
      setError(getErrorMessage(err));
      setSuccessMessage("");
    } finally {
      setLoading(false);
    }
  };

  const requestLoan = async (book) => {
    if (!loanDueDate) {
      setError("Seleccioná una fecha de devolución.");
      setSuccessMessage("");
      return;
    }
    if (loanDueDate < minDueDate) {
      setError("La fecha de devolución no puede ser anterior a hoy.");
      setSuccessMessage("");
      return;
    }

    setLoading(true);
    setError("");
    setSuccessMessage("");
    try {
      await axios.post(
        `${API_URL}/loans`,
        { bookId: book.id, dueDate: loanDueDate },
        authHeaders,
      );
      cancelLoanRequest();
      setSuccessMessage(`Préstamo solicitado para "${book.title}".`);
      await loadBooks();
    } catch (err) {
      setError(getErrorMessage(err));
      setSuccessMessage("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h2 className="page-title">Libros</h2>
          <p className="page-subtitle">
            {isAdmin
              ? "Gestiona el catalogo, las existencias y la informacion de cada libro."
              : "Explora el catalogo y solicita prestamos de los libros disponibles."}
          </p>
        </div>
      </header>

      {isAdmin && (
        <section className="card section-card">
          <h3 className="section-title">
            {editingId ? "Editar libro" : "Crear libro"}
          </h3>
          <form onSubmit={saveBook} className="form-grid">
            <div className="field">
              <label className="field-label" htmlFor="book-title">
                Titulo
              </label>
              <input
                id="book-title"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Titulo"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="book-author">
                Autor
              </label>
              <input
                id="book-author"
                name="author"
                value={form.author}
                onChange={handleChange}
                placeholder="Autor"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="book-isbn">
                ISBN
              </label>
              <input
                id="book-isbn"
                name="isbn"
                value={form.isbn}
                onChange={handleChange}
                placeholder="ISBN"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="book-genre">
                Genero
              </label>
              <input
                id="book-genre"
                name="genre"
                value={form.genre}
                onChange={handleChange}
                placeholder="Genero"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="book-year">
                Año de publicacion
              </label>
              <input
                id="book-year"
                name="publicationYear"
                value={form.publicationYear}
                onChange={handleChange}
                placeholder="Año"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="book-total">
                Copias totales
              </label>
              <input
                id="book-total"
                name="totalCopies"
                type="number"
                min="1"
                value={form.totalCopies}
                onChange={handleChange}
                placeholder="Copias totales"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="book-available">
                Copias disponibles
              </label>
              <input
                id="book-available"
                name="availableCopies"
                type="number"
                min="0"
                value={form.availableCopies}
                onChange={handleChange}
                placeholder="Copias disponibles"
              />
            </div>
            <div className="field field-full">
              <label className="field-label" htmlFor="book-description">
                Descripcion
              </label>
              <textarea
                id="book-description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Descripcion"
              />
            </div>
            <div className="field field-full">
              <div className="button-row">
                <button
                  type="submit"
                  disabled={loading}
                  className="button-primary"
                >
                  {editingId ? "Guardar cambios" : "Crear libro"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setSuccessMessage("");
                    }}
                    disabled={loading}
                    className="button-secondary"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          </form>
        </section>
      )}

      <section className="card section-card">
        <div className="toolbar">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por titulo, autor o descripcion"
          />
          <button
            onClick={loadBooks}
            disabled={loading}
            className="button-secondary"
          >
            Buscar
          </button>
        </div>
      </section>

      {error && <div className="message message-error">{error}</div>}
      {successMessage && (
        <div className="message message-success">{successMessage}</div>
      )}
      {loading && <div className="message message-info">Cargando...</div>}

      <ul className="item-list">
        {books.map((b) => (
          <li key={b.id} className="card item-card">
            <div className="item-card-header">
              <div>
                <h3 className="item-card-title">{b.title}</h3>
                <div className="item-card-subtitle">
                  {b.author} {b.genre ? `· ${b.genre}` : ""}
                </div>
              </div>
              <span
                className={`availability ${
                  b.availableCopies > 0 ? "is-ok" : "is-empty"
                }`}
              >
                {b.availableCopies}/{b.totalCopies} disponibles
              </span>
            </div>

            <div className="item-card-meta">
              ISBN: {b.isbn}
              {b.publicationYear ? ` · Año: ${b.publicationYear}` : ""}
            </div>

            {b.description && <div className="muted-text">{b.description}</div>}

            <div className="item-card-footer">
              {isAdmin ? (
                <div className="inline-actions">
                  <button
                    onClick={() => startEdit(b)}
                    disabled={loading}
                    className="button-secondary"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => deleteBook(b.id)}
                    disabled={loading}
                    className="button-danger"
                  >
                    Eliminar
                  </button>
                </div>
              ) : b.availableCopies > 0 ? (
                loanBookId === b.id ? (
                  <div className="inline-form">
                    <input
                      type="date"
                      min={minDueDate}
                      value={loanDueDate}
                      onChange={(e) => setLoanDueDate(e.target.value)}
                    />
                    <button
                      onClick={() => requestLoan(b)}
                      disabled={loading}
                      className="button-primary"
                    >
                      Confirmar prestamo
                    </button>
                    <button
                      onClick={cancelLoanRequest}
                      disabled={loading}
                      className="button-secondary"
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <div className="inline-actions">
                    <button
                      onClick={() => {
                        setLoanBookId(b.id);
                        setLoanDueDate("");
                        setError("");
                        setSuccessMessage("");
                      }}
                      disabled={loading}
                      className="button-primary"
                    >
                      Solicitar prestamo
                    </button>
                  </div>
                )
              ) : (
                <span className="availability is-empty">
                  Sin copias disponibles
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>

      {!loading && books.length === 0 && (
        <div className="card empty-state">No se encontraron libros.</div>
      )}
    </div>
  );
}

export default BooksPage;
