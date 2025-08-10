# Sistema de Gestión de Tareas (Monorepo)

Stack actual:
- `backend/`: Node.js + Express + PostgreSQL (`pg`), JWT, express-validator, rate limiting, helmet, cors
- `frontend/`: React 18 + Vite + React Router + React Hook Form + react-hot-toast + CSS Modules (tema claro/oscuro)
- (`server/` y `client/` fueron prototipos iniciales con Prisma; se pueden eliminar cuando todo esté migrado al nuevo backend `pg`).

## Backend (carpeta `backend/`)
Características:
- Autenticación JWT (register / login / profile)
- CRUD de tareas y categorías (extensible a tags & comentarios)
- Filtros, búsqueda, paginación, ordenamiento
- Estadísticas para dashboard
- Rate limiting, helmet, cors
- Validación con express-validator

### Setup Backend
1. Copiar `backend/.env.example` a `backend/.env` y ajustar `DATABASE_URL` & `JWT_SECRET`.
2. Aplicar el schema SQL (ver documentación / script pendiente) en tu PostgreSQL.
3. Instalar y levantar:
```bash
cd backend
npm install
npm run dev
```

## Frontend (carpeta `frontend/`)
Implementado:
- Layout (Navbar, Sidebar, theming)
- Auth (login/register) + toasts
- Dashboard (stats + recientes)

Pendiente inmediato:
1. Página Tasks (drag & drop, filtros avanzados, modal CRUD, búsqueda en vivo).
2. Página Categories con edición inline y selección de color.
3. Página Profile (editar nombre / avatar) + micro-interacciones.
4. Error Boundary y estados de carga (skeletons).

### Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

## Endpoints principales (backend/)
Auth:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile

Tasks:
- GET /api/tasks (query: status, category, priority, search, limit, offset, sortBy, sortDir)
- POST /api/tasks
- GET /api/tasks/:id
- PUT /api/tasks/:id
- DELETE /api/tasks/:id
- GET /api/tasks/stats
- GET /api/tasks/export/csv
- GET /api/tasks/export/pdf

Categories:
- GET /api/categories
- POST /api/categories
- PUT /api/categories/:id
- DELETE /api/categories/:id

## Roadmap Siguiente
- Tasks UI (D&D, filtros, modal CRUD)
- Categories UI avanzada
- Profile page + avatar
- Tags & comentarios (extensión)
- Export CSV/PDF
- Notificaciones vencidas (cron + toasts)
- Tests (unit + integración con supertest)
- Docker Compose (db + backend + frontend)

## Publicación en GitHub
Repositorio destino: `https://github.com/skillparty/gestionTareas`

Pasos para subir (ejecutar desde raíz del proyecto local):
```bash
git init                                   # si aún no está inicializado
git remote add origin git@github.com:skillparty/gestionTareas.git  # o usar URL HTTPS
git add .
git commit -m "feat: initial monorepo backend + frontend"
git branch -M main
git push -u origin main
```

Si ya existe el repo remoto con contenido distinto y deseas sobrescribir (cuidado):
```bash
git fetch origin
git reset --hard origin/main
# o forzar push si tu versión debe reemplazar
git push -f origin main
```

## Limpieza (opcional)
Eliminar carpetas prototipo una vez validado el nuevo stack:
```bash
rm -rf server client
git add -A && git commit -m "chore: remove legacy server/client"
git push
```

---
Mantén este README actualizado conforme añadas Tags, Comentarios, Export y Tests.
