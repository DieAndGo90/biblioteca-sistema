# BibliotecaApp

BibliotecaApp es una aplicación web simple para administrar una biblioteca. Permite gestionar libros, usuarios, préstamos y reportes, con separación de permisos entre administradores y usuarios comunes.

El proyecto está dividido en un backend con Node.js, Express, Sequelize y SQLite, y un frontend desarrollado con React.

---

## Stack tecnológico

### Backend

- Node.js
- Express
- Sequelize
- SQLite
- bcrypt
- CORS
- body-parser

### Frontend

- React
- React Router
- Axios
- CSS simple

---

## Funcionalidades principales

- Login con autenticación Basic.
- Creación automática de un usuario administrador inicial.
- Navegación por roles.
- Catálogo de libros con búsqueda.
- CRUD de libros para administradores.
- Solicitud de préstamos desde la página de libros.
- Vista de préstamos del usuario.
- Devolución de préstamos.
- Administración de usuarios para administradores.
- Reportes básicos de préstamos para administradores.
- Actualización de copias disponibles al prestar o devolver libros.

---

## Roles del sistema

### Administrador

El rol `admin` puede:

- Acceder al dashboard.
- Ver, crear, editar y eliminar libros.
- Ver préstamos registrados.
- Devolver préstamos.
- Ver, crear, editar y eliminar usuarios.
- Acceder a reportes generales.

### Usuario

El rol `usuario` puede:

- Acceder al dashboard.
- Ver el catálogo de libros.
- Solicitar préstamos de libros disponibles.
- Ver sus propios préstamos.
- Devolver sus préstamos.

---

## Credenciales de prueba

Al iniciar el backend, si no existe un administrador, se crea automáticamente:

```txt
Usuario: admin
Password: admin123
Rol: admin
```

Para probar el rol usuario, iniciar sesión como administrador y crear un usuario desde la sección **Usuarios** con rol `usuario`.

Ejemplo sugerido:

```txt
Usuario: usuario
Password: usuario123
Rol: usuario
```

---

## Cómo ejecutar el backend

Desde la raíz del proyecto:

```bash
cd backend
npm install
npm start
```

El backend corre por defecto en:

```txt
http://localhost:5000
```

La base de datos usa SQLite y se guarda como:

```txt
backend/database.db
```

---

## Cómo ejecutar el frontend

En otra terminal, desde la raíz del proyecto:

```bash
cd frontend
npm install
npm start
```

El frontend corre por defecto en:

```txt
http://localhost:3000
```

La app consume la API en:

```txt
http://localhost:5000/api
```

---

## Estructura básica del proyecto

```txt
biblioteca-sistema/
├── README.md
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Book.js
│   │   ├── Loan.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── books.js
│   │   ├── loans.js
│   │   └── users.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Login.js
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── BooksPage.js
    │   │   ├── Dashboard.js
    │   │   ├── LoansPage.js
    │   │   ├── ReportsPage.js
    │   │   └── UsersPage.js
    │   ├── App.js
    │   ├── index.js
    │   └── styles.css
    └── package.json
```

---

## Checklist de prueba manual

### Login y navegación

- Iniciar el backend.
- Iniciar el frontend.
- Entrar con `admin / admin123`.
- Verificar que se muestra el dashboard.
- Verificar que el menú del administrador muestra: Inicio, Libros, Préstamos, Usuarios, Reportes y Cerrar sesión.
- Cerrar sesión correctamente.

### Libros como administrador

- Iniciar sesión como administrador.
- Crear un libro desde la página Libros.
- Verificar que el libro aparece en el listado.
- Buscar el libro por título o autor.
- Editar el libro.
- Verificar que los cambios se reflejan en el listado.
- Eliminar un libro de prueba.

### Usuarios como administrador

- Crear un usuario con rol `usuario`.
- Verificar que aparece en el listado de usuarios.
- Cerrar sesión como administrador.

### Préstamos como usuario

- Iniciar sesión con un usuario común.
- Verificar que el menú muestra: Inicio, Libros, Mis préstamos y Cerrar sesión.
- Ir a Libros.
- Verificar que los libros muestran disponibilidad.
- Solicitar un préstamo desde un libro disponible.
- Elegir fecha de devolución.
- Confirmar el préstamo.
- Verificar que las copias disponibles se actualizan.
- Ir a Mis préstamos.
- Verificar que el préstamo aparece en la lista.
- Devolver el préstamo.
- Verificar que el estado cambia y que la copia vuelve a estar disponible.

### Reportes como administrador

- Iniciar sesión como administrador.
- Ir a Reportes.
- Verificar total de préstamos.
- Verificar préstamos activos.
- Verificar préstamos devueltos.
- Verificar préstamos retrasados.

---

## Aprendizajes

Durante el desarrollo de BibliotecaApp se trabajaron varios conceptos importantes:

- Separación entre backend y frontend.
- Definición de modelos con Sequelize.
- Uso de SQLite como base de datos local.
- Creación de rutas REST con Express.
- Autenticación básica con usuario y contraseña.
- Manejo de roles y permisos.
- Consumo de APIs desde React usando Axios.
- Navegación con React Router.
- Manejo de formularios, errores y estados de carga.
- Actualización de la interfaz después de operaciones como crear, editar, eliminar, prestar y devolver.
- Importancia de mantener nombres consistentes en claves foráneas y modelos.

---

## Estado del proyecto

Proyecto finalizado como MVP funcional para aprendizaje.

El sistema permite administrar una biblioteca básica con usuarios, libros, préstamos y reportes, separando permisos entre administrador y usuario común.
