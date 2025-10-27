import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Create admin user
  const adminPassword = await bcrypt.hash('AdminPassword123!', 12);
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      isActive: true,
      profile: {
        create: {
          bio: 'System administrator',
          phoneNumber: '+1234567890',
          address: '123 Admin St, Admin City, AC 12345',
        },
      },
    },
    include: {
      profile: true,
    },
  });

  console.log('Created admin user:', {
    id: adminUser.id,
    email: adminUser.email,
    name: `${adminUser.firstName} ${adminUser.lastName}`,
  });

  // Create test user
  const testPassword = await bcrypt.hash('TestPassword123!', 12);
  const testUser = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      password: testPassword,
      firstName: 'Test',
      lastName: 'User',
      isActive: true,
      profile: {
        create: {
          bio: 'This is a test user for development purposes',
          phoneNumber: '+0987654321',
          address: '456 Test Ave, Test City, TC 54321',
          birthDate: new Date('1990-01-01'),
        },
      },
    },
    include: {
      profile: true,
    },
  });

  console.log('Created test user:', {
    id: testUser.id,
    email: testUser.email,
    name: `${testUser.firstName} ${testUser.lastName}`,
  });

  // Create some sample audit logs
  await prisma.auditLog.createMany({
    data: [
      {
        userId: adminUser.id,
        action: 'CREATE',
        entity: 'User',
        entityId: adminUser.id,
        newValues: {
          email: adminUser.email,
          firstName: adminUser.firstName,
          lastName: adminUser.lastName,
        },
        ipAddress: '127.0.0.1',
        userAgent: 'Prisma Seed Script',
      },
      {
        userId: testUser.id,
        action: 'CREATE',
        entity: 'User',
        entityId: testUser.id,
        newValues: {
          email: testUser.email,
          firstName: testUser.firstName,
          lastName: testUser.lastName,
        },
        ipAddress: '127.0.0.1',
        userAgent: 'Prisma Seed Script',
      },
    ],
  });

  console.log('Created audit log entries');
  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });