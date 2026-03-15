# Sistema de Gestión de Farmacia — Grupo N°5

Aplicación web fullstack para administrar el inventario de medicamentos, proveedores y órdenes de compra de una farmacia. Cuenta con autenticación por roles (Administrador / Empleado) y una API REST protegida con JWT.

---

## Tecnologías utilizadas

| Capa | Tecnología |
|------|-----------|
| Frontend | Angular 21 + Bootstrap 5 |
| Backend | Node.js + Express 5 |
| Base de datos | PostgreSQL |
| Autenticación | JSON Web Tokens (JWT) + bcrypt |

---

## Requisitos previos

Antes de instalar el proyecto asegúrate de tener:

- [Node.js](https://nodejs.org/) v18 o superior
- [Angular CLI](https://angular.dev/tools/cli) instalado globalmente (`npm install -g @angular/cli`)
- [PostgreSQL](https://www.postgresql.org/) instalado y en ejecución

---

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/RayanCode28/proyecto-farmacia-g5.git
cd Farmacia
```

### 2. Crear la base de datos

Ejecuta el script SQL incluido en el proyecto para crear la base de datos y todas sus tablas:

```bash
psql -U postgres -f "requisitos proyecto/script_base_de_datos.sql"
```

### 3. Configurar variables de entorno del backend

Copia el archivo de ejemplo y completa tus credenciales:

```bash
cd backend
cp .env.example .env
```

Edita el archivo `.env` con tus datos:

```env
PORT_API=

USER_DB=
HOST_DB=localhost
PASSWORD_DB=tu_contraseña
DATABASE_NAME=farmacia_db
PORT_DB=5432

JWT_SECRET=tu_clave_secreta
```

### 4. Instalar dependencias del backend

```bash
cd backend
npm install
```

### 5. Instalar dependencias del frontend

```bash
cd frontend
npm install
```

---

## Ejecución

Abre dos terminales, una para cada parte del proyecto.

**Terminal 1 — Backend:**

```bash
cd backend
npm run dev
```

El servidor queda disponible en `http://localhost:3000`

**Terminal 2 — Frontend:**

```bash
cd frontend
ng serve
```

La aplicación queda disponible en `http://localhost:4200`

---

## Estructura del proyecto

```
Farmacia/
├── backend/
│   └── src/
│       ├── controllers/        # Lógica de negocio por módulo
│       ├── routers/            # Definición de rutas de la API
│       ├── middlewares/        # Autenticación JWT
│       ├── config.js           # Variables de entorno
│       ├── db.js               # Conexión a PostgreSQL
│       └── index.js            # Punto de entrada del servidor
├── frontend/
│   └── src/app/
│       ├── pages/              # Vistas: login, register, dashboard, productos, etc.
│       ├── services/           # Servicios HTTP para consumir la API
│       ├── guards/             # Protección de rutas por autenticación
│       └── interceptors/       # Interceptor para adjuntar el token JWT
└── requisitos proyecto/
    ├── script_base_de_datos.sql   # Script para crear la BD
    └── manual_de_usuario.md       # Manual de uso del sistema
```

---

## Funcionalidades

| Módulo | Descripción | Admin | Empleado |
|--------|-------------|:-----:|:--------:|
| Login / Registro | Acceso al sistema con roles | ✓ | ✓ |
| Dashboard | Estadísticas generales del sistema | ✓ | ✓ |
| Productos | Gestión del inventario de medicamentos | ✓ | ✓ |
| Proveedores | Registro y administración de proveedores | ✓ | ✓ |
| Órdenes de compra | Creación y seguimiento de órdenes | ✓ | ✓ |
| Usuarios | Administración de cuentas y roles | ✓ | — |

---

## Endpoints principales de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/login` | Iniciar sesión |
| POST | `/register` | Registrar usuario |
| GET | `/productos` | Listar productos |
| GET | `/proveedores` | Listar proveedores |
| GET | `/ordenes` | Listar órdenes |
| GET | `/usuarios` | Listar usuarios (solo admin) |
| GET | `/dashboard` | Datos del panel principal |

Todas las rutas (excepto login y register) requieren el token JWT en el encabezado `Authorization: Bearer <token>`.
