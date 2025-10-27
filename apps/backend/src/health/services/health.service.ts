import { Injectable } from '@nestjs/common';
import { HealthIndicator, HealthIndicatorResult, HealthCheckError } from '@nestjs/terminus';
import { PrismaService } from '../../database/services/prisma.service';

@Injectable()
export class HealthService extends HealthIndicator {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async isHealthy(key: string): Promise<HealthIndicatorResult> {
    try {
      switch (key) {
        case 'database':
          return await this.checkDatabase();
        default:
          throw new Error(`Unknown health check key: ${key}`);
      }
    } catch (error) {
      throw new HealthCheckError(
        `${key} health check failed`,
        this.getStatus(key, false, { error: error.message }),
      );
    }
  }

  private async checkDatabase(): Promise<HealthIndicatorResult> {
    try {
      // Simple database connectivity check
      await this.prisma.$queryRaw`SELECT 1`;
      
      // Check database response time
      const start = Date.now();
      await this.prisma.$queryRaw`SELECT 1`;
      const responseTime = Date.now() - start;

      const isHealthy = responseTime < 1000; // Consider healthy if response time < 1s

      const result = this.getStatus('database', isHealthy, {
        responseTime: `${responseTime}ms`,
        message: isHealthy ? 'Database is healthy' : 'Database response time is slow',
      });

      if (!isHealthy) {
        throw new HealthCheckError('Database health check failed', result);
      }

      return result;
    } catch (error) {
      throw new HealthCheckError(
        'Database health check failed',
        this.getStatus('database', false, { error: error.message }),
      );
    }
  }
}