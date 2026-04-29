# Portfolio Website — Rajat Sagar Mehta

Full-stack portfolio with Spring Boot backend + React/Vite frontend.

## Stack
- **Backend**: Java 17, Spring Boot 3.2, Spring Security, JWT, PostgreSQL, JPA, Docker
- **Frontend**: React 19, Vite, React Router, Custom CSS (no UI library)
- **Deploy**: Render (backend + DB) · Vercel (frontend)

## Project Structure
```
portfolio-website-main/
├── backend/          ← Spring Boot API
│   ├── Dockerfile
│   └── src/
└── frontend/frontend/ ← React/Vite app
    ├── vercel.json
    └── src/
```

## Local Development

### Backend
```bash
cd backend
# Set env vars or use application.properties defaults for local
export JWT_SECRET=localdevsecretkey1234567890abcdef
export ADMIN_USER=admin
export ADMIN_PASS=admin123
export SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/portfolio_db
./mvnw spring-boot:run
```

### Frontend
```bash
cd frontend/frontend
npm install
echo "VITE_API_BASE=http://localhost:8080" > .env.local
npm run dev
```

## Deployment

### Backend → Render (Docker)
- Language: Docker
- Root Directory: backend
- Environment variables: see DEPLOY.md

### Frontend → Vercel
- Root Directory: frontend/frontend
- Build Command: npm run build
- Output Directory: dist
- Env: VITE_API_BASE=https://your-backend.onrender.com

## API Endpoints
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | /api/v1/projects | Public | List all projects |
| POST | /api/v1/projects | Admin JWT | Create project |
| PUT | /api/v1/projects/:id | Admin JWT | Update project |
| DELETE | /api/v1/projects/:id | Admin JWT | Delete project |
| POST | /api/v1/contact | Public | Submit contact message |
| POST | /api/v1/auth/login | Public | Get JWT token |
| GET | /actuator/health | Public | Health check |
| GET | /swagger-ui/index.html | Public | API docs |
