import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, Query } from '@nestjs/common';
import { FaltasService } from './faltas.service';
import { CreateFaltaDto } from './dto/create-falta.dto';
import { UpdateFaltaDto } from './dto/update-falta.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { FilterFaltaDto } from './dto/filter-falta.dto';

@ApiTags('faltas')
@Controller('faltas')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class FaltasController {
  constructor(private readonly faltasService: FaltasService) {}

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Registrar falta' })
  create(@Body() createFaltaDto: CreateFaltaDto) {
    return this.faltasService.create(createFaltaDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todas as faltas' })
  findAll(@Query() filter: FilterFaltaDto) {
    return this.faltasService.findAll(filter);
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID da falta', type: 'number' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.faltasService.findOne(id);
  }

  @Get('aluno/:alunoId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'alunoId', description: 'ID do aluno', type: 'number' })
  getByAluno(@Param('alunoId', ParseIntPipe) alunoId: number) {
    return this.faltasService.getFaltasByAluno(alunoId);
  }

  @Get('turma/:turmaId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'turmaId', description: 'ID da turma', type: 'number' })
  getByTurma(@Param('turmaId', ParseIntPipe) turmaId: number) {
    return this.faltasService.getFaltasByTurma(turmaId);
  }

  @Get('resumo')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Resumo de faltas do aluno' })
  @ApiQuery({ name: 'alunoId', description: 'ID do aluno', type: 'number' })
  @ApiQuery({ name: 'turmaId', description: 'ID da turma', type: 'number' })
  @ApiQuery({ name: 'anoLetivo', description: 'Ano letivo', type: 'number' })
  getResumo(
    @Query('alunoId', ParseIntPipe) alunoId: number,
    @Query('turmaId', ParseIntPipe) turmaId: number,
    @Query('anoLetivo', ParseIntPipe) anoLetivo: number,
  ) {
    return this.faltasService.getResumoFaltas(alunoId, turmaId, anoLetivo);
  }

  @Patch(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID da falta', type: 'number' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateFaltaDto: UpdateFaltaDto,
  ) {
    return this.faltasService.update(id, updateFaltaDto);
  }

  @Patch(':id/justificar')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID da falta', type: 'number' })
  justificar(
    @Param('id', ParseIntPipe) id: number,
    @Body('justificativa') justificativa: string,
  ) {
    return this.faltasService.justificar(id, justificativa);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID da falta', type: 'number' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.faltasService.remove(id);
  }
}