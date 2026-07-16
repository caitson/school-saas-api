import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put, ParseIntPipe, Query } from '@nestjs/common';
import { PlanejamentosService } from './planejamentos.service';
import { CreatePlanejamentoDto } from './dto/create-planejamento.dto';
import { UpdatePlanejamentoDto } from './dto/update-planejamento.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';
import { UserRole, StatusPlanejamento } from '@prisma/client';
import { FilterPlanejamentoDto } from './dto/filter-planejamento.dto';

@ApiTags('planejamentos')
@Controller('planejamentos')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class PlanejamentosController {
  constructor(private readonly planejamentosService: PlanejamentosService) {}

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Criar planejamento' })
  create(@Body() createPlanejamentoDto: CreatePlanejamentoDto) {
    return this.planejamentosService.create(createPlanejamentoDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todos os planejamentos' })
  findAll(@Query() filterDto: FilterPlanejamentoDto) {
    return this.planejamentosService.findAll(filterDto);
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID do planejamento', type: 'number' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.planejamentosService.findOne(id);
  }

  @Get('turma/:turmaId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'turmaId', description: 'ID da turma', type: 'number' })
  getByTurma(@Param('turmaId', ParseIntPipe) turmaId: number) {
    return this.planejamentosService.getPlanejamentosByTurma(turmaId);
  }

  @Get('professor/:professorId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'professorId', description: 'ID do professor', type: 'number' })
  getByProfessor(@Param('professorId', ParseIntPipe) professorId: number) {
    return this.planejamentosService.getPlanejamentosByProfessor(professorId);
  }

  @Patch(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID do planejamento', type: 'number' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePlanejamentoDto: UpdatePlanejamentoDto,
  ) {
    return this.planejamentosService.update(id, updatePlanejamentoDto);
  }

  @Put(':id/status')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiParam({ name: 'id', description: 'ID do planejamento', type: 'number' })
  changeStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: StatusPlanejamento,
  ) {
    return this.planejamentosService.changeStatus(id, status);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do planejamento', type: 'number' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.planejamentosService.remove(id);
  }
}