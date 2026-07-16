import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Public } from './common/decorators/public.decorator';

@ApiTags('health')
@Controller()
export class AppController {
  @Get()
  @Public()
  @ApiOperation({ summary: 'Health check da API' })
  @ApiResponse({ status: 200, description: 'API está funcionando' })
  getHealth() {
    return {
      status: 'ok',
      message: 'School SaaS API is running!',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      endpoints: {
        swagger: '/api',
        health: '/',
      },
    };
  }
}