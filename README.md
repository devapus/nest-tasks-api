# Nest Tasks API

Clean showcase REST API built with NestJS + TypeScript. Newly written demo code (not client code).

Features: register/login with salted password hashing (Node `crypto.scrypt`), bearer-token auth, per-user task CRUD, input validation, in-memory store (swap for PostgreSQL/Prisma in production).

## Run
```bash
npm install
npm run build
npm start        # http://localhost:3000
npm test
```
## Endpoints
- `POST /auth/register` `{email,password}` → `{token}`
- `POST /auth/login` `{email,password}` → `{token}`
- `GET /tasks` (Bearer token)
- `POST /tasks` `{title}` (Bearer token)
- `PATCH /tasks/:id` `{title?,done?}` (Bearer token)
- `DELETE /tasks/:id` (Bearer token)
