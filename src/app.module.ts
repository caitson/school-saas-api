import { AuthModule } from './modules/auth/auth.module';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './modules/users/users.module';
import { PrismaModule } from 'prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { AlunosModule } from './modules/alunos/alunos.module';
import { MatriculasModule } from './modules/matriculas/matriculas.module';
import { TurmasModule } from './modules/turmas/turmas.module';
import { PlanejamentosModule } from './modules/planejamentos/planejamentos.module';
import { NotasModule } from './modules/notas/notas.module';
import { FaltasModule } from './modules/faltas/faltas.module';
import { PlanosAulaModule } from './modules/planos-aula/planos-aula.module';
import { DisciplinasModule } from './modules/disciplinas/disciplinas.module';
import { ComunicadoModule } from './modules/comunicado/comunicado.module';
import { FinanceiroModule } from './modules/financeiro/financeiro.module';
import { RhModule } from './modules/rh/rh.module';
import { CursosModule } from './modules/cursos/cursos.module';
import { CursoDisciplinaModule } from './modules/curso-disciplina/curso-disciplina.module';

@Module({
  imports: [

    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    UsersModule,
    PrismaModule,
    AuthModule,
    AlunosModule,
    MatriculasModule,
    TurmasModule,
    PlanejamentosModule,
    NotasModule,
    FaltasModule,
    PlanosAulaModule,
    DisciplinasModule,
    ComunicadoModule,
    FinanceiroModule,
    RhModule,
    CursosModule,
    CursosModule,
    CursoDisciplinaModule
  ],
  controllers: [AppController],
  providers: [

    AppService,

    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    
  ],
})
export class AppModule { }
