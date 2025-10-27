# NestJS Base Template

A production-ready NestJS API template with authentication, database integration, and modern development best practices.

## Features

- **Authentication & Authorization**: JWT-based authentication with Passport.js
- **Database**: PostgreSQL with Prisma ORM
- **API Documentation**: Swagger/OpenAPI integration
- **Security**: Helmet, CORS, rate limiting, and input validation
- **Testing**: Unit and E2E tests with Jest
- **Code Quality**: ESLint, Prettier, and pre-commit hooks
- **DevOps**: Docker support with multi-stage builds
- **CI/CD**: GitHub Actions workflows
- **Health Checks**: Comprehensive health monitoring
- **Logging**: Structured logging with request/response tracking
- **Error Handling**: Global exception filters
- **Type Safety**: Full TypeScript coverage

## Tech Stack

- **Framework**: NestJS 10.x
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with Passport.js
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest
- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitHub Actions

## Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL 12+
- Docker & Docker Compose (optional)

### 1. Clone and Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd nestjs-base-template

# Copy environment variables
cp .env.example .env

# Install dependencies
npm install

# Run setup script
npm run setup
```

### 2. Database Setup

```bash
# Start PostgreSQL (using Docker)
docker-compose up postgres -d

# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed the database
npm run db:seed
```

### 3. Start Development Server

```bash
# Start in development mode
npm run start:dev

# Or using Docker
docker-compose up app-dev
```

The API will be available at:
- **API**: http://localhost:3000/api/v1
- **Swagger Docs**: http://localhost:3000/api/docs
- **Health Check**: http://localhost:3000/api/v1/health

## Project Structure

```
src/
├── auth/                 # Authentication module
│   ├── dto/             # Data transfer objects
│   ├── guards/          # Auth guards
│   ├── strategies/      # Passport strategies
│   └── services/        # Auth services
├── users/               # Users module
│   ├── dto/             # User DTOs
│   ├── entities/        # User entities
│   └── services/        # User services
├── common/              # Shared utilities
│   ├── decorators/      # Custom decorators
│   ├── filters/         # Exception filters
│   ├── interceptors/    # Response interceptors
│   ├── middleware/      # Custom middleware
│   └── pipes/           # Validation pipes
├── database/            # Database module
│   └── services/        # Prisma service
├── health/              # Health check module
└── main.ts              # Application entry point

prisma/
├── schema.prisma        # Database schema
└── seed.ts              # Database seeding

test/
├── e2e/                 # End-to-end tests
└── unit/                # Unit tests
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"

# JWT
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"

# Application
NODE_ENV="development"
PORT=3000

# See .env.example for complete list
```

## Available Scripts

### Development
```bash
npm run start:dev        # Start development server
npm run start:debug      # Start with debugging
npm run build            # Build for production
npm run start:prod       # Start production server
```

### Database
```bash
npm run db:generate      # Generate Prisma client
npm run db:push          # Push schema changes
npm run db:migrate       # Run migrations
npm run db:reset         # Reset database
npm run db:seed          # Seed database
npm run db:studio        # Open Prisma Studio
```

### Testing
```bash
npm run test             # Run unit tests
npm run test:watch       # Run tests in watch mode
npm run test:cov         # Run tests with coverage
npm run test:e2e         # Run E2E tests
```

### Code Quality
```bash
npm run lint             # Run ESLint
npm run format           # Format with Prettier
npm run setup            # Run setup script
```

## Docker

### Development
```bash
# Start all services
docker-compose up

# Start specific services
docker-compose up postgres redis

# Start app in development mode
docker-compose up app-dev
```

### Production
```bash
# Build and start production
docker-compose --profile production up

# Build production image
docker build --target production -t nestjs-api .
```

### Tools
```bash
# Start Prisma Studio
docker-compose --profile tools up prisma-studio
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/profile` - Get user profile
- `POST /api/v1/auth/logout` - Logout user

### Users
- `GET /api/v1/users` - Get all users (paginated)
- `GET /api/v1/users/:id` - Get user by ID
- `POST /api/v1/users` - Create user
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user

### Health
- `GET /api/v1/health` - Full health check
- `GET /api/v1/health/database` - Database health
- `GET /api/v1/health/memory` - Memory health
- `GET /api/v1/health/disk` - Disk health

## Authentication

The API uses JWT authentication. Include the token in requests:

```bash
# Login to get token
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password"}'

# Use token in requests
curl -X GET http://localhost:3000/api/v1/users \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Testing

### Unit Tests
```bash
# Run all unit tests
npm run test

# Run specific test file
npm run test -- auth.service.spec.ts

# Run with coverage
npm run test:cov
```

### E2E Tests
```bash
# Run E2E tests
npm run test:e2e

# Run specific E2E test
npm run test:e2e -- app.e2e-spec.ts
```

### Test Database
E2E tests use a separate test database. Configure `TEST_DATABASE_URL` in your `.env` file.

## Deployment

### Using Docker

1. Build production image:
```bash
docker build -t nestjs-api .
```

2. Run with environment variables:
```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="your-production-db-url" \
  -e JWT_SECRET="your-production-secret" \
  nestjs-api
```

### Manual Deployment

1. Build the application:
```bash
npm run build
```

2. Set production environment variables

3. Run migrations:
```bash
npm run db:deploy
```

4. Start the application:
```bash
npm run start:prod
```

## CI/CD

GitHub Actions workflows are configured for:

- **CI Pipeline**: Linting, testing, security scanning
- **CD Pipeline**: Automated deployment on main branch
- **Release**: Automated releases with Docker images

Configure these secrets in your GitHub repository:
- `DOCKERHUB_USERNAME` & `DOCKERHUB_TOKEN`
- `CODECOV_TOKEN` (optional)
- `SNYK_TOKEN` (optional)
- `SLACK_WEBHOOK_URL` (optional)

## Security

### Best Practices Implemented

- JWT authentication with secure defaults
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting to prevent abuse
- Helmet for security headers
- CORS configuration
- Environment variable validation
- SQL injection prevention (Prisma)
- XSS protection

### Security Headers

The API includes security headers via Helmet:
- Content Security Policy
- X-Frame-Options
- X-Content-Type-Options
- Referrer Policy
- And more...

## Performance

### Optimizations

- Database connection pooling
- Response compression
- Efficient database queries with Prisma
- Docker multi-stage builds
- Caching strategies (Redis ready)

### Monitoring

- Health check endpoints
- Request/response logging
- Performance metrics
- Error tracking ready (Sentry)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run tests and linting
6. Submit a pull request

### Development Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and test
npm run test
npm run lint

# Commit changes
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/new-feature
```

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check DATABASE_URL in .env
   - Ensure PostgreSQL is running
   - Verify network connectivity

2. **Prisma Client Error**
   - Run `npm run db:generate`
   - Check schema.prisma syntax
   - Restart the application

3. **Authentication Issues**
   - Verify JWT_SECRET is set
   - Check token expiration
   - Ensure proper Authorization header

4. **Docker Issues**
   - Check Docker daemon is running
   - Verify port availability
   - Check environment variables

### Logs

Application logs are structured and include:
- Request/response details
- Database queries (development)
- Error stack traces
- Performance metrics

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check existing documentation
- Review the codebase for examples

---

**Happy coding! 🚀**