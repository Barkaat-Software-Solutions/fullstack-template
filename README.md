# Fullstack Template

A production-ready fullstack template with React frontend and NestJS backend in a monorepo setup using Turborepo.

## 🚀 Features

### Monorepo Structure
- **Turborepo** for efficient builds and caching
- **Workspaces** for dependency management
- **Shared TypeScript types** and utilities
- **Unified scripts** for development and deployment

### Frontend (React)
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Material-UI (MUI)** for component library
- **Redux Toolkit** for state management
- **React Router** for navigation
- **React Hook Form** with validation
- **Vitest** for testing

### Backend (NestJS)
- **NestJS** with TypeScript
- **Prisma** ORM with PostgreSQL
- **JWT Authentication** with refresh tokens
- **Swagger** API documentation
- **Health checks** and monitoring
- **Redis** for caching
- **Jest** for testing

### DevOps & Infrastructure
- **Docker** and Docker Compose for containerization
- **Nginx** reverse proxy with SSL
- **GitHub Actions** for CI/CD
- **Environment-based configuration**
- **Production-ready deployments**

## 📁 Project Structure

```
fullstack-template/
├── apps/
│   ├── frontend/          # React application
│   │   ├── src/
│   │   ├── public/
│   │   ├── Dockerfile
│   │   └── package.json
│   └── backend/           # NestJS API
│       ├── src/
│       ├── prisma/
│       ├── Dockerfile
│       └── package.json
├── packages/
│   └── shared/            # Shared TypeScript types & utilities
│       ├── src/
│       │   ├── types/
│       │   ├── dtos/
│       │   ├── enums/
│       │   ├── constants/
│       │   └── utils/
│       └── package.json
├── nginx/                 # Nginx configuration
├── .github/workflows/     # GitHub Actions
├── docker-compose.yml     # Development
├── docker-compose.prod.yml # Production
├── turbo.json            # Turborepo configuration
└── package.json          # Root workspace
```

## 🛠 Quick Start

### Prerequisites

- **Node.js** (v18 or later)
- **npm** (v9 or later)
- **Docker** and **Docker Compose**
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fullstack-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build shared packages**
   ```bash
   npm run build:shared
   ```

4. **Start databases (PostgreSQL & Redis)**
   ```bash
   docker-compose up -d
   ```

5. **Setup environment variables**
   ```bash
   # Backend
   cp apps/backend/.env.example apps/backend/.env
   
   # Frontend
   cp apps/frontend/.env.example apps/frontend/.env
   ```

6. **Run database migrations**
   ```bash
   cd apps/backend
   npx prisma migrate dev
   npx prisma db seed
   ```

7. **Start development servers**
   ```bash
   # Run all applications
   npm run dev
   
   # Or run individually
   npm run dev:frontend   # Frontend only
   npm run dev:backend    # Backend only
   ```

### Development URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **API Documentation:** http://localhost:3001/docs
- **pgAdmin:** http://localhost:5050 (admin@fullstack.dev / admin)

## 📝 Available Scripts

### Root Level Scripts

```bash
# Development
npm run dev              # Start all applications
npm run dev:frontend     # Start frontend only
npm run dev:backend      # Start backend only
npm run dev:shared       # Watch shared package

# Building
npm run build           # Build all packages
npm run build:shared    # Build shared package only

# Testing
npm run test           # Run all tests
npm run test:coverage  # Run tests with coverage

# Code Quality
npm run lint           # Lint all packages
npm run lint:fix       # Fix linting issues
npm run format         # Format code
npm run type-check     # Type checking

# Docker
npm run docker:dev     # Start with Docker (development)
npm run docker:prod    # Start with Docker (production)
npm run docker:build   # Build production images

# Utilities
npm run clean          # Clean all build artifacts
npm run setup          # Initial setup
```

### Package-Specific Scripts

Each package (frontend, backend, shared) has its own scripts. Run them with:

```bash
npm run <script> --workspace=<package-name>

# Examples:
npm run test --workspace=frontend
npm run build --workspace=backend
npm run lint:fix --workspace=@fullstack-template/shared
```

## 🐳 Docker Development

### Using Docker Compose

