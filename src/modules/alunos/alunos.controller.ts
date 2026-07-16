import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put, ParseUUIDPipe, ParseIntPipe, Query } from '@nestjs/common';
import { AlunosService } from './alunos.service';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { FilterAlunoDto } from './dto/filter-aluno.dto';

@ApiTags('alunos')
@Controller('alunos')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class AlunosController {
  constructor(private readonly alunosService: AlunosService) { }

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Criar novo aluno' })
  @ApiResponse({ status: 201, description: 'Aluno criado com sucesso' })
  @ApiResponse({ status: 409, description: 'Email já cadastrado' })
  create(@Body() createAlunoDto: CreateAlunoDto) {
    return this.alunosService.create(createAlunoDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todos os alunos' })
  @ApiResponse({ status: 200, description: 'Lista de alunos retornada com sucesso' })
  findAll(@Query() filterDto: FilterAlunoDto) {
    return this.alunosService.findAllWhitePaginations(filterDto);
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Buscar aluno por ID' })
  @ApiParam({ name: 'id', description: 'ID do aluno' })
  @ApiResponse({ status: 200, description: 'Aluno encontrado' })
  @ApiResponse({ status: 404, description: 'Aluno não encontrado' })
  findOne(@Param('id', ParseUUIDPipe) id: number) {
    return this.alunosService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Atualizar aluno' })
  @ApiParam({ name: 'id', description: 'ID do aluno' })
  @ApiResponse({ status: 200, description: 'Aluno atualizado com sucesso' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAlunoDto: UpdateAlunoDto,
  ) {
    return this.alunosService.update(id, updateAlunoDto);
  }

  @Get('turma/:turmaId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar alunos de uma turma específica' })
  @ApiParam({ name: 'turmaId', description: 'ID da turma', type: 'number' })
  @ApiQuery({ name: 'page', required: false, description: 'Página', type: 'number' })
  @ApiQuery({ name: 'limit', required: false, description: 'Itens por página', type: 'number' })
  @ApiQuery({ name: 'search', required: false, description: 'Buscar por nome ou email', type: 'string' })
  @ApiQuery({ name: 'ativo', required: false, description: 'Filtrar por status', type: 'boolean' })
  getAlunosByTurma(
    @Param('turmaId', ParseIntPipe) turmaId: number,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
    @Query('ativo') ativo?: boolean,
  ) {
    return this.alunosService.findAlunosByTurma(turmaId, {
      page: page || 1,
      limit: limit || 10,
      search,
      ativo: ativo !== undefined ? ativo : true,
    });
  }

  @Get('turma/:turmaId/all')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todos os alunos de uma turma (sem paginação)' })
  @ApiParam({ name: 'turmaId', description: 'ID da turma', type: 'number' })
  getAlunosByTurmaAll(@Param('turmaId', ParseIntPipe) turmaId: number) {
    return this.alunosService.findAlunosByTurmaAll(turmaId);
  }

  @Put(':id/status')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Alterar status do aluno' })
  @ApiParam({ name: 'id', description: 'ID do aluno' })
  @ApiResponse({ status: 200, description: 'Status alterado com sucesso' })
  changeStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('ativo') ativo: boolean,
  ) {
    return this.alunosService.changeStatus(id, ativo);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiOperation({ summary: 'Remover aluno' })
  @ApiParam({ name: 'id', description: 'ID do aluno' })
  @ApiResponse({ status: 200, description: 'Aluno removido com sucesso' })
  @ApiResponse({ status: 400, description: 'Aluno possui matrículas ativas' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.alunosService.remove(id);
  }
}