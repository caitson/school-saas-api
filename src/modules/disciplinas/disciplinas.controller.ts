import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put, ParseIntPipe, Query } from '@nestjs/common';
import { DisciplinasService } from './disciplinas.service';
import { CreateDisciplinaDto } from './dto/create-disciplina.dto';
import { UpdateDisciplinaDto } from './dto/update-disciplina.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { FilterDisciplinaDto } from './dto/filter-disciplina.dto';

@ApiTags('disciplinas')
@Controller('disciplinas')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class DisciplinasController {
  constructor(private readonly disciplinasService: DisciplinasService) {}

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Criar nova disciplina' })
  create(@Body() createDisciplinaDto: CreateDisciplinaDto) {
    return this.disciplinasService.create(createDisciplinaDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todas as disciplinas' })
  findAll(@Query () filterDto: FilterDisciplinaDto) {
    return this.disciplinasService.findAll(filterDto);
  }

   @Get('all')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todas as disciplinas (sem paginação)' })
  findAllWithoutPagination() {
    return this.disciplinasService.findAllWithoutPagination();
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID da disciplina', type: 'number' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.disciplinasService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiParam({ name: 'id', description: 'ID da disciplina', type: 'number' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDisciplinaDto: UpdateDisciplinaDto,
  ) {
    return this.disciplinasService.update(id, updateDisciplinaDto);
  }

  @Put(':id/status')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiParam({ name: 'id', description: 'ID da disciplina', type: 'number' })
  changeStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('ativo') ativo: boolean,
  ) {
    return this.disciplinasService.changeStatus(id, ativo);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID da disciplina', type: 'number' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.disciplinasService.remove(id);
  }
}