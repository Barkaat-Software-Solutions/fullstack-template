import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  getAppInfo(): object {
    return {
      name: 'NestJS Base Template API',
      version: '1.0.0',
      description: 'A production-ready NestJS API template with authentication, database, and best practices',
      environment: this.configService.get<string>('NODE_ENV', 'development'),
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      endpoints: {
        docs: '/api/docs',
        health: '/api/v1/health',
        auth: '/api/v1/auth',
        users: '/api/v1/users',
      },
    };
  }
}