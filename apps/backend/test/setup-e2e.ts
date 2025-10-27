import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { PrismaService } from '../src/database/services/prisma.service';

let app: INestApplication;
let prisma: PrismaService;

beforeAll(async () => {
  // Setup test environment
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://test:test@localhost:5432/nestjs_test';
  process.env.JWT_SECRET = 'test-jwt-secret';
  process.env.JWT_EXPIRES_IN = '1h';
});

beforeEach(async () => {
  // This will be set up in individual e2e test files
});

afterEach(async () => {
  // Clean up database after each test
  if (prisma) {
    await prisma.cleanDatabase();
  }
});

afterAll(async () => {
  // Close app and database connections
  if (app) {
    await app.close();
  }
  if (prisma) {
    await prisma.$disconnect();
  }
});

export { app, prisma };