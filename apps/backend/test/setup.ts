import { ConfigModule } from '@nestjs/config';

// Global test setup
beforeAll(async () => {
  // Load test environment variables
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://test:test@localhost:5432/nestjs_test';
  process.env.JWT_SECRET = 'test-jwt-secret';
  process.env.JWT_EXPIRES_IN = '1h';
});

afterAll(async () => {
  // Global cleanup
});

// Increase default timeout for tests
jest.setTimeout(30000);