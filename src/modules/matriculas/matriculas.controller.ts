import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put, Query, ParseIntPipe } from '@nestjs/common';
import { MatriculasService } from './matriculas.service';
import { CreateMatriculaDto } from './dto/create-matricula.dto';
import { UpdateMatriculaDto } from './dto/update-matricula.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { FilterMatriculaDto } from './dto/filter-matricula.dto';

@ApiTags('matriculas')
@Controller('matriculas')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class MatriculasController { 
  constructor(private readonly matriculasService: MatriculasService) { }

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Criar nova matrícula' })
  @ApiResponse({ status: 201, description: 'Matrícula criada com sucesso' })
  @ApiResponse({ status: 409, description: 'Aluno já matriculado nesta turma' })
  @ApiResponse({ status: 400, description: 'Turma lotada' })
  create(@Body() createMatriculaDto: CreateMatriculaDto) {
    console.log("Chegando aqui :: ", createMatriculaDto)
    return this.matriculasService.create(createMatriculaDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todas as matrículas com paginação e filtros' })
  findAll(@Query() filter: FilterMatriculaDto) {
    return this.matriculasService.findAll(filter);
  }

  @Get('all')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todas as matrículas (sem paginação)' })
  findAllWithoutPagination() {
    return this.matriculasService.findAllWithoutPagination();
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Buscar matrícula por ID' })
  @ApiParam({ name: 'id', description: 'ID da matrícula' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.matriculasService.findOne(id);
  }

  @Get('aluno/:alunoId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Buscar matrículas por aluno' })
  @ApiParam({ name: 'alunoId', description: 'ID do aluno' })
  findMatriculasByAluno(@Param('alunoId', ParseIntPipe) alunoId: number) {
    return this.matriculasService.findMatriculasByAluno(alunoId);
  }

  @Get('turma/:turmaId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Buscar matrículas por turma' })
  @ApiParam({ name: 'turmaId', description: 'ID da turma' })
  findMatriculasByTurma(@Param('turmaId', ParseIntPipe) turmaId: number) {
    return this.matriculasService.findMatriculasByTurma(turmaId);
  }

  @Patch(':id')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Atualizar matrícula' })
  @ApiParam({ name: 'id', description: 'ID da matrícula' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMatriculaDto: UpdateMatriculaDto,
  ) {
    return this.matriculasService.update(id, updateMatriculaDto);
  }

  @Put(':id/cancelar')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Cancelar matrícula' })
  @ApiParam({ name: 'id', description: 'ID da matrícula' })
  cancel(@Param('id', ParseIntPipe) id: number) {
    return this.matriculasService.cancel(id);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiOperation({ summary: 'Remover matrícula' })
  @ApiParam({ name: 'id', description: 'ID da matrícula' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.matriculasService.remove(id);
  }
}