```bash
# Development environment
docker-compose -f docker-compose.dev.yml up

# Production environment
docker-compose -f docker-compose.prod.yml up

# Just databases
docker-compose up
```

### Building Images

```bash
# Build all images
docker-compose -f docker-compose.prod.yml build

# Build specific service
docker-compose -f docker-compose.prod.yml build backend
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
NODE_ENV=development
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/fullstack_dev
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000
PORT=3001
```

#### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:3001
VITE_APP_NAME=Fullstack Template
VITE_APP_VERSION=1.0.0
```

### Database Setup

1. **Start PostgreSQL**
   ```bash
   docker-compose up postgres -d
   ```

2. **Run migrations**
   ```bash
   cd apps/backend
   npx prisma migrate dev
   ```

3. **Seed database**
   ```bash
   npx prisma db seed
   ```

4. **Access pgAdmin** (optional)
   - URL: http://localhost:5050
   - Email: admin@fullstack.dev
   - Password: admin

## 🧪 Testing

### Unit Tests

```bash
# All packages
npm run test

# Specific package
npm run test --workspace=frontend
npm run test --workspace=backend
```

### End-to-End Tests

```bash
# Backend E2E tests
npm run test:e2e --workspace=backend
```

### Coverage Reports

```bash
npm run test:coverage
```

## 🚀 Deployment

### Production Build

```bash
# Build all packages
npm run build

# Build specific package
npm run build --workspace=frontend
```

### Docker Production

```bash
# Build and start production containers
docker-compose -f docker-compose.prod.yml up --build

# Scale services
docker-compose -f docker-compose.prod.yml up --scale backend=3
```

### Environment Setup

1. **Create production environment files**
2. **Set up SSL certificates** (see nginx/ssl/README.md)
3. **Configure domain and DNS**
4. **Update CORS origins**
5. **Set strong JWT secrets**

## 🔐 Security

### Best Practices Implemented

- **JWT Authentication** with refresh tokens
- **CORS** configuration
- **Helmet** security headers
- **Rate limiting** on API endpoints
- **Input validation** with class-validator
- **SQL injection** protection with Prisma
- **HTTPS** enforced in production
- **Security headers** via Nginx

### Security Checklist

- [ ] Change default JWT secrets
- [ ] Set up real SSL certificates
- [ ] Configure CORS for production domains
- [ ] Set up proper database credentials
- [ ] Enable firewall rules
- [ ] Set up monitoring and logging
- [ ] Regular security updates

## 📊 Monitoring

### Health Checks

- **Backend:** GET /health
- **Database:** Prisma health indicator
- **Redis:** Redis health indicator

### Logging

- **Backend:** Structured logging with NestJS
- **Frontend:** Error boundary and logging
- **Nginx:** Access and error logs

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**
3. **Make your changes**
4. **Add tests**
5. **Run linting and tests**
6. **Submit a pull request**

### Development Workflow

```bash
# Create feature branch
git checkout -b feature/amazing-feature

# Make changes and commit
git add .
git commit -m "feat: add amazing feature"

# Run tests and linting
npm run test
npm run lint
npm run type-check

# Push and create PR
git push origin feature/amazing-feature
```

## 📚 Documentation

- **API Documentation:** Available at `/docs` endpoint
- **Type Definitions:** In `packages/shared/src/types/`
- **Database Schema:** In `apps/backend/prisma/schema.prisma`

## 🛟 Troubleshooting

### Common Issues

1. **Port conflicts**
   ```bash
   # Check what's using the port
   lsof -i :3000
   lsof -i :3001
   ```

2. **Database connection issues**
   ```bash
   # Reset database
   docker-compose down
   docker volume prune
   docker-compose up postgres -d
   ```

3. **Node modules issues**
   ```bash
   # Clean install
   npm run clean
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Shared package not updating**
   ```bash
   npm run build:shared
   ```

### Getting Help

- **Check the logs:** `docker-compose logs <service-name>`
- **Verify environment:** Check .env files
- **Database issues:** Use pgAdmin or Prisma Studio
- **Network issues:** Check Docker network configuration

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **NestJS** for the excellent backend framework
- **React** and **Vite** for the frontend stack
- **Turborepo** for monorepo management
- **Material-UI** for the component library
- **Prisma** for the database toolkit

---

**Happy coding! 🎉**