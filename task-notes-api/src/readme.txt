mkdir task-notes-api
cd task-notes-api
pnpm init
pnpm add express zod dotenv
pnpm add -D typescript tsx @types/node @types/express


# Authentication
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout

# Tasks CRUD
GET /api/tasks?page=1&limit=10&completed=false
POST /api/tasks
GET /api/tasks/:id
PUT /api/tasks/:id
DELETE /api/tasks/:id

# Health & Metrics
GET /health
GET /metrics

# User Management
GET /api/users/profile
PUT /api/users/profile

