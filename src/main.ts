import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LogsInterceptor } from './common/interceptors/logs/logs/logs.interceptor';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }));
  
  app.useGlobalInterceptors(new LogsInterceptor());
  
  app.enableCors({
    allowedHeaders: '*',
    origin: ['http://localhost:4200', 'http://localhost:3000'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // ✅ SWAGGER CONFIG - ATUALIZADA
  const config = new DocumentBuilder()
    .setTitle('DigiLab ( School ) SaaS API')
    .setDescription('API de Gestão Escolar - Documentação completa')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addSecurityRequirements('JWT-auth')
    .addTag('auth', 'Autenticação e Login')
    .addTag('users', 'Gerenciamento de Usuários')
    .addTag('alunos', 'Gerenciamento de Alunos')
    .addTag('turmas', 'Gerenciamento de Turmas')
    .addTag('matriculas', 'Gerenciamento de Matrículas')
    .addTag('disciplinas', 'Gerenciamento de Disciplinas')
    .addTag('planejamentos', 'Gerenciamento de Planejamentos')
    .addTag('planos-aula', 'Gerenciamento de Planos de Aula')
    .addTag('notas', 'Gerenciamento de Notas')
    .addTag('faltas', 'Gerenciamento de Faltas')
    .addTag('comunicados', 'Gerenciamento de Comunicados')
    .addTag('rh', 'Recursos Humanos')
    .addTag('financeiro', 'Financeiro')
    .addTag('health', 'Health Check')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
      tryItOutEnabled: true,
      requestInterceptor: (req: any) => {
        const token = localStorage.getItem('token');
        if (token) {
          req.headers.Authorization = token;
        }
        return req;
      },
    },
    customSiteTitle: 'DigiLab ( School ) SaaS API Documentation',
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  
  console.log(`🚀 Servidor rodando em: http://localhost:${port}`);
  console.log(`📚 Swagger: http://localhost:${port}/api`);
}

bootstrap().catch(console.error);