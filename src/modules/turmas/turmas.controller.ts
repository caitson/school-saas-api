import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put, ParseIntPipe, Query } from '@nestjs/common';
import { TurmasService } from './turmas.service';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { FilterTurmaDto } from './dto/filter-turma.dto';

@ApiTags('turmas')
@Controller('turmas')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class TurmasController {
  constructor(private readonly turmasService: TurmasService) {}

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Criar nova turma' })
  @ApiResponse({ status: 201, description: 'Turma criada com sucesso' })
  create(@Body() createTurmaDto: CreateTurmaDto) {
    return this.turmasService.create(createTurmaDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todas as turmas' })
  findAll(@Query() filterDto: FilterTurmaDto) {
    return this.turmasService.findAllWhitePaginations(filterDto);
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Buscar turma por ID' })
  @ApiParam({ name: 'id', description: 'ID da turma' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.turmasService.findOne(id);
  }

   @Get(':id/alunos')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Buscar alunos de uma turma' })
  @ApiParam({ name: 'id', description: 'ID da turma', type: 'number' })
  @ApiQuery({ name: 'page', required: false, description: 'Página', type: 'number' })
  @ApiQuery({ name: 'limit', required: false, description: 'Itens por página', type: 'number' })
  @ApiQuery({ name: 'search', required: false, description: 'Buscar por nome', type: 'string' })
  getAlunosByTurma(
    @Param('id', ParseIntPipe) id: number,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
  ) {
    return this.turmasService.getAlunosByCurso(id, {
      page: page || 1,
      limit: limit || 10,
      search,
    });
  }

  // ✅ Buscar alunos sem paginação
  @Get(':id/alunos/all')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Buscar todos os alunos de uma turma (sem paginação)' })
  @ApiParam({ name: 'id', description: 'ID da turma', type: 'number' })
  getAlunosByTurmaAll(@Param('id', ParseIntPipe) id: number) {
    return this.turmasService.getAlunosByCursoAll(id);
  }
// }

  // @Get(':id/alunos')
  // @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  // @ApiOperation({ summary: 'Buscar alunos de uma turma' })
  // @ApiParam({ name: 'id', description: 'ID da turma' })
  // getAlunosByTurma(@Param('id', ParseIntPipe) id: number) {
  //   return this.turmasService.getAlunosByTurma(id);
  // }

  @Patch(':id')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Atualizar turma' })
  @ApiParam({ name: 'id', description: 'ID da turma' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTurmaDto: UpdateTurmaDto,
  ) {
    return this.turmasService.update(id, updateTurmaDto);
  }

  @Put(':id/status')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Alterar status da turma' })
  @ApiParam({ name: 'id', description: 'ID da turma' })
  changeStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('ativo') ativo: boolean,
  ) {
    return this.turmasService.changeStatus(id, ativo);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiOperation({ summary: 'Remover turma' })
  @ApiParam({ name: 'id', description: 'ID da turma' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.turmasService.remove(id);
  }
}