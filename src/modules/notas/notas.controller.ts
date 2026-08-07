import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, Query } from '@nestjs/common';
import { NotasService } from './notas.service';
import { CreateNotaDto } from './dto/create-nota.dto';
import { UpdateNotaDto } from './dto/update-nota.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { FilterNotaDto } from './dto/filter-nota.dto';

@ApiTags('notas')
@Controller('notas')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class NotasController {
  constructor(private readonly notasService: NotasService) {}

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Lançar nota' })
  create(@Body() createNotaDto: CreateNotaDto) {
    return this.notasService.create(createNotaDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todas as notas' })
  findAll(@Query() filterDto: FilterNotaDto) {
    return this.notasService.findAll(filterDto);
  }

  @Get('all')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todas as notas (sem paginação)' })
  findAllWithoutPagination() {
    return this.notasService.findAllWithoutPagination();
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID da nota', type: 'number' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.notasService.findOne(id);
  }

  @Get('aluno/:alunoId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'alunoId', description: 'ID do aluno', type: 'number' })
  getByAluno(@Param('alunoId', ParseIntPipe) alunoId: number) {
    return this.notasService.getNotasByAluno(alunoId);
  }

  @Get('turma/:turmaId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'turmaId', description: 'ID da turma', type: 'number' })
  getByTurma(@Param('turmaId', ParseIntPipe) turmaId: number) {
    return this.notasService.getNotasByTurma(turmaId);
  }

  @Get('boletim')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Gerar boletim do aluno' })
  @ApiQuery({ name: 'alunoId', description: 'ID do aluno', type: 'number' })
  @ApiQuery({ name: 'turmaId', description: 'ID da turma', type: 'number' })
  @ApiQuery({ name: 'anoLetivo', description: 'Ano letivo', type: 'number' })
  getBoletim(
    @Query('alunoId', ParseIntPipe) alunoId: number,
    @Query('turmaId', ParseIntPipe) turmaId: number,
    @Query('anoLetivo', ParseIntPipe) anoLetivo: number,
  ) {
    return this.notasService.getBoletim(alunoId, turmaId, anoLetivo);
  }

  @Get('boletim/turma/:turmaId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Gerar boletins de todos os alunos da turma' })
  @ApiParam({ name: 'turmaId', description: 'ID da turma', type: 'number' })
  @ApiQuery({ name: 'anoLetivo', description: 'Ano letivo', type: 'number' })
  @ApiQuery({ name: 'bimestre', required: false, description: 'Bimestre', type: 'number' })
  getBoletinsTurma(
    @Param('turmaId', ParseIntPipe) turmaId: number,
    @Query('anoLetivo', ParseIntPipe) anoLetivo: number,
    @Query('bimestre') bimestre?: number,
  ) {
    return this.notasService.getBoletinsTurma(turmaId, anoLetivo, bimestre);
  }

  @Get('resumo/turma/:turmaId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Resumo de notas da turma' })
  @ApiParam({ name: 'turmaId', description: 'ID da turma', type: 'number' })
  @ApiQuery({ name: 'anoLetivo', description: 'Ano letivo', type: 'number' })
  @ApiQuery({ name: 'bimestre', required: false, description: 'Bimestre', type: 'number' })
  getResumoTurma(
    @Param('turmaId', ParseIntPipe) turmaId: number,
    @Query('anoLetivo', ParseIntPipe) anoLetivo: number,
    @Query('bimestre') bimestre?: number,
  ) {
    return this.notasService.getResumoTurma(turmaId, anoLetivo, bimestre);
  }

  @Patch(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID da nota', type: 'number' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateNotaDto: UpdateNotaDto,
  ) {
    return this.notasService.update(id, updateNotaDto);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID da nota', type: 'number' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.notasService.remove(id);
  }
